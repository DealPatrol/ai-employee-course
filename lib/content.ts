import { cacheLife } from "next/cache";
import fs from "node:fs";
import path from "node:path";
import { FREE_LESSON_HREF } from "@/lib/site";

export type Lesson = {
  id: string;
  title: string;
  description: string;
  moduleOrder: number;
  moduleTitle: string;
  moduleSlug: string;
  moduleSummary: string;
  lessonOrder: number;
  slug: string;
  preview: boolean;
  readingMinutes: number;
  href: string;
  content: string;
};

export type ModuleGroup = {
  order: number;
  title: string;
  slug: string;
  summary: string;
  lessons: Lesson[];
};

type Frontmatter = {
  title: string;
  description: string;
  module: number;
  moduleTitle: string;
  moduleSlug: string;
  moduleSummary: string;
  lesson: number;
  preview: boolean;
};

const CONTENT_DIR = path.join(process.cwd(), "content");

function parseFrontmatter(raw: string, file: string): { data: Frontmatter; content: string } {
  if (!raw.startsWith("---\n")) {
    throw new Error(`${file} is missing frontmatter`);
  }
  const end = raw.indexOf("\n---\n", 4);
  if (end === -1) {
    throw new Error(`${file} has unclosed frontmatter`);
  }
  const block = raw.slice(4, end);
  const content = raw.slice(end + 5);
  const values = new Map<string, string | number | boolean>();

  for (const line of block.split("\n")) {
    if (!line.trim()) continue;
    const splitAt = line.indexOf(":");
    if (splitAt === -1) throw new Error(`${file} has a bad frontmatter line: ${line}`);
    const key = line.slice(0, splitAt).trim();
    let value: string | number | boolean = line.slice(splitAt + 1).trim();
    if (value.startsWith('"') && value.endsWith('"') && value.length >= 2) {
      value = value.slice(1, -1);
    } else if (value === "true") value = true;
    else if (value === "false") value = false;
    else if (/^\d+$/.test(value)) value = Number(value);
    values.set(key, value);
  }

  const required = ["title", "description", "module", "moduleTitle", "moduleSlug", "lesson"] as const;
  for (const key of required) {
    if (!values.has(key)) throw new Error(`${file} is missing frontmatter field ${key}`);
  }

  const moduleSlug = String(values.get("moduleSlug"));
  const slugOk = /^[a-z0-9-]+$/.test(moduleSlug);
  if (!slugOk) throw new Error(`${file} has an invalid moduleSlug`);

  return {
    data: {
      title: String(values.get("title")),
      description: String(values.get("description")),
      module: Number(values.get("module")),
      moduleTitle: String(values.get("moduleTitle")),
      moduleSlug,
      moduleSummary: values.has("moduleSummary") ? String(values.get("moduleSummary")) : "",
      lesson: Number(values.get("lesson")),
      preview: values.get("preview") === true,
    },
    content,
  };
}

async function loadLessons(): Promise<Lesson[]> {
  "use cache";
  cacheLife("max");

  const lessons: Lesson[] = [];
  const entries = fs.readdirSync(CONTENT_DIR, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const dir = path.join(CONTENT_DIR, entry.name);
    const files = fs.readdirSync(dir).filter((name) => name.endsWith(".mdx"));
    for (const name of files) {
      const full = path.join(dir, name);
      const raw = fs.readFileSync(full, "utf8");
      const { data, content } = parseFrontmatter(raw, full);
      const slug = name.replace(/\.mdx$/, "").replace(/^\d+-/, "");
      if (!/^[a-z0-9-]+$/.test(slug)) {
        throw new Error(`${full} produced an invalid lesson slug`);
      }
      const words = content.trim().split(/\s+/).length;
      lessons.push({
        id: `${data.moduleSlug}/${slug}`,
        title: data.title,
        description: data.description,
        moduleOrder: data.module,
        moduleTitle: data.moduleTitle,
        moduleSlug: data.moduleSlug,
        moduleSummary: data.moduleSummary,
        lessonOrder: data.lesson,
        slug,
        preview: data.preview,
        readingMinutes: Math.max(1, Math.round(words / 220)),
        href: `/learn/${data.moduleSlug}/${slug}`,
        content,
      });
    }
  }

  lessons.sort((a, b) => a.moduleOrder - b.moduleOrder || a.lessonOrder - b.lessonOrder);

  const modules = new Map<number, { title: string; slug: string; summary: string; count: number }>();
  const ids = new Set<string>();
  let previews = 0;

  for (const lesson of lessons) {
    if (ids.has(lesson.id)) throw new Error(`Duplicate lesson id ${lesson.id}`);
    ids.add(lesson.id);
    if (lesson.preview) previews += 1;
    const existing = modules.get(lesson.moduleOrder);
    if (!existing) {
      modules.set(lesson.moduleOrder, {
        title: lesson.moduleTitle,
        slug: lesson.moduleSlug,
        summary: lesson.moduleSummary,
        count: 1,
      });
    } else {
      existing.count += 1;
      if (existing.title !== lesson.moduleTitle || existing.slug !== lesson.moduleSlug) {
        throw new Error(`Module ${lesson.moduleOrder} has inconsistent titles in ${lesson.id}`);
      }
      if (lesson.moduleSummary) existing.summary = lesson.moduleSummary;
    }
  }

  if (modules.size !== 8) {
    throw new Error(`Expected 8 modules, found ${modules.size}`);
  }
  for (const [order, mod] of modules) {
    if (mod.count < 4) throw new Error(`Module ${order} has ${mod.count} lessons; expected at least 4`);
    if (!mod.summary) throw new Error(`Module ${order} is missing moduleSummary`);
  }
  if (previews !== 1) throw new Error(`Expected exactly one preview lesson, found ${previews}`);

  const first = lessons.find((lesson) => lesson.preview);
  if (!first || first.moduleOrder !== 1 || first.lessonOrder !== 1) {
    throw new Error("The free preview must be module 1, lesson 1");
  }
  if (first.href !== FREE_LESSON_HREF) {
    throw new Error(`FREE_LESSON_HREF in lib/site.ts must match the preview lesson (${first.href})`);
  }

  return lessons.map((lesson) => {
    const mod = modules.get(lesson.moduleOrder);
    return { ...lesson, moduleSummary: mod?.summary || lesson.moduleSummary };
  });
}

export async function getLessons() {
  return loadLessons();
}

export async function getCurriculum(): Promise<ModuleGroup[]> {
  const lessons = await loadLessons();
  const groups = new Map<number, ModuleGroup>();
  for (const lesson of lessons) {
    let group = groups.get(lesson.moduleOrder);
    if (!group) {
      group = {
        order: lesson.moduleOrder,
        title: lesson.moduleTitle,
        slug: lesson.moduleSlug,
        summary: lesson.moduleSummary,
        lessons: [],
      };
      groups.set(lesson.moduleOrder, group);
    }
    group.lessons.push(lesson);
  }
  return [...groups.values()].sort((a, b) => a.order - b.order);
}

export async function getLesson(moduleSlug: string, slug: string) {
  const lessons = await loadLessons();
  return lessons.find((lesson) => lesson.moduleSlug === moduleSlug && lesson.slug === slug) ?? null;
}

export async function getNeighbors(moduleSlug: string, slug: string) {
  const lessons = await loadLessons();
  const index = lessons.findIndex((lesson) => lesson.moduleSlug === moduleSlug && lesson.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: lessons[index - 1] ?? null,
    next: lessons[index + 1] ?? null,
  };
}
