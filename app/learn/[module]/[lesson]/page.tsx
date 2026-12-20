import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LessonArticle } from "@/components/lesson-view";
import { isEnrolled } from "@/lib/access";
import { getLesson, getLessons, getNeighbors } from "@/lib/content";

type Params = Promise<{ module: string; lesson: string }>;

export async function generateStaticParams() {
  const lessons = await getLessons();
  return lessons.map((lesson) => ({ module: lesson.moduleSlug, lesson: lesson.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { module, lesson } = await params;
  const item = await getLesson(module, lesson);
  if (!item) return { title: "Lesson" };
  return {
    title: item.preview ? `${item.title} (free lesson)` : item.title,
    description: item.description,
    alternates: { canonical: item.href },
    openGraph: {
      title: item.title,
      description: item.description,
      type: "article",
      url: item.href,
    },
    // Locked lessons show only the title and summary, so keep them out of the index.
    robots: item.preview ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default function LessonPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<p className="text-ink-soft">Opening the lesson…</p>}>
      <LessonRoute params={params} />
    </Suspense>
  );
}

async function LessonRoute({ params }: { params: Params }) {
  const { module, lesson } = await params;
  const [item, enrolled, neighbors] = await Promise.all([
    getLesson(module, lesson),
    isEnrolled(),
    getNeighbors(module, lesson),
  ]);
  if (!item) notFound();

  return (
    <LessonArticle
      lesson={item}
      enrolled={enrolled}
      previous={neighbors.previous}
      next={neighbors.next}
    />
  );
}
