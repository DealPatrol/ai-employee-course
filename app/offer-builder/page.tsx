import type { Metadata } from "next";
import Link from "next/link";
import { OfferBuilder } from "@/components/offer-builder";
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
        <p className="mt-10 text-sm text-ink-soft">
          The full setup, scripts, and pricing chapters are in {courseConfig.title}.{" "}
          <Link href="/learn" className="font-semibold underline">Read lesson 1 free</Link> or{" "}
          <Link href="/#price" className="font-semibold underline">see the {courseConfig.priceLabel} playbook</Link>.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
