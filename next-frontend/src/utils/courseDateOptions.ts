import { useEffect, useMemo } from "react";
import {
  BATCHES_100_HOUR,
  BATCHES_300_HOUR,
  BATCHES_100_HOUR_RISHIKESH,
  BATCHES_200_HOUR_RISHIKESH,
  BATCHES_300_HOUR_RISHIKESH,
  BATCHES_100_HOUR_VARKALA,
  BATCHES_200_HOUR_VARKALA,
  BATCHES_300_HOUR_VARKALA,
  CourseBatch,
  isBatchUpcoming,
} from "@/constants/courseDates";
import { getBali200Batches } from "@/config/bali200";

/**
 * Date options for every enrollment form (the global "Apply" modal and the
 * enroll dialogs on the course pages).
 *
 * - When the chosen course + location (or, before a course is chosen, the
 *   course page the form was opened from) has batch dates, those batches are
 *   listed, followed by "Other / flexible dates".
 * - Otherwise the next 18 months from the current month are listed (never a
 *   past month; Rishikesh and Varkala start at their first batch month).
 *
 * The submitted value is always the English "Month, YYYY" (e.g. "May, 2027"),
 * the same text the lead emails already show; only the label is localized.
 */

export type CourseDateOption = { value: string; label: string; kind: "batch" | "month" | "flexible" };

export const FLEXIBLE_DATES_VALUE = "Other / flexible dates";
const ROLLING_MONTHS = 18;
const EN_MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
// First batch month per location (same as utils/monthHelper.ts): no earlier month is offered.
const FIRST_MONTH: Record<string, { y: number; m: number }> = {
  rishikesh: { y: 2027, m: 2 },
  varkala: { y: 2027, m: 6 },
};

const intlLocale = (locale: string) => (locale === "en" ? "en-GB" : locale);
const monthValue = (y: number, m: number) => `${EN_MONTHS[m]}, ${y}`;
const parseDay = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d || 1));
};

/** Upcoming batches for a location + course, from the same lists the course pages show. */
export function getBatchesFor(location?: string, course?: string): CourseBatch[] {
  const loc = (location || "").toLowerCase();
  const hours = /(\d+)\s*-?\s*(?:hr|hour)/i.exec(course || "")?.[1];
  const table: Record<string, Record<string, () => CourseBatch[]>> = {
    bali: { "100": () => BATCHES_100_HOUR, "200": () => getBali200Batches(), "300": () => BATCHES_300_HOUR },
    rishikesh: { "100": () => BATCHES_100_HOUR_RISHIKESH, "200": () => BATCHES_200_HOUR_RISHIKESH, "300": () => BATCHES_300_HOUR_RISHIKESH },
    varkala: { "100": () => BATCHES_100_HOUR_VARKALA, "200": () => BATCHES_200_HOUR_VARKALA, "300": () => BATCHES_300_HOUR_VARKALA },
  };
  const list = hours ? table[loc]?.[hours]?.() : undefined;
  return list || [];
}

/** The next 18 months from the current month (localized label, English value). */
export function getRollingMonthOptions(locale: string, location?: string, now: Date = new Date()): CourseDateOption[] {
  let y = now.getFullYear();
  let m = now.getMonth();
  const first = FIRST_MONTH[(location || "").toLowerCase()];
  if (first && (first.y > y || (first.y === y && first.m > m))) {
    y = first.y;
    m = first.m;
  }
  const fmt = new Intl.DateTimeFormat(intlLocale(locale), { month: "long", year: "numeric", timeZone: "UTC" });
  const out: CourseDateOption[] = [];
  for (let i = 0; i < ROLLING_MONTHS; i++) {
    const mm = (m + i) % 12;
    const yy = y + Math.floor((m + i) / 12);
    out.push({ value: monthValue(yy, mm), label: fmt.format(new Date(Date.UTC(yy, mm, 1))), kind: "month" });
  }
  return out;
}

export function buildCourseDateOptions({
  locale,
  location,
  batches,
  flexibleLabel,
  now = new Date(),
}: {
  locale: string;
  location?: string;
  batches?: CourseBatch[];
  flexibleLabel: string;
  now?: Date;
}): CourseDateOption[] {
  const upcoming = (batches || []).filter((b) => b.startDate && isBatchUpcoming(b, now));
  if (upcoming.length === 0) return getRollingMonthOptions(locale, location, now);
  const fmt = new Intl.DateTimeFormat(intlLocale(locale), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const options: CourseDateOption[] = upcoming.map((b) => {
    const start = parseDay(b.startDate!);
    const end = b.endDate ? parseDay(b.endDate) : start;
    return {
      value: monthValue(start.getUTCFullYear(), start.getUTCMonth()),
      label: fmt.formatRange ? fmt.formatRange(start, end) : `${fmt.format(start)} – ${fmt.format(end)}`,
      kind: "batch",
    };
  });
  options.push({ value: FLEXIBLE_DATES_VALUE, label: flexibleLabel, kind: "flexible" });
  return options;
}

/**
 * Options for a form's date field. Batches come from the chosen course +
 * location; before a course is chosen, from the page the form was opened on.
 * A selected date that is no longer offered (after changing course or
 * location) is cleared through `onInvalid`.
 */
export function useCourseDateOptions({
  locale,
  location,
  course,
  pageLocation,
  pageBatches,
  flexibleLabel,
  selected,
  onInvalid,
}: {
  locale: string;
  location?: string;
  course?: string;
  pageLocation?: string;
  pageBatches?: CourseBatch[];
  flexibleLabel: string;
  selected?: string;
  onInvalid?: () => void;
}): CourseDateOption[] {
  const sameAsPage = !location || !pageLocation || location.toLowerCase() === pageLocation.toLowerCase();
  const batches = course ? getBatchesFor(location, course) : sameAsPage && pageBatches ? pageBatches : [];
  const batchKey = batches.map((b) => `${b.startDate}|${b.endDate}`).join(",");
  const options = useMemo(
    () => buildCourseDateOptions({ locale, location, batches, flexibleLabel }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale, location, batchKey, flexibleLabel]
  );
  useEffect(() => {
    if (selected && onInvalid && !options.some((o) => o.value === selected)) onInvalid();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options, selected]);
  return options;
}
