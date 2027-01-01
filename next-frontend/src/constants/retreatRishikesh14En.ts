// English text for /retreat/rishikesh/14-days only. Every other retreat page, and the
// translations of this one, keep using retreats.ts and the message files.
// Prices, nights and therapy counts are read from retreats.ts, never typed here.
import { RetreatPackage, RETREATS_DATA, DEFAULT_RESCHEDULE_POLICY } from "@/constants/retreats";

export interface RetreatFaq {
  question: string;
  answer: string;
  /** Turns this exact part of the answer into a link. */
  link?: { text: string; href: string };
}

export const RISHIKESH_RETREAT_START_DATES = "First retreats: March 2027. Message us for start dates.";

export const isRishikesh14En = (retreat: RetreatPackage, locale?: string) =>
  (!locale || locale === "en") && retreat.locationKey === "rishikesh" && retreat.slug === "14-days";

/** The same retreat with this page's English text; any other page gets its retreat back unchanged. */
export function withRishikesh14En(retreat: RetreatPackage, locale?: string): RetreatPackage {
  if (!isRishikesh14En(retreat, locale)) return retreat;
  const { priceShared, pricePrivate } = retreat;
  const [vashisthaGuha, practiceAtHome] = retreat.faqs;
  const faqs: RetreatFaq[] = [
    {
      question: "How much does a 14 day yoga retreat in Rishikesh cost?",
      answer: `A shared room is ${priceShared} and a private room is ${pricePrivate} per person. This covers 13 nights, meals, classes, four Ayurvedic therapies, guided visits and Dehradun airport transfers.`,
    },
    {
      question: "When can I start?",
      answer: `${RISHIKESH_RETREAT_START_DATES} For weather and crowds in each month, read our guide to the best time to visit Rishikesh.`,
      link: { text: "best time to visit Rishikesh", href: "/blogs/best-time-to-visit-rishikesh" },
    },
    {
      question: "Can beginners join?",
      answer: "Yes. The retreat is open to all levels. Tell us about any injury or health condition before you book.",
    },
    {
      question: "Is this a yoga teacher training?",
      answer: "No. This retreat is for your own practice. If you want to start teacher training, see our 100-hour course in Rishikesh.",
      link: { text: "100-hour course in Rishikesh", href: "/100-hour-yoga-teacher-training-in-rishikesh" },
    },
    {
      question: "What is not included?",
      answer: "International flights, Indian visa fees, personal expenses and shopping.",
    },
    {
      question: "What food do you serve?",
      answer: "Three vegetarian meals a day, with vegan options. Tell us about allergies before you arrive.",
    },
    {
      question: "How do I reach the retreat?",
      answer: "Fly to Dehradun Airport (DED). Two-way airport transfers are included in the fee.",
    },
    {
      question: "What is the deposit and cancellation policy?",
      answer: DEFAULT_RESCHEDULE_POLICY,
    },
    practiceAtHome,
    vashisthaGuha,
  ];
  return {
    ...retreat,
    title: "14 Days Yoga Retreat in Rishikesh",
    tagline: "A two-week Himalayan yoga and meditation stay in Tapovan",
    seoTitle: "14 Days Yoga Retreat in Rishikesh 2027 | YogaGarhi",
    seoDescription: `14 days yoga retreat in Rishikesh: 13 nights in Tapovan, daily yoga and meditation, 4 Ayurvedic therapies, all meals. Shared from ${priceShared}, private ${pricePrivate}.`,
    heroImageAlt: "Group practising a standing yoga pose on a beach",
    overview: [
      `Our 14 days yoga retreat in Rishikesh is a two-week stay in Tapovan with daily yoga, pranayama and meditation. It includes 13 nights, three vegetarian meals a day, four Ayurvedic body therapies and airport transfers from Dehradun. A shared room costs ${priceShared} and a private room costs ${pricePrivate}.`,
      "You do not need to be advanced. The retreat is open to beginners and experienced students. Two weeks gives you time to settle into a daily routine, rest properly and learn a practice you can continue at home.",
    ],
    meals: {
      ...retreat.meals,
      description: "Seasonal, freshly cooked organic meals, made by trained ashram chefs in the traditional way.",
      types: retreat.meals.types.map((type) => type.replace("Therapeutic digestive herbal teas", "Herbal teas")),
    },
    highlights: retreat.highlights.map((item) =>
      item.startsWith("4x Ayurvedic therapies") ? "Four full-body Ayurvedic therapies" : item
    ),
    schedule: retreat.schedule.map((item) => ({
      ...item,
      description: item.description.replace("therapeutic massages", "massages"),
    })),
    faqs,
  };
}

