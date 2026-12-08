import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="mx-auto max-w-3xl px-4 py-20 md:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">404</p>
        <h1 className="mt-2 font-display text-5xl">That page is not in the playbook.</h1>
        <p className="mt-4 text-ink-soft">The sales page and the free lesson are.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-pine">
            Sales page
          </Link>
          <Link href="/learn" className="btn btn-ghost">
            Lessons
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
