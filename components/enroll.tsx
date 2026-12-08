import { courseConfig } from "@/content/course.config";
import { checkoutUrl } from "@/lib/site";
import { WaitlistForm } from "./waitlist-form";

export function Enroll() {
  const href = checkoutUrl();
  if (href) {
    return (
      <div className="grid gap-3">
        <a className="btn btn-primary w-full sm:w-auto" href={href}>
          Buy the playbook · {courseConfig.priceLabel}
        </a>
        <p className="text-sm text-ink-soft">
          The button leaves this site for the checkout URL in NEXT_PUBLIC_CHECKOUT_URL. This site does not create a
          Stripe product and does not charge the card itself.
        </p>
      </div>
    );
  }
  return <WaitlistForm />;
}
