import type { Metadata } from "next";
import Link from "next/link";
import { OfferBuilder } from "@/components/offer-builder";
import { Enroll } from "@/components/enroll";
import { FREE_LESSON_HREF } from "@/lib/site";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { courseConfig } from "@/content/course.config";

export const metadata: Metadata = {
  title: "AI receptionist agency offer and funnel builder",
  description: "Build an offer ladder for an AI receptionist agency, see how many demos and conversations a monthly goal takes, and get sales page copy and a first outreach message. Free.",
  alternates: { canonical: "/offer-builder" },
};

export default function OfferBuilderPage() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="mx-auto max-w-5xl px-4 py-14 md:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">Free tool</p>
        <h1 className="mt-2 font-display text-5xl leading-tight">Build your AI receptionist offer and funnel.</h1>
        <p className="mt-4 max-w-3xl text-lg text-ink-soft">
          Expertise sells when it is packaged: a free first step, a demo that makes it real, a monthly plan, and a higher rung.
          Fill in your niche and numbers to get the ladder, the math behind your goal, and the words for the page and the first message.
        </p>
        <OfferBuilder core={courseConfig.examplePricing.core.price} higher={courseConfig.examplePricing.higher.price} />
        <section className="mt-10 grid gap-6 rounded-2xl border border-line bg-card p-6 md:grid-cols-2 md:p-8" aria-labelledby="next-step">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">Turn this plan into a working offer</p>
            <h2 id="next-step" className="mt-2 font-display text-3xl">{courseConfig.title}</h2>
            <p className="mt-3 text-ink-soft">
              Learn the phone setup, prompt, client intake, pricing, outreach and QA steps. Includes 32 lessons and 6 editable templates.
              One-time {courseConfig.priceLabel}; no subscription or promise of clients or income.
            </p>
            <Link href={FREE_LESSON_HREF} className="mt-4 inline-block font-semibold underline underline-offset-4">Read lesson 1 free</Link>
          </div>
          <div className="self-center rounded-xl bg-paper p-5">
            <Enroll />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
