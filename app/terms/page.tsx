import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { courseConfig } from "@/content/course.config";

export const metadata: Metadata = {
  title: "Terms",
  description: `Plain-language terms for using ${courseConfig.title}. Not legal advice and not a promise of income.`,
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="mx-auto max-w-3xl px-4 py-14 md:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">Terms</p>
        <h1 className="mt-2 font-display text-5xl leading-tight">Terms</h1>
        <p className="mt-4 text-sm text-ink-soft">Last updated December 8, 2026.</p>
        <div className="lesson mt-8">
          <h2>The materials</h2>
          <p>
            {courseConfig.title} is educational material for people who want to set up and sell an AI receptionist to
            local businesses. You may use the templates in work you do for your own clients. You may not resell or
            republish the lessons or templates as a course of your own.
          </p>
          <h2>No income promise</h2>
          <p>
            Nothing on this site is a promise of clients, close rates, rankings, or revenue. Prices such as{" "}
            {courseConfig.priceLabel} for the course, and the {courseConfig.examplePricing.core.name} and{" "}
            {courseConfig.examplePricing.higher.name} client prices, are examples. Sample math in the lessons is
            labeled as an example. Your results depend on your offers, your costs, and your clients.
          </p>
          <h2>Not legal, medical, or financial advice</h2>
          <p>
            Compliance lessons describe registration steps and common US rules so you know what to look up and what to
            ask a lawyer. They are not legal advice. A lawyer licensed where you and your client operate should review
            call recording, texts, and any guarantee you publish. The dental lesson is not clinical guidance. The law
            lesson is not legal advice for a caller.
          </p>
          <h2>The display price</h2>
          <p>
            The sales page shows {courseConfig.priceLabel} one-time. This site does not charge a card. If
            NEXT_PUBLIC_CHECKOUT_URL is set, the buy button goes to that address, and that checkout&apos;s terms and
            refund rules apply. If it is not set, the page collects a waitlist signup only when a waitlist inbox is
            configured. There is no refund promise on this site beyond what the connected checkout shows at purchase.
          </p>
          <h2>Your clients and your traffic</h2>
          <p>
            You are responsible for the phone numbers, prompts, recordings, and messages you put into production. Do
            not present an example script, an example price, or a published guarantee from another company as if it
            were your contract, unless you can perform it and a lawyer has reviewed it. Carrier fees, voice-vendor
            rates, and registration timelines change. Recheck them before you quote a client.
          </p>
          <h2>The live businesses named in the lessons</h2>
          <p>
            {courseConfig.author.name} operates {courseConfig.author.service} and {courseConfig.author.company}. Those
            sites describe their own products. Buying this playbook does not make you a partner, reseller, or agent of
            those businesses, and it does not entitle you to their demo line, their clients, or their guarantees.
          </p>
          <h2>As-is</h2>
          <p>
            The lessons and templates are provided as-is. To the extent the law allows, the publisher is not liable for
            lost profits, carrier fines, or client disputes that come from how you use the material. Some places do not
            allow certain limits, so those limits apply only as far as they legally can.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
