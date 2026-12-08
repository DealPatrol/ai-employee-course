import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { AccessForm } from "@/components/access-form";
import { MarkComplete } from "@/components/mark-complete";
import { mdxComponents } from "@/components/mdx";
import type { Lesson } from "@/lib/content";

export function LessonArticle({
  lesson,
  enrolled,
  previous,
  next,
}: {
  lesson: Lesson;
  enrolled: boolean;
  previous: Lesson | null;
  next: Lesson | null;
}) {
  const unlocked = lesson.preview || enrolled;

  return (
    <article className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">
        Module {lesson.moduleOrder} · Lesson {lesson.lessonOrder}
        {lesson.preview ? " · Free preview" : ""}
      </p>
      <h1 className="mt-2 font-display text-4xl leading-tight tracking-tight md:text-5xl">{lesson.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">{lesson.description}</p>
      <p className="mt-2 text-sm text-ink-soft">About {lesson.readingMinutes} min</p>

      {unlocked ? (
        <>
          {lesson.preview && !enrolled ? (
            <p className="mt-6 rounded-2xl bg-card px-4 py-3 text-sm leading-relaxed shadow-[inset_0_0_0_1px_var(--line)]">
              This lesson is free. The other lessons unlock with an access code.
            </p>
          ) : null}
          <div className="lesson mt-8">
            <MDXRemote
              source={lesson.content}
              components={mdxComponents}
              options={{
                mdxOptions: { remarkPlugins: [remarkGfm] },
                blockJS: true,
              }}
            />
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <MarkComplete id={lesson.id} />
          </div>
        </>
      ) : (
        <div className="mt-8 rounded-3xl bg-card p-5 shadow-[inset_0_0_0_1px_var(--line)]">
          <h2 className="font-display text-2xl">This lesson is locked</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            The title is visible so you can see the path. The steps, scripts, and checklists unlock with the access
            code. Module 1, lesson 1 stays open.
          </p>
          <div className="mt-4">
            <AccessForm next={lesson.href} />
          </div>
        </div>
      )}

      <nav aria-label="Lesson order" className="mt-10 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
        {previous ? (
          <Link href={previous.href} className="rounded-2xl bg-card p-4 hover:bg-paper-2">
            <span className="text-xs uppercase tracking-[0.14em] text-ink-soft">Previous</span>
            <span className="mt-1 block font-medium">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={next.href} className="rounded-2xl bg-card p-4 text-right hover:bg-paper-2">
            <span className="text-xs uppercase tracking-[0.14em] text-ink-soft">Next</span>
            <span className="mt-1 block font-medium">{next.title}</span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
