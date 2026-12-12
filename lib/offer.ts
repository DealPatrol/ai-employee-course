export interface OfferInput {
  niche: string;
  town: string;
  core: number;
  higher: number;
  setup: number;
  goal: number;
  closeRate: number;
  bookRate: number;
}

export interface Rung {
  tier: string;
  offer: string;
  price: string;
  job: string;
}

export function offerLadder(i: OfferInput): Rung[] {
  const n = i.niche || "local service";
  return [
    { tier: "Free", offer: "Missed-call audit: we call your shop after hours and send what happened", price: "$0", job: "Gets the meeting" },
    { tier: "Demo", offer: "A live demo line answering as a " + n + " receptionist for " + (i.town || "your town"), price: "$0", job: "Makes it real in 2 minutes" },
    { tier: "Core", offer: "AI receptionist that answers, qualifies, and texts the owner a summary", price: "$" + i.core + "/mo" + (i.setup ? " + $" + i.setup + " setup" : ""), job: "Recurring base" },
    { tier: "Higher", offer: "Core plus booking, follow-up texts, and a monthly call review", price: "$" + i.higher + "/mo", job: "Lifts average account value" },
    { tier: "Done for you", offer: "Website fixes, Google profile, and review requests on top", price: "Quote", job: "Top of the ladder for busy owners" },
  ];
}

/** Clients, demos and conversations needed for a monthly recurring goal at a 60/40 Core/Higher mix. */
export function funnelMath(i: OfferInput) {
  const avg = i.core * 0.6 + i.higher * 0.4;
  const clients = avg > 0 ? Math.ceil(i.goal / avg) : 0;
  const demos = i.closeRate > 0 ? Math.ceil(clients / (i.closeRate / 100)) : 0;
  const conversations = i.bookRate > 0 ? Math.ceil(demos / (i.bookRate / 100)) : 0;
  // A positive goal can't be reached with a zero price, close rate, or booking rate.
  const infeasible = i.goal > 0 && (avg <= 0 || i.closeRate <= 0 || i.bookRate <= 0);
  return { avg, clients, demos, conversations, infeasible };
}

export function salesCopy(i: OfferInput): string {
  const n = i.niche || "local service";
  const t = i.town || "your town";
  return [
    "HEADLINE",
    "Every call your " + n + " shop misses in " + t + " is a job for the shop that picked up.",
    "",
    "SUBHEAD",
    "An AI receptionist answers 24/7, asks your questions, and texts you the job details right after the call ends.",
    "",
    "OFFER",
    "$" + i.core + "/month" + (i.setup ? ", $" + i.setup + " setup" : ", no setup fee") + ", month to month. Try the demo line first.",
    "",
    "CALL TO ACTION",
    "Get a free missed-call audit: we call after hours and send you what your customers hear.",
  ].join("\n");
}

export function outreachDm(i: OfferInput): string {
  return "Hey, I called a few " + (i.niche || "local") + " shops in " + (i.town || "town") + " after hours this week and most went to voicemail. I set up AI receptionists that answer, qualify, and text the owner. Want me to run a free missed-call check on yours and send you what happened?";
}
