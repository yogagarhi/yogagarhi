import assert from "node:assert/strict";
import {
  OFFER_CYCLE_ANCHOR,
  OFFER_CYCLE_DAYS,
  OFFER_LABEL,
  getOfferCycleEnd,
  getOfferTimeRemaining,
  formatIstIso,
} from "../src/lib/offer.ts";

assert.equal(OFFER_CYCLE_ANCHOR, "2026-12-06T23:59:59+05:30");
assert.equal(OFFER_CYCLE_DAYS, 7);
assert.equal(OFFER_LABEL, "OFFER ENDS IN:");

const cases = [
  {
    name: "Wednesday morning (2026-12-02 02:00 IST)",
    now: "2026-12-02T02:00:00+05:30",
    expectedEnd: "2026-12-06T23:59:59+05:30",
    expectedDigits: { days: 4, hours: 21, minutes: 59, seconds: 59 },
  },
  {
    name: "1 second before Sunday end (2026-12-06 23:59:58 IST)",
    now: "2026-12-06T23:59:58+05:30",
    expectedEnd: "2026-12-06T23:59:59+05:30",
    expectedDigits: { days: 0, hours: 0, minutes: 0, seconds: 1 },
  },
  {
    name: "Exact Sunday rollover instant (2026-12-06 23:59:59 IST)",
    now: "2026-12-06T23:59:59+05:30",
    expectedEnd: "2026-12-13T23:59:59+05:30",
    expectedDigits: { days: 6, hours: 23, minutes: 59, seconds: 59 },
  },
  {
    name: "Monday midnight after rollover (2026-12-07 00:00:00 IST)",
    now: "2026-12-07T00:00:00+05:30",
    expectedEnd: "2026-12-13T23:59:59+05:30",
    expectedDigits: { days: 6, hours: 23, minutes: 59, seconds: 59 },
  },
  {
    name: "Second week mid-cycle (2026-12-14 12:00:00 IST)",
    now: "2026-12-14T12:00:00+05:30",
    expectedEnd: "2026-12-20T23:59:59+05:30",
    expectedDigits: { days: 6, hours: 11, minutes: 59, seconds: 59 },
  },
];

for (const c of cases) {
  const nowMs = Date.parse(c.now);
  const endDate = getOfferCycleEnd(nowMs);
  const actualEnd = formatIstIso(endDate);
  const rem = getOfferTimeRemaining(nowMs);

  assert.equal(actualEnd, c.expectedEnd, `${c.name}: end mismatch`);
  assert.ok(rem.days >= 0 && rem.days <= 6, `${c.name}: days out of 0..6 (${rem.days})`);
  assert.notEqual(
    `${rem.days}:${rem.hours}:${rem.minutes}:${rem.seconds}`,
    "0:0:0:0",
    `${c.name}: never 00:00:00:00`
  );
  assert.deepEqual(
    { days: rem.days, hours: rem.hours, minutes: rem.minutes, seconds: rem.seconds },
    c.expectedDigits,
    `${c.name}: digits mismatch`
  );

  const p = (n) => String(n).padStart(2, "0");
  console.log(
    `PASS | ${c.name} -> end=${actualEnd} | ${p(rem.days)}d ${p(rem.hours)}h ${p(rem.minutes)}m ${p(rem.seconds)}s`
  );
}

console.log("All weekly cycle unit tests passed.");
