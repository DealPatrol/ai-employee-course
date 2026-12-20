import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { courseConfig, templateFiles } from "@/content/course.config";
import { AccessForm } from "@/components/access-form";
import { isEnrolled } from "@/lib/access";
import { getCurriculum, getLessons } from "@/lib/content";

export const metadata: Metadata = {
  title: "Lessons: course outline and free first lesson",
  description: `The full outline of ${courseConfig.title}: 8 modules on building, pricing, selling, and delivering an AI receptionist for local businesses. Lesson 1 is free.`,
  alternates: { canonical: "/learn" },
  robots: { index: true, follow: true },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default function LearnIndexPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="text-ink-soft">Loading the shelf…</p>}>
      <LearnIndex searchParams={searchParams} />
    </Suspense>
  );
}

async function LearnIndex({ searchParams }: { searchParams: SearchParams }) {
  const [enrolled, curriculum, lessons, query] = await Promise.all([
    isEnrolled(),
    getCurriculum(),
    getLessons(),
    searchParams,
  ]);
  const preview = lessons.find((lesson) => lesson.preview);
  const first = lessons[0];
  const lockedTemplates = !enrolled && query.locked === "templates";

  return (
    <article className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">Reader</p>
      <h1 className="mt-2 font-display text-4xl leading-tight">
        {enrolled ? "Pick up where you left off." : "Lesson 1 is free. The rest unlocks with your access code."}
      </h1>
      <p className="mt-4 leading-relaxed text-ink-soft">
        {lessons.length} lessons in {curriculum.length} modules. Progress is stored in this browser only. Mark a lesson
        done and the sidebar keeps the check.
      </p>

      {lockedTemplates ? (
        <p role="status" className="mt-6 rounded-2xl bg-card px-4 py-3 text-sm leading-relaxed shadow-[inset_0_0_0_1px_var(--line)]">
          The templates come with the full playbook. Enter your access code below to download them.
        </p>
      ) : null}

      {enrolled && first ? (
        <p className="mt-6">
          <Link href={first.href} className="btn btn-pine">
            Start with lesson 1
          </Link>
        </p>
      ) : (
        <div className="mt-6 grid gap-6">
          {preview ? (
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href={preview.href} className="btn btn-primary">
                Read the free lesson
              </Link>
              <Link href="/#price" className="btn btn-pine">
                Get the playbook · {courseConfig.priceLabel}
              </Link>
            </div>
          ) : null}
          <div className="rounded-3xl bg-card p-5 shadow-[inset_0_0_0_1px_var(--line)]">
            <h2 className="font-display text-2xl">Already bought it? Enter your code.</h2>
            <div className="mt-3">
              <AccessForm next={first?.href ?? "/learn"} />
            </div>
          </div>
        </div>
      )}

      <h2 className="mt-12 font-display text-2xl">Outline</h2>
      <ol className="mt-4 space-y-6">
        {curriculum.map((mod) => (
          <li key={mod.slug}>
            <p className="font-medium">
              {mod.order}. {mod.title}
            </p>
            <p className="text-sm text-ink-soft">{mod.summary}</p>
            <ul className="mt-2 space-y-1 text-sm">
              {mod.lessons.map((lesson) => (
                <li key={lesson.id}>
                  <Link href={lesson.href} className="underline decoration-line underline-offset-4">
                    {lesson.title}
                  </Link>
                  <span className="text-ink-soft">
                    {lesson.preview ? " · free" : enrolled ? "" : " · locked"}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <h2 className="mt-12 font-display text-2xl">Templates</h2>
      {enrolled ? null : (
        <p className="mt-2 text-sm text-ink-soft">Included with the full playbook. Unlock with your access code.</p>
      )}
      <ul className="mt-4 space-y-3">
        {templateFiles.map((file) => (
          <li key={file.href}>
            {enrolled ? (
              <a className="font-medium underline underline-offset-4" href={file.href} download>
                {file.title}
              </a>
            ) : (
              <span className="font-medium">
                {file.title} <span className="text-xs uppercase tracking-[0.14em] text-ink-soft">· locked</span>
              </span>
            )}
            <p className="text-sm text-ink-soft">{file.detail}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