const therapyCount = (retreat: RetreatPackage) =>
  /^(\d+)x\b/.exec(retreat.included.find((item) => /^\d+x .*Ayurvedic/.test(item)) || "")?.[1] || "";

const compareColumn = (key: "3-days" | "7-days" | "14-days", transfer: string, bestFor: string) => {
  const retreat = RETREATS_DATA[`rishikesh-${key}`];
  return {
    key,
    length: `${retreat.durationDays} days`,
    href: key === "14-days" ? null : `/retreat/rishikesh/${key}`,
    values: [
      String(retreat.durationNights),
      retreat.priceShared,
      retreat.pricePrivate,
      therapyCount(retreat),
      transfer,
      bestFor,
    ],
  };
};

export const RISHIKESH_14_EN = {
  datesBadge: "First retreats: March 2027",
  startDates: RISHIKESH_RETREAT_START_DATES,
  overviewHeading: "What to expect in two weeks",
  audience: {
    heading: "Who is this retreat for?",
    items: [
      "Beginners who want time to learn slowly.",
      "Regular students who want a deeper daily practice.",
      "People who want a quiet break.",
      "People thinking about teacher training who want to try ashram life first.",
    ],
  },
  rhythm: {
    heading: "How the two weeks work",
    parts: [
      {
        title: "Your daily rhythm",
        text: "The day starts at 5:45 AM with herbal tea. Cleansing practices, pranayama and chanting come first, then a yoga class at 7:45 AM. After breakfast there is a philosophy class. The afternoon is for rest, a therapy or a guided visit. A gentle yin and yoga nidra class follows at 5:30 PM, and the evening is for Ganga Aarti or satsang.",
      },
      {
        title: "Four Ayurvedic therapies",
        text: "You receive four full-body Ayurvedic therapies during your stay. They are traditional and relaxing.",
      },
      {
        title: "Guided visits",
        text: "We take you to Vashistha Cave, the Beatles Ashram and Kunjapuri.",
      },
    ],
  },
  compare: {
    heading: "3, 7 or 14 days: which retreat should you choose?",
    intro: "Our 14 days yoga retreat in Rishikesh is the longest of three stays. All three are in Tapovan, with daily yoga and vegetarian meals.",
    rows: ["Nights", "Shared room", "Private room", "Ayurvedic therapies", "Dehradun airport transfer", "Best for"],
    columns: [
      compareColumn("3-days", "On request", "A short break or a first try"),
      compareColumn("7-days", "Included", "A full week of practice and rest"),
      compareColumn("14-days", "Included", "A slow pace and a steady daily practice"),
    ],
  },
  // Same order as the Rishikesh offer cards in retreatUiTranslations.ts
  offerCards: {
    1: {
      title: "Traditional Ayurvedic Therapy",
      desc: "Relaxing, traditional Ayurvedic body therapies and herbal warm oil treatments.",
    },
    3: {
      title: "Himalayan Pranayama",
      desc: "Traditional yogic breathing techniques (Kapalabhati, Nadi Shodhana, Bhastrika), practised every day.",
    },
  } as Record<number, { title: string; desc: string }>,
  // Same time as the dinner entry of the daily schedule
  dinnerTime: RETREATS_DATA["rishikesh-14-days"].schedule.find((item) => item.activity.startsWith("Dinner"))?.time,
  schedule: { heading: "Daily Schedule", sub: "This is a typical day at the retreat." },
  privateRoom: { label: "Single Occupancy", desc: "Complete privacy with king bed." },
  stay: {
    text: "You stay for 13 nights in Tapovan, Rishikesh.",
    rooms: [
      { title: "Shared room", text: "Separate beds, shared with another retreat participant." },
      { title: "Private room", text: "A room to yourself with a king bed." },
    ],
    // As published on /contact-us
    address: "Tapovan, Badrinath Road, Rishikesh, Uttarakhand 249192, India",
  },
};
