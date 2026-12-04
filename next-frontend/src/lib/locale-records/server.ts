/**
 * Server (RSC) side of "#locale-records".
 *
 * The translation tables hold every locale (~425 KB of source). Importing them
 * from a client component ships all 11 languages in the page's JavaScript.
 * Instead, client components call `useLocaleRecords()` from "#locale-records":
 *  - in server components that import resolves here and returns the full tables;
 *  - in client components it resolves to ./client.ts, which reads the slice the
 *    page put into NextIntlClientProvider via `pickLocaleRecords(locale)`.
 */
import {
  YOGAGARHI_DIFFERENCE_RISHIKESH,
  YOGAGARHI_DIFFERENCE_VARKALA,
  TRUST_BADGES_RISHIKESH,
  TRUST_BADGES_VARKALA,
  COMPARE_COURSES_UI,
  EXPLORE_MORE_COURSES_UI,
  BEST_TIME_TO_VISIT_UI,
  HOW_TO_REACH_UI,
  FAQS_HEADER_UI,
} from "@/constants/courseSectionsTranslations";
import { STUDY_GUIDE_RISHIKESH, STUDY_GUIDE_VARKALA } from "@/constants/courseStudyGuidesTranslations";
import { WHY_RISHIKESH_TRANSLATIONS, WHY_VARKALA_TRANSLATIONS } from "@/constants/whyLocationTranslations";
import { ALSO_AVAILABLE_RISHIKESH, ALSO_AVAILABLE_VARKALA } from "@/constants/alsoAvailableTranslations";
import {
  LOCALIZED_HELPFUL_GUIDES,
  LOCALIZED_POST_SUPPORT,
  LOCALIZED_ACCOMMODATION_NOTICE,
} from "@/constants/courseCardTranslations";
import { YOGA_ALLIANCE_UI } from "@/constants/yogaAllianceTranslations";
import type { LocaleRecords } from "./types";

const ALL: LocaleRecords = {
  YOGAGARHI_DIFFERENCE_RISHIKESH,
  YOGAGARHI_DIFFERENCE_VARKALA,
  TRUST_BADGES_RISHIKESH,
  TRUST_BADGES_VARKALA,
  COMPARE_COURSES_UI,
  EXPLORE_MORE_COURSES_UI,
  BEST_TIME_TO_VISIT_UI,
  HOW_TO_REACH_UI,
  FAQS_HEADER_UI,
  STUDY_GUIDE_RISHIKESH,
  STUDY_GUIDE_VARKALA,
  WHY_RISHIKESH_TRANSLATIONS,
  WHY_VARKALA_TRANSLATIONS,
  ALSO_AVAILABLE_RISHIKESH,
  ALSO_AVAILABLE_VARKALA,
  LOCALIZED_HELPFUL_GUIDES,
  LOCALIZED_POST_SUPPORT,
  LOCALIZED_ACCOMMODATION_NOTICE,
  YOGA_ALLIANCE_UI,
};

export function useLocaleRecords(): LocaleRecords {
  return ALL;
}

/**
 * The tables cut down to English (the fallback every section uses) plus the
 * active locale — what a page hands to its client components.
 */
export function pickLocaleRecords(locale: string): LocaleRecords {
  const out: Record<string, Record<string, unknown>> = {};
  for (const [name, table] of Object.entries(ALL as Record<string, Record<string, unknown>>)) {
    const slice: Record<string, unknown> = { en: table.en };
    if (locale !== "en" && table[locale] !== undefined) slice[locale] = table[locale];
    out[name] = slice;
  }
  return out as unknown as LocaleRecords;
}
