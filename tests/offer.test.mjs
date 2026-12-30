import assert from "node:assert/strict";
import test from "node:test";
import { offerLadder, funnelMath, salesCopy, outreachDm } from "../lib/offer.ts";
const input = {niche:"HVAC",town:"Cullman, AL",core:397,higher:789,setup:0,goal:10000,closeRate:25,bookRate:10};
test("first-touch draft asks about missed calls without claiming unperformed calls",()=>{
 const text=outreachDm(input);
 assert.match(text,/HVAC.*Cullman, AL/);
 assert.match(text,/email.*details|details.*email/);
 assert.doesNotMatch(text,/I called|we called|went to voicemail/i);
});
test("offer copy does not promise every missed call is a job or default unapproved SMS",()=>{
 assert.match(salesCopy(input),/could be a missed job/);
 assert.match(salesCopy(input),/with your permission/);
 assert.match(offerLadder(input).find(x=>x.tier==="Core").offer,/emails/);
 assert.match(offerLadder(input).find(x=>x.tier==="Higher").offer,/carrier approval/);
 assert.match(salesCopy(input),/\$397\/month, no setup fee/);
});
test("funnel estimate retains its original arithmetic",()=>{
 const math=funnelMath(input);
 assert.equal(math.clients,19);
 assert.equal(math.demos,76);
 assert.equal(math.conversations,760);
 assert.equal(math.infeasible,false);
});
