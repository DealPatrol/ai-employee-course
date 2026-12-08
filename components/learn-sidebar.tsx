"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { readProgress, subscribeProgress } from "./progress";

export type SidebarModule = {
  order: number;
  title: string;
  lessons: {
    id: string;
    title: string;
    href: string;
    preview: boolean;
    lessonOrder: number;
  }[];
};

export function LearnSidebar({ modules, enrolled }: { modules: SidebarModule[]; enrolled: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => setCompleted(readProgress());
    sync();
    return subscribeProgress(sync);
  }, []);

  const total = modules.reduce((sum, mod) => sum + mod.lessons.length, 0);
  const done = modules.reduce(
    (sum, mod) => sum + mod.lessons.filter((lesson) => completed.includes(lesson.id)).length,
    0,
  );

  return (
    <div className="md:sticky md:top-6 md:self-start">
      <button
        type="button"
        className="btn btn-ghost mb-4 w-full md:hidden"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Hide lessons" : `Lessons, ${done} of ${total} done`}
      </button>
      <nav aria-label="Lessons" className={open ? "block" : "hidden md:block"}>
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
          {done} of {total} marked done on this browser
        </p>
        {modules.map((mod) => (
          <section key={mod.order} className="mb-6" aria-label={mod.title}>
            <h2 className="mb-2 font-display text-base leading-tight text-pine">
              <span className="plate mr-2 text-xs">{String(mod.order).padStart(2, "0")}</span>
              {mod.title}
            </h2>
            <ol>
              {mod.lessons.map((lesson) => {
                const active = pathname === lesson.href;
                const locked = !enrolled && !lesson.preview;
                const complete = completed.includes(lesson.id);
                return (
                  <li key={lesson.id}>
                    <Link
                      href={lesson.href}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-lg px-2 py-1.5 text-sm leading-snug ${
                        active ? "bg-pine text-paper" : "hover:bg-paper-2"
                      }`}
                      onClick={() => setOpen(false)}
                    >
                      <span className="mr-2 text-xs opacity-70">{lesson.lessonOrder}.</span>
                      {lesson.title}
                      {complete ? <span className="ml-2 text-[0.7rem] uppercase tracking-wide">Done</span> : null}
                      {locked ? <span className="ml-2 text-[0.7rem] uppercase tracking-wide opacity-70">Locked</span> : null}
                      {!locked && lesson.preview ? (
                        <span className="ml-2 text-[0.7rem] uppercase tracking-wide">Free</span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </nav>
    </div>
  );
}
