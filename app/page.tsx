import type { Metadata } from "next";
import Link from "next/link";
import { courseConfig, templateFiles } from "@/content/course.config";
import { Enroll } from "@/components/enroll";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { getCurriculum, getLessons } from "@/lib/content";
import { absoluteUrl, checkoutUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: `${courseConfig.title}: set up and sell an AI receptionist to local businesses`,
  },
  description: courseConfig.description,
  alternates: { canonical: "/" },
};

/** Minutes as an ISO 8601 duration, e.g. 135 -> PT2H15M. */
function isoDuration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `PT${h ? `${h}H` : ""}${m || !h ? `${m}M` : ""}`;
}

function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output with "<" escaped cannot close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

type Faq = { q: string; a: string };

function buildFaqs(lessonCount: number, moduleCount: number): Faq[] {
  return [
    {
      q: `What do I get for ${courseConfig.priceLabel}?`,
      a: `One-time access to all ${lessonCount} lessons across ${moduleCount} modules, plus six templates you reuse for every client: the receptionist prompt, the client intake form, the proposal, the outreach scripts, the pricing calculator, and the SOP checklist.`,
    },
    {
      q: "Can I read any of it before I buy?",
      a: "Yes. Module 1, lesson 1 is free, with no email and no code. The title and summary of every other lesson are listed on this page, so you can see the whole path first.",
    },
    {
      q: "How do I get access after I buy?",
      a: "Checkout gives you an access code. Enter it on the Lessons page and every lesson and template unlocks in that browser for six months. On a new browser or device, enter the code again.",
    },
    {
      q: "Do I have to write software?",
      a: "You follow a setup: a Twilio number, a voice agent, and one webhook that sends the post-call messages. The webhook lesson includes a full example. If you do not want to host it, the delivery module shows how to hand that piece to a contractor without handing them your whole client list.",
    },
    {
      q: "Which tools does the build use?",
      a: "Twilio for the phone number, voice, and text. A voice agent such as ElevenLabs Conversational AI or Twilio ConversationRelay. A small web app on Vercel for the webhook. Stripe, on your own account, if you bill the client monthly. This course does not provision any of those accounts for you.",
    },
    {
      q: "Will I get clients, or a certain monthly revenue?",
      a: "No. The lessons teach a service, a price example, and outreach scripts. They do not promise customers, close rates, or income. Anywhere a dollar figure is arithmetic on sample inputs, it is labeled as an example.",
    },
    {
      q: "Is the compliance module legal advice?",
      a: "No. It walks through A2P 10DLC, recording notice, and TCPA basics so you know what to register and what to ask a lawyer. Laws and carrier rules change. You and your client are responsible for the calls and texts you send.",
    },
    {
      q: "Can I sell this to a dental office or a law firm?",
      a: "The niche module covers trades, law, and dental, including what the agent must not say. The live receptionist this course is drawn from is not a HIPAA product. A clinic that would put health details in a transcript needs a different review before you sell it.",
    },
    {
      q: "Who wrote it?",
      a: "Cole Collins, who runs Executive Receptionist (the product is Ava) for home-service trades in North Alabama, through Front Porch Growth. The lessons use that live service as the worked example. They are not a claim that you will match its prices, volume, or results.",
    },
  ];
}

