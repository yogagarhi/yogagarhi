export const OFFER_CYCLE_ANCHOR = "2026-12-06T23:59:59+05:30"; // first Sunday end (IST, UTC+05:30)
export const OFFER_CYCLE_DAYS = 7;
export const OFFER_LABEL = "OFFER ENDS IN:";

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = 60 * MS_PER_SECOND;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;
const MS_PER_DAY = 24 * MS_PER_HOUR;

/**
 * Pure function returning the current weekly cycle end timestamp:
 * smallest OFFER_CYCLE_ANCHOR + n * OFFER_CYCLE_DAYS (integer n >= 0) strictly greater than `now`.
 * Uses fixed UTC epoch / explicit +05:30 offset arithmetic so all timezones compute identically.
 */
export function getOfferCycleEnd(now: Date | number = Date.now()): Date {
  const nowMs = typeof now === "number" ? now : now.getTime();
  const anchorMs = Date.parse(OFFER_CYCLE_ANCHOR);
  const cycleMs = OFFER_CYCLE_DAYS * MS_PER_DAY;

  if (nowMs < anchorMs) {
    return new Date(anchorMs);
  }

  const elapsedMs = nowMs - anchorMs;
  const n = Math.floor(elapsedMs / cycleMs) + 1;
  return new Date(anchorMs + n * cycleMs);
}

/**
 * Computes two-digit countdown components to the active cycle end.
 * Automatically rolls over to the next 7-day cycle at 0 — never returns expired/zeros.
 */
export function getOfferTimeRemaining(now: Date | number = Date.now()): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  endDate: Date;
} {
  const nowMs = typeof now === "number" ? now : now.getTime();
  const endDate = getOfferCycleEnd(nowMs);
  let remainingMs = endDate.getTime() - nowMs;

  const cycleMs = OFFER_CYCLE_DAYS * MS_PER_DAY;
  if (remainingMs >= cycleMs) {
    remainingMs = cycleMs - MS_PER_SECOND;
  }

  const days = Math.floor(remainingMs / MS_PER_DAY);
  const hours = Math.floor((remainingMs % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((remainingMs % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((remainingMs % MS_PER_MINUTE) / MS_PER_SECOND);

  return { days, hours, minutes, seconds, endDate };
}

/**
 * Formats an instant as an ISO-8601 string in fixed IST (UTC+05:30).
 */
export function formatIstIso(date: Date | number): string {
  const ms = (typeof date === "number" ? date : date.getTime()) + 5.5 * MS_PER_HOUR;
  const d = new Date(ms);
  const pad = (v: number) => String(v).padStart(2, "0");
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}+05:30`;
}
