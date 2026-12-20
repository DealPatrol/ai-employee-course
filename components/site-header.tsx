import Link from "next/link";
import { courseConfig } from "@/content/course.config";
import { FREE_LESSON_HREF } from "@/lib/site";

const links = [
  { href: "/#curriculum", label: "Curriculum" },
  { href: "/#included", label: "Included" },
  { href: "/#author", label: "Author" },
  { href: "/offer-builder", label: "Offer builder" },
  { href: "/#price", label: courseConfig.priceLabel },
];

export function SiteHeader({ tone = "paper" }: { tone?: "paper" | "pine" }) {
  const onPine = tone === "pine";
  return (
    <header className={onPine ? "text-paper" : "border-b border-line text-ink"}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 md:px-6">
        <Link href="/" className="font-display text-lg leading-tight">
          {courseConfig.title}
        </Link>
        <nav aria-label="Page" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="underline-offset-4 hover:underline">
              {link.label}
            </a>
          ))}
          <Link href={FREE_LESSON_HREF} className={`btn ${onPine ? "btn-ghost" : "btn-pine"} min-h-10 px-4 py-2`}>
            Read lesson 1 free
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-ink-soft md:flex-row md:items-end md:justify-between md:px-6">
        <div>
          <p className="font-display text-base text-ink">{courseConfig.title}</p>
          <p className="mt-1 max-w-xl">
            Lessons, scripts, and templates for selling an AI receptionist. Examples are labeled as examples. This is
            not legal advice and not a promise of clients or income.
          </p>
        </div>
        <nav aria-label="Footer" className="flex gap-4">
          <Link href="/privacy" className="underline underline-offset-4">
            Privacy
          </Link>
          <Link href="/terms" className="underline underline-offset-4">
            Terms
          </Link>
          <Link href="/learn" className="underline underline-offset-4">
            Lessons
          </Link>
        </nav>
      </div>
    </footer>
  );
}
