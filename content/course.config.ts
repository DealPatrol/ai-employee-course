/**
 * Product name, price, author, and the example packages live here.
 * The sales page and the reader import this file. Lessons say "this playbook"
 * so a rename does not require an edit in every chapter.
 */
export const courseConfig = {
  title: "The AI Receptionist Agency Playbook",
  eyebrow: "For agency owners and freelancers",
  description:
    "A practical course on setting up and selling an AI receptionist to local businesses: a Twilio number, a voice agent, qualifying questions, and a post-call summary to the caller and the owner.",
  price: 297,
  priceLabel: "$297",
  author: {
    name: "Cole Collins",
    product: "Ava",
    service: "Executive Receptionist",
    serviceUrl: "https://executivereceptionist.com",
    company: "Front Porch Growth",
    companyUrl: "https://frontporchgrowth.com",
    region: "North Alabama",
    town: "Hanceville, Alabama",
  },
  /**
   * Example monthly prices used in outreach for the live service.
   * The public pricing page lists the higher plan as Elite. This playbook
   * also uses the working package name Full Shop for that $789 price.
   * Recheck both pages before quoting inclusions, minute buckets, or overage.
   */
  examplePricing: {
    core: {
      name: "Core",
      price: 397,
      setupFee: 0,
    },
    higher: {
      name: "Full Shop",
      publicName: "Elite",
      price: 789,
      setupFee: 0,
    },
  },
} as const;

export const templateFiles = [
  {
    href: "/templates/receptionist-prompt-template.md",
    title: "Receptionist prompt",
    file: "receptionist-prompt-template.md",
    detail: "System prompt with slots for the shop, questions, booking, transfer, and text consent.",
  },
  {
    href: "/templates/client-intake-form.md",
    title: "Client intake form",
    file: "client-intake-form.md",
    detail: "What you collect before you buy a number or write a greeting.",
  },
  {
    href: "/templates/proposal.md",
    title: "Proposal",
    file: "proposal.md",
    detail: "A one-document offer: scope, price, minutes, and who does what.",
  },
  {
    href: "/templates/outreach-scripts.md",
    title: "Outreach scripts",
    file: "outreach-scripts.md",
    detail: "Cold call, voicemail, email, postcard, and DM scripts, plus the demo-line opener.",
  },
  {
    href: "/templates/pricing-calculator.csv",
    title: "Pricing calculator",
    file: "pricing-calculator.csv",
    detail: "A CSV of example inputs and the arithmetic. Replace every rate with your own.",
  },
  {
    href: "/templates/sop-checklist.md",
    title: "SOP checklist",
    file: "sop-checklist.md",
    detail: "Build, QA calls, go-live, and the first-week check.",
  },
] as const;
