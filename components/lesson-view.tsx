import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { AccessForm } from "@/components/access-form";
import { MarkComplete } from "@/components/mark-complete";
import { mdxComponents } from "@/components/mdx";
import type { Lesson } from "@/lib/content";
import { courseConfig } from "@/content/course.config";
import { FREE_LESSON_HREF } from "@/lib/site";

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
          {lesson.preview && !enrolled ? (
            <aside className="mt-10 rounded-3xl bg-pine p-6 text-paper" aria-labelledby="next-step">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">Next step</p>
              <h2 id="next-step" className="mt-2 font-display text-3xl leading-tight">
                That was lesson 1. The playbook has the rest of the build, the pricing, and the scripts.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#f4efe6]/85">
                The rest of the playbook covers the Twilio number and voice agent setup, the post-call text webhook, carrier
                registration and consent basics, two example packages and a proposal, finding clients with a
                missed-call audit, email, postcards, and a demo line, then delivery and retention. It comes with the
                prompt, intake, proposal, outreach, pricing, and QA templates.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link href="/#price" className="btn btn-primary">
                  Get the playbook · {courseConfig.priceLabel}
                </Link>
                <Link href="/#curriculum" className="btn btn-ghost">
                  See all lessons
                </Link>
              </div>
            </aside>
          ) : null}
        </>
      ) : (
        <div className="mt-8 rounded-3xl bg-card p-5 shadow-[inset_0_0_0_1px_var(--line)]">
          <h2 className="font-display text-2xl">This lesson is locked</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            The title and summary are here so you can see the path. The steps, scripts, and checklists in this lesson
            come with the full playbook and unlock with your access code. Lesson 1 is free to read.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Link href="/#price" className="btn btn-primary">
              Get the playbook · {courseConfig.priceLabel}
            </Link>
            <Link href={FREE_LESSON_HREF} className="btn btn-pine">
              Read lesson 1 free
            </Link>
          </div>
          <div className="mt-6 border-t border-line pt-5">
            <h3 className="font-display text-xl">Already bought it?</h3>
            <div className="mt-3">
              <AccessForm next={lesson.href} />
            </div>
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
