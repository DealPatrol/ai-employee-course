import Link from "next/link";
import { Suspense } from "react";
import { courseConfig } from "@/content/course.config";
import { LockButton } from "@/components/lock-button";
import { LearnSidebar, type SidebarModule } from "@/components/learn-sidebar";
import { isEnrolled } from "@/lib/access";
import { getCurriculum } from "@/lib/content";

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="px-6 py-16 text-ink-soft">Opening the reader…</p>}>
      <LearnFrame>{children}</LearnFrame>
    </Suspense>
  );
}

async function LearnFrame({ children }: { children: React.ReactNode }) {
  const [enrolled, curriculum] = await Promise.all([isEnrolled(), getCurriculum()]);
  const modules: SidebarModule[] = curriculum.map((mod) => ({
    order: mod.order,
    title: mod.title,
    lessons: mod.lessons.map((lesson) => ({
      id: lesson.id,
      title: lesson.title,
      href: lesson.href,
      preview: lesson.preview,
      lessonOrder: lesson.lessonOrder,
    })),
  }));

  return (
    <div className="min-h-full bg-paper">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 md:px-6">
          <div>
            <Link href="/" className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">
              {courseConfig.title}
            </Link>
            <p className="font-display text-xl leading-tight">Lesson reader</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/" className="underline underline-offset-4">
              Sales page
            </Link>
            {enrolled ? <LockButton /> : <span className="text-ink-soft">Free lesson is open</span>}
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-[17rem_minmax(0,1fr)] md:px-6">
        <LearnSidebar modules={modules} enrolled={enrolled} />
        <main id="content" className="min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
