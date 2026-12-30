"use client";

import { useState } from "react";
import { funnelMath, offerLadder, outreachDm, salesCopy, type OfferInput } from "@/lib/offer";

export function OfferBuilder({ core, higher }: { core: number; higher: number }) {
  const [niche, setNiche] = useState("HVAC");
  const [town, setTown] = useState("Cullman, AL");
  const [coreP, setCore] = useState(String(core));
  const [higherP, setHigher] = useState(String(higher));
  const [setup, setSetup] = useState("0");
  const [goal, setGoal] = useState("10000");
  const [closeRate, setClose] = useState("25");
  const [bookRate, setBook] = useState("10");
  const n = (v: string) => {
    const x = Number(v.replace(/[$,%\s]/g, ""));
    return Number.isFinite(x) ? x : 0;
  };
  const input: OfferInput = { niche: niche.trim(), town: town.trim(), core: n(coreP), higher: n(higherP), setup: n(setup), goal: n(goal), closeRate: n(closeRate), bookRate: n(bookRate) };
  const ladder = offerLadder(input);
  const math = funnelMath(input);
  const copy = salesCopy(input);
  const dm = outreachDm(input);
  const fields: Array<[string, string, (v: string) => void]> = [
    ["Niche", niche, setNiche],
    ["Town", town, setTown],
    ["Core price / mo", coreP, setCore],
    ["Higher price / mo", higherP, setHigher],
    ["Setup fee", setup, setSetup],
    ["Monthly recurring goal", goal, setGoal],
    ["Demo close rate %", closeRate, setClose],
    ["Conversations that book a demo %", bookRate, setBook],
  ];

  return (
    <div className="mt-8 grid gap-8">
      <section className="rounded-lg border border-line bg-card p-5 md:p-7">
        <h2 className="font-display text-3xl">Your numbers</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {fields.map(([label, value, set]) => (
            <label key={label} className="text-sm font-semibold">
              {label}
              <input value={value} onChange={(e) => set(e.target.value)} className="mt-1 w-full rounded border border-line bg-paper px-3 py-2 font-normal" />
            </label>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-line bg-card p-5 md:p-7">
        <h2 className="font-display text-3xl">Offer ladder</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b border-line"><th className="py-2">Rung</th><th>Offer</th><th>Price</th><th>Its job</th></tr></thead>
            <tbody>
              {ladder.map((r) => (
                <tr key={r.tier} className="border-b border-line align-top"><td className="py-2 font-semibold">{r.tier}</td><td className="pr-3">{r.offer}</td><td className="pr-3 whitespace-nowrap">{r.price}</td><td className="text-ink-soft">{r.job}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-lg border border-line bg-card p-5 md:p-7">
        <h2 className="font-display text-3xl">What the goal takes</h2>
        <dl className="mt-4 grid gap-3 sm:grid-cols-4">
          {[["Avg account / mo", "$" + Math.round(math.avg)], ["Clients", String(math.clients)], ["Demos", math.infeasible ? "Not reachable" : String(math.demos)], ["Conversations", math.infeasible ? "Not reachable" : String(math.conversations)]].map(([k, v]) => (
            <div key={k} className="rounded border border-line p-3"><dt className="text-sm text-ink-soft">{k}</dt><dd className="font-display text-3xl">{v}</dd></div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-ink-soft">Assumes 60% of clients on Core and 40% on the higher plan. Your rates are your own. Nothing here is a promise of results.</p>
      </section>

      <section className="rounded-lg border border-line bg-card p-5 md:p-7">
        <h2 className="font-display text-3xl">Sales page and first message</h2>
        <p className="mt-2 text-sm text-ink-soft">Drafts only. Confirm your demo, service scope, and pricing before using this copy. Never claim you contacted a business or tested its calls unless you did.</p>
        <pre className="mt-4 whitespace-pre-wrap rounded bg-paper-2 p-4 text-sm">{copy}</pre>
        <pre className="mt-4 whitespace-pre-wrap rounded bg-paper-2 p-4 text-sm">{dm}</pre>
        <button type="button" onClick={() => navigator.clipboard?.writeText(copy + "\n\n" + dm)} className="btn btn-pine mt-4 min-h-10 px-4 py-2">Copy both</button>
      </section>
    </div>
  );
}
