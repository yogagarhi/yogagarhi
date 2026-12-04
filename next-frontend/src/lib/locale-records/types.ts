import type * as CourseSections from "@/constants/courseSectionsTranslations";
import type * as StudyGuides from "@/constants/courseStudyGuidesTranslations";
import type * as WhyLocation from "@/constants/whyLocationTranslations";
import type * as AlsoAvailable from "@/constants/alsoAvailableTranslations";
import type * as CourseCard from "@/constants/courseCardTranslations";
import type * as YogaAlliance from "@/constants/yogaAllianceTranslations";

/**
 * The per-locale UI text tables used by course-page sections. Each table is a
 * `Record<locale, data>`; components index it with the active locale and fall
 * back to `.en`.
 */
export type LocaleRecords = Pick<
  typeof CourseSections,
  | "YOGAGARHI_DIFFERENCE_RISHIKESH"
  | "YOGAGARHI_DIFFERENCE_VARKALA"
  | "TRUST_BADGES_RISHIKESH"
  | "TRUST_BADGES_VARKALA"
  | "COMPARE_COURSES_UI"
  | "EXPLORE_MORE_COURSES_UI"
  | "BEST_TIME_TO_VISIT_UI"
  | "HOW_TO_REACH_UI"
  | "FAQS_HEADER_UI"
> &
  Pick<typeof StudyGuides, "STUDY_GUIDE_RISHIKESH" | "STUDY_GUIDE_VARKALA"> &
  Pick<typeof WhyLocation, "WHY_RISHIKESH_TRANSLATIONS" | "WHY_VARKALA_TRANSLATIONS"> &
  Pick<typeof AlsoAvailable, "ALSO_AVAILABLE_RISHIKESH" | "ALSO_AVAILABLE_VARKALA"> &
  Pick<
    typeof CourseCard,
    "LOCALIZED_HELPFUL_GUIDES" | "LOCALIZED_POST_SUPPORT" | "LOCALIZED_ACCOMMODATION_NOTICE"
  > &
  Pick<typeof YogaAlliance, "YOGA_ALLIANCE_UI">;

/** Key under which the page passes the tables through NextIntlClientProvider. */
export const LOCALE_RECORDS_KEY = "__localeRecords";
