import Link from "next/link";
import { Suspense } from "react";
import { templateFiles } from "@/content/course.config";
import { AccessForm } from "@/components/access-form";
import { isEnrolled } from "@/lib/access";
import { getCurriculum, getLessons } from "@/lib/content";

export const metadata = {
  title: "Lessons",
  robots: { index: true, follow: true },
};

export default function LearnIndexPage() {
  return (
    <Suspense fallback={<p className="text-ink-soft">Loading the shelf…</p>}>
      <LearnIndex />
    </Suspense>
  );
}

async function LearnIndex() {
  const [enrolled, curriculum, lessons] = await Promise.all([isEnrolled(), getCurriculum(), getLessons()]);
  const preview = lessons.find((lesson) => lesson.preview);
  const first = lessons[0];

  return (
    <article className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">Reader</p>
      <h1 className="mt-2 font-display text-4xl leading-tight">
        {enrolled ? "Pick up where you left off." : "Lesson 1 is open. The rest uses an access code."}
      </h1>
      <p className="mt-4 leading-relaxed text-ink-soft">
        {lessons.length} lessons. Progress is stored in this browser only. Mark a lesson done and the sidebar keeps the
        check.
      </p>

      {enrolled && first ? (
        <p className="mt-6">
          <Link href={first.href} className="btn btn-pine">
            Start with lesson 1
          </Link>
        </p>
      ) : (
        <div className="mt-6 grid gap-6">
          {preview ? (
            <p>
              <Link href={preview.href} className="btn btn-primary">
                Read the free lesson
              </Link>
            </p>
          ) : null}
          <div className="rounded-3xl bg-card p-5 shadow-[inset_0_0_0_1px_var(--line)]">
            <h2 className="font-display text-2xl">Have a code?</h2>
            <div className="mt-3">
              <AccessForm next={first?.href ?? "/learn"} />
            </div>
          </div>
        </div>
      )}

      <h2 className="mt-12 font-display text-2xl">Modules</h2>
      <ol className="mt-4 space-y-4">
        {curriculum.map((mod) => (
          <li key={mod.slug}>
            <p className="font-medium">
              {mod.order}. {mod.title}
            </p>
            <p className="text-sm text-ink-soft">{mod.summary}</p>
          </li>
        ))}
      </ol>

      <h2 className="mt-12 font-display text-2xl">Templates</h2>
      <ul className="mt-4 space-y-3">
        {templateFiles.map((file) => (
          <li key={file.href}>
            <a className="font-medium underline underline-offset-4" href={file.href} download>
              {file.title}
            </a>
            <p className="text-sm text-ink-soft">{file.detail}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
