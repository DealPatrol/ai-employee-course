import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { courseConfig } from "@/content/course.config";

export const metadata: Metadata = {
  title: "Privacy",
  description: `What ${courseConfig.title} stores when you join the waitlist, unlock lessons, or read on this site.`,
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="mx-auto max-w-3xl px-4 py-14 md:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">Privacy</p>
        <h1 className="mt-2 font-display text-5xl leading-tight">Privacy</h1>
        <p className="mt-4 text-sm text-ink-soft">Last updated December 20, 2026.</p>
        <div className="lesson mt-8">
          <h2>What this site is</h2>
          <p>
            {courseConfig.title} is a course site. The buy button sends you to a separate checkout site to pay the $
            {courseConfig.price} price. This site never sees your card number.
          </p>
          <h2>Waitlist</h2>
          <p>
            Before checkout opens, the sales page may show a form for your name and email. There is also a hidden
            field meant to catch automated signups. If that hidden field is filled, the signup is discarded. If the
            page instead shows an email link, your message goes straight to the author&apos;s inbox from your own
            email app.
          </p>
          <p>
            When the server has an https waitlist inbox configured (WAITLIST_WEBHOOK_URL), the name, email, and course
            title are sent to that address. When it is not configured, the form is not shown.
            This site does not keep a database of waitlist emails.
          </p>
          <h2>Access cookie</h2>
          <p>
            The lesson reader checks a code that stays in the server environment. A matching code sets an httpOnly
            cookie named course_access. The cookie holds a signature, not the code itself. It lasts 180 days. You can
            clear it with &quot;Lock this browser&quot; inside the reader. The cookie is not used for advertising.
          </p>
          <h2>Progress</h2>
          <p>
            When you mark a lesson done, the lesson id is saved in localStorage on that browser. It is not sent to the
            server.
          </p>
          <h2>What we do not add</h2>
          <p>
            This deployment does not include a third-party analytics script, an ad pixel, or a marketing-cookie banner,
            because those tools are not installed. Hosting logs (for example at your host) can still record IP address
            and the URL requested. That is the host&apos;s logging, not a list this app builds.
          </p>
          <h2>Templates and lessons</h2>
          <p>
            Template files are static downloads. Lessons that are not the free preview are withheld unless the access
            cookie is present. Do not put a client&apos;s secrets into this site. The course does not ask you to.
          </p>
          <h2>Other sites</h2>
          <p>
            Links to {courseConfig.author.service}, {courseConfig.author.company}, Twilio, a voice-agent vendor, Vercel,
            or a checkout page leave this site. Those sites have their own privacy notices.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
