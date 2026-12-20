import Link from "next/link";
import { courseConfig } from "@/content/course.config";
import { FREE_LESSON_HREF, checkoutUrl, contactEmail, waitlistConfigured } from "@/lib/site";
import { WaitlistForm } from "./waitlist-form";

/**
 * The buy box. It picks the first path that is configured:
 * 1. NEXT_PUBLIC_CHECKOUT_URL  -> a real buy button.
 * 2. WAITLIST_WEBHOOK_URL      -> a waitlist form that actually stores the signup.
 * 3. NEXT_PUBLIC_CONTACT_EMAIL -> an email link to request access.
 * 4. none of them              -> no dead-end form; send the visitor to the free lesson.
 */
export function Enroll() {
  const href = checkoutUrl();
  if (href) {
    return (
      <div className="grid gap-3">
        <a className="btn btn-primary w-full sm:w-auto" href={href}>
          Get the playbook · {courseConfig.priceLabel}
        </a>
        <p className="text-sm text-ink-soft">
          Secure checkout. After you pay, the confirmation gives you your access code. Enter it on the{" "}
          <Link href="/learn" className="underline underline-offset-4">
            Lessons page
          </Link>{" "}
          to unlock every lesson and template in this browser.
        </p>
      </div>
    );
  }

  if (waitlistConfigured()) {
    return (
      <div className="grid gap-3">
        <p className="text-sm text-ink-soft">
          Checkout is not open yet. Leave your name and email and you will hear when it opens. Lesson 1 is free right
          now.
        </p>
        <WaitlistForm />
      </div>
    );
  }

  const email = contactEmail();
  if (email) {
    const subject = encodeURIComponent(`Access to ${courseConfig.title}`);
    const body = encodeURIComponent(
      `Hi ${courseConfig.author.name.split(" ")[0]},\n\nI'd like access to ${courseConfig.title} (${courseConfig.priceLabel}).\n\nName:\nBusiness or agency:\n`,
    );
    return (
      <div className="grid gap-3">
        <a className="btn btn-primary w-full sm:w-auto" href={`mailto:${email}?subject=${subject}&body=${body}`}>
          Request access by email
        </a>
        <p className="text-sm text-ink-soft">
          Online checkout is not open yet. Send a short email and you will get a reply with how to pay and your access
          code. Or{" "}
          <Link href={FREE_LESSON_HREF} className="underline underline-offset-4">
            read lesson 1 free
          </Link>{" "}
          first.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      <Link className="btn btn-primary w-full sm:w-auto" href={FREE_LESSON_HREF}>
        Read lesson 1 free
      </Link>
      <p className="text-sm text-ink-soft">
        Checkout for the full playbook is not open yet. Lesson 1 is open to everyone, no email needed.
      </p>
    </div>
  );
}