export default async function HomePage() {
  const [curriculum, lessons] = await Promise.all([getCurriculum(), getLessons()]);
  const preview = lessons.find((lesson) => lesson.preview);
  const { core, higher } = courseConfig.examplePricing;
  const faqs = buildFaqs(lessons.length, curriculum.length);
  const totalMinutes = lessons.reduce((sum, lesson) => sum + lesson.readingMinutes, 0);
  const provider = {
    "@type": "Person",
    name: courseConfig.author.name,
    url: courseConfig.author.serviceUrl,
  };
  const courseLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: courseConfig.title,
    description: courseConfig.description,
    url: absoluteUrl("/"),
    inLanguage: "en-US",
    provider,
    author: provider,
    isAccessibleForFree: false,
    educationalLevel: "Beginner",
    teaches: curriculum.map((mod) => mod.title),
    syllabusSections: curriculum.map((mod) => ({
      "@type": "Syllabus",
      name: mod.title,
      description: mod.summary,
    })),
    numberOfLessons: lessons.length,
    offers: {
      "@type": "Offer",
      category: "Paid",
      price: courseConfig.price,
      priceCurrency: "USD",
      url: checkoutUrl() ?? absoluteUrl("/#price"),
      availability: checkoutUrl() ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      courseWorkload: isoDuration(totalMinutes),
    },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <div className="bg-pine text-paper">
        <SiteHeader tone="pine" />
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-6 md:px-6 md:pb-24 md:pt-10">
          <p className="plate text-xs font-semibold uppercase text-brass">
            {courseConfig.title} · {curriculum.length} modules · {lessons.length} lessons
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.98] tracking-tight md:text-7xl">
            Build an AI receptionist for local shops. Sell it as a monthly service.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#f4efe6]/85">
            A step-by-step playbook for agency owners and freelancers: the phone number, the voice agent, the
            questions, the post-call texts, the pricing, the proposal, and the outreach scripts. The agent answers the
            shop&apos;s line, says it is an AI receptionist, asks the owner&apos;s questions, and sends a summary when
            the call ends.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {preview ? (
              <Link href={preview.href} className="btn btn-primary">
                Read lesson 1 free
              </Link>
            ) : null}
            <a href="#price" className="btn btn-ghost">
              Get the full playbook · {courseConfig.priceLabel}
            </a>
          </div>
          <p className="mt-3 text-sm text-[#f4efe6]/70">
            Lesson 1 is free, no email needed. Full playbook: {lessons.length} lessons and {templateFiles.length}{" "}
            client templates, one-time {courseConfig.priceLabel}.
          </p>
          <dl className="mt-14 grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-brass">Answers for the shop</dt>
              <dd className="mt-2 text-sm leading-relaxed text-[#f4efe6]/85">
                It speaks as that business, with the greeting and questions the owner approved.
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-brass">Qualifies, then can book</dt>
              <dd className="mt-2 text-sm leading-relaxed text-[#f4efe6]/85">
                Capture the lead first. Turn on appointment windows only after the handoff is reliable.
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-brass">Caller and owner both hear back</dt>
              <dd className="mt-2 text-sm leading-relaxed text-[#f4efe6]/85">
                A summary to the caller and a transcript to the owner, by text once carrier registration is approved.
              </dd>
            </div>
          </dl>
        </section>
      </div>

      <main id="content">
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6" aria-labelledby="who-heading">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">Who it&apos;s for</p>
              <h2 id="who-heading" className="mt-2 font-display text-4xl leading-tight tracking-tight">
                People who already sell to local businesses and want a phone offer they can repeat.
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-ink-soft">
              The work is inbound. A shop publishes a number. You make sure a call to that number gets a consistent
              answer, a few useful questions, and a record the owner can act on. Outbound AI cold calling is outside
              this playbook.
            </p>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                n: "01",
                title: "Agency owners",
                body: "You already run websites, ads, or GBP work for shops. This is a productized monthly line you can install from one intake form.",
              },
              {
                n: "02",
                title: "Freelancers",
                body: "You can follow a Twilio and webhook setup, or you can pay a contractor to follow the SOP while you keep the client relationship.",
              },
              {
                n: "03",
                title: "Operators in one niche",
                body: "Trades are the worked example. Law and dental are in the niche module, with the limits those calls require.",
              },
            ].map((item) => (
              <li key={item.n} className="rounded-3xl bg-card p-6 shadow-[inset_0_0_0_1px_var(--line)]">
                <p className="plate text-xs text-brass-deep">{item.n}</p>
                <h3 className="mt-3 font-display text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-y border-line bg-card" aria-labelledby="example-pricing">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2 md:px-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">Example client pricing</p>
              <h2 id="example-pricing" className="mt-2 font-display text-3xl leading-tight">
                Two monthly prices from a live service. Not a forecast of yours.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {courseConfig.author.name} uses these prices in outreach for {courseConfig.author.service}. The public
                page lists the higher plan as {higher.publicName}. This playbook also calls that price{" "}
                {higher.name}. Minute buckets, overage, and guarantees change. Read the live page before you quote it.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <article className="rounded-2xl bg-paper p-5">
                <h3 className="font-display text-2xl">{core.name}</h3>
                <p className="mt-2 font-display text-4xl">${core.price}</p>
                <p className="text-sm text-ink-soft">per month · setup fee ${core.setupFee}</p>
              </article>
              <article className="rounded-2xl bg-pine p-5 text-paper">
                <h3 className="font-display text-2xl">{higher.name}</h3>
                <p className="mt-2 font-display text-4xl">${higher.price}</p>
                <p className="text-sm text-brass">per month · setup fee ${higher.setupFee}</p>
              </article>
            </div>
          </div>
        </section>

        <section id="curriculum" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">Curriculum</p>
          <h2 className="mt-2 max-w-2xl font-display text-4xl leading-tight tracking-tight">
            Eight modules, written as steps, scripts, and checklists.
          </h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            The list below is generated from the lesson files. {preview ? "The first lesson is free." : null}
          </p>
          <div className="mt-10 grid gap-12">
            {curriculum.map((mod) => (
              <section key={mod.slug} aria-labelledby={`module-${mod.slug}`}>
                <div className="flex items-baseline gap-4">
                  <span className="plate font-display text-3xl text-pine">{String(mod.order).padStart(2, "0")}</span>
                  <div>
                    <h3 id={`module-${mod.slug}`} className="font-display text-2xl">
                      {mod.title}
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-soft">{mod.summary}</p>
                  </div>
                </div>
                <ol className="mt-4 border-t border-line">
                  {mod.lessons.map((lesson) => (
                    <li key={lesson.id} className="grid gap-1 border-b border-line py-3 md:grid-cols-[1fr_auto] md:items-baseline">
                      <div>
                        <Link href={lesson.href} className="font-medium underline decoration-line underline-offset-4">
                          {lesson.lessonOrder}. {lesson.title}
                        </Link>
                        <p className="text-sm text-ink-soft">{lesson.description}</p>
                      </div>
                      <p className="text-xs uppercase tracking-[0.14em] text-ink-soft">
                        {lesson.preview ? "Free preview" : `${lesson.readingMinutes} min`}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </section>

        {preview ? (
          <section className="mx-auto max-w-6xl px-4 pb-16 md:px-6" aria-labelledby="free-lesson-heading">
            <div className="grid gap-6 rounded-[2rem] bg-card p-6 shadow-[inset_0_0_0_1px_var(--line)] md:grid-cols-[1.4fr_auto] md:items-center md:p-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">Start free</p>
                <h2 id="free-lesson-heading" className="mt-2 font-display text-3xl leading-tight md:text-4xl">
                  Read lesson 1 before you decide: {preview.title}.
                </h2>
                <p className="mt-3 max-w-2xl text-ink-soft">
                  {preview.description} About {preview.readingMinutes} minutes. No email, no code.
                </p>
              </div>
              <Link href={preview.href} className="btn btn-primary">
                Read lesson 1 free
              </Link>
            </div>
          </section>
        ) : null}

        <section id="included" className="border-y border-line bg-pine text-paper">
          <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">What&apos;s included</p>
            <h2 className="mt-2 max-w-2xl font-display text-4xl leading-tight">
              The files you fill in for each client, plus the lessons that show how to use them.
            </h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {templateFiles.map((file) => (
                <li key={file.href} className="rounded-2xl bg-pine-2 p-5">
                  <p className="text-xs uppercase tracking-[0.14em] text-brass">{file.file}</p>
                  <h3 className="mt-2 font-display text-2xl">{file.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#f4efe6]/80">{file.detail}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-[#f4efe6]/75">
              Downloads unlock inside the reader with your access code, next to the lesson that uses each file.
            </p>
          </div>
        </section>

        <section id="author" className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-[1fr_1fr] md:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass-deep">About the author</p>
            <h2 className="mt-2 font-display text-4xl leading-tight">
              {courseConfig.author.name} runs a real AI receptionist for trades in {courseConfig.author.region}.
            </h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              The product name is {courseConfig.author.product}. It is sold as {courseConfig.author.service} for
              home-service shops around {courseConfig.author.town}. Callers reach the shop&apos;s number.{" "}
              {courseConfig.author.product} answers for that business, says she is an AI receptionist, and asks the
              questions the owner chose. The public offer emails a summary of the call today. Text to the caller and a
              transcript text to the owner are part of the build in this playbook, and they wait on phone-carrier
              registration before they go live.
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              {courseConfig.author.company} ({courseConfig.author.companyUrl.replace("https://", "")}) is the related
              marketing site: reviews, Google profile work, and AI search visibility. Those show up in the last module
              as add-ons you can scope for yourself. Read the live pages for current prices. This playbook does not
              promise you will match them.
            </p>
          </div>
          <aside className="rounded-3xl bg-card p-6 shadow-[inset_0_0_0_1px_var(--line)]">
            <p className="font-display text-2xl">Check the live service before you quote it</p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed">
              <li>
                <a className="underline underline-offset-4" href={courseConfig.author.serviceUrl}>
                  {courseConfig.author.service}
                </a>
                <span className="text-ink-soft"> — Ava, plans, and the demo line.</span>
              </li>
              <li>
                <a className="underline underline-offset-4" href={courseConfig.author.companyUrl}>
                  {courseConfig.author.company}
                </a>
                <span className="text-ink-soft"> — reviews, profile, and search-visibility offers.</span>
              </li>
              <li className="text-ink-soft">
                Stack this playbook teaches you to assemble: Twilio, a voice agent (ElevenLabs Conversational AI or
                Twilio ConversationRelay), Vercel for the webhook, and Stripe if you bill the client.
              </li>
            </ul>
          </aside>
        </section>

        <section className="border-t border-line bg-card" aria-labelledby="faq-heading">
          <div className="mx-auto max-w-3xl px-4 py-16 md:px-6">
            <h2 id="faq-heading" className="font-display text-4xl">
              Questions
            </h2>
            <div className="mt-6 divide-y divide-line">
              {faqs.map((item) => (
                <details key={item.q} className="group py-4">
                  <summary className="cursor-pointer list-none font-medium [&::-webkit-details-marker]:hidden">
                    <span className="mr-2 text-brass-deep" aria-hidden="true">
                      +
                    </span>
                    {item.q}
                  </summary>
                  <p className="mt-2 pl-5 text-sm leading-relaxed text-ink-soft">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="price" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <div className="grid gap-8 rounded-[2rem] bg-pine px-6 py-10 text-paper md:grid-cols-[1fr_1fr] md:px-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">Price</p>
              <h2 className="mt-2 font-display text-5xl">{courseConfig.priceLabel}</h2>
              <p className="mt-2 text-lg">One-time payment. No subscription.</p>
              <ul className="mt-6 space-y-2 text-sm leading-relaxed text-[#f4efe6]/85">
                <li>{lessons.length} lessons across {curriculum.length} modules, written as steps, scripts, and checklists.</li>
                <li>
                  {templateFiles.length} templates: the receptionist prompt, intake form, proposal, outreach scripts,
                  pricing calculator, and SOP checklist.
                </li>
                <li>Example client pricing from a live service, labeled as examples.</li>
                <li>Module 1, lesson 1 is free to read first.</li>
                <li>Your access code unlocks everything in your browser. Progress is saved as you go.</li>
              </ul>
            </div>
            <div className="rounded-3xl bg-paper p-5 text-ink">
              <h3 className="mb-4 font-display text-2xl">Get the playbook</h3>
              <Enroll />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={courseLd} />
      <JsonLd data={faqLd} />
    </>
  );
}
