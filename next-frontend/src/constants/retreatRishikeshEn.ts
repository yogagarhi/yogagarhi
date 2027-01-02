// English text for the three Rishikesh retreat pages (3, 7 and 14 days). Every other
// retreat page, and all translations, keep using retreats.ts and the message files.
// Prices, nights, therapy counts and meal times are read from retreats.ts.
import { RetreatPackage, RETREATS_DATA, DEFAULT_RESCHEDULE_POLICY } from "@/constants/retreats";

export interface RetreatFaq {
  question: string;
  answer: string;
  /** Turns this exact part of the answer into a link. */
  link?: { text: string; href: string };
}

export const RISHIKESH_RETREAT_START_DATES = "First retreats: March 2027. Message us for start dates.";

const mealTime = (retreat: RetreatPackage, meal: string) =>
  retreat.schedule.find((item) => item.activity.includes(meal))?.time || "";
/** "08:30 AM" -> "8:30 AM" for use inside a sentence. */
const spoken = (time: string) => time.replace(/^0/, "");

const depositFaq: RetreatFaq = {
  question: "What is the deposit and cancellation policy?",
  answer: DEFAULT_RESCHEDULE_POLICY,
};

function threeDays(retreat: RetreatPackage): RetreatPackage {
  const { priceShared, pricePrivate } = retreat;
  const faqs: RetreatFaq[] = [
    {
      question: "How much does a 3 day yoga retreat in Rishikesh cost?",
      answer: `You pay ${priceShared} for a shared room or ${pricePrivate} for a private room, per person. The price includes 2 nights, three meals a day, all classes, one 60-minute Ayurvedic massage and the guided Ganga Aarti visit.`,
    },
    {
      question: "Which dates can I book?",
      answer: `${RISHIKESH_RETREAT_START_DATES} To compare the months, see the best time to visit Rishikesh.`,
      link: { text: "best time to visit Rishikesh", href: "/blogs/best-time-to-visit-rishikesh" },
    },
    {
      question: "Is 3 days enough for a first yoga retreat?",
      answer: "Yes, if you want to see what retreat life is like. Beginners can follow every class. If you want time to build a routine, look at our 7-day retreat.",
      link: { text: "7-day retreat", href: "/retreat/rishikesh/7-days" },
    },
    {
      question: "What does a normal day look like?",
      answer: "Meditation and pranayama start at 6:00 AM, and the yoga class follows at 6:45 AM. Late morning is for yoga philosophy. After lunch there is time to rest, and early evening is for the Ganga Aarti visit.",
    },
    {
      question: "Is the airport transfer included?",
      answer: "No. Transfers from Dehradun Airport (DED) or Delhi Airport cost extra. We can arrange one for you on request.",
    },
    {
      question: "What else do I pay for myself?",
      answer: "Your travel to and from Rishikesh, personal shopping and laundry.",
    },
    {
      question: "Where will I sleep?",
      answer: "In Tapovan, Rishikesh. A shared room has separate beds. A private room has a king bed and is only for you.",
    },
    {
      question: "What are the meals and meal times?",
      answer: `The food is vegetarian and vegan. Breakfast is at ${spoken(mealTime(retreat, "Breakfast"))}, lunch at ${spoken(mealTime(retreat, "Lunch"))} and dinner at ${spoken(mealTime(retreat, "Dinner"))}. Please tell us about allergies before you travel.`,
    },
    depositFaq,
  ];
  return {
    ...retreat,
    title: "3 Days Yoga Retreat in Rishikesh",
    tagline: "A short yoga and meditation break in Tapovan, near the Ganga",
    seoTitle: "3 Days Yoga Retreat in Rishikesh 2027 | YogaGarhi",
    seoDescription: `3 days yoga retreat in Rishikesh: 2 nights in Tapovan, daily yoga, a guided Ganga Aarti visit, one Ayurvedic massage and all meals. ${priceShared} shared, ${pricePrivate} private.`,
    heroImageAlt: "Silhouette of a woman in a low lunge yoga pose by the water at sunset",
    overview: [
      `Our 3 days yoga retreat in Rishikesh is a short stay in Tapovan. You get 2 nights, three vegetarian meals a day, daily yoga and meditation, one 60-minute Ayurvedic massage and a guided visit to the Ganga Aarti. The price is ${priceShared} in a shared room and ${pricePrivate} in a private room.`,
      "Choose this retreat if you have little time. You can try yoga, breathing practice and simple yoga philosophy without booking a full week. You do not need any experience to join.",
    ],
    highlights: retreat.highlights.map((item) => item.replace("Ayurvedic Abhyanga warm oil massage", "Ayurvedic warm oil massage")),
    included: retreat.included.map((item) => item.replace("Ayurvedic Abhyanga massage", "Ayurvedic massage")),
    schedule: retreat.schedule.map((item) => ({
      ...item,
      activity: item.activity.replace("Ayurvedic Abhyanga Therapy", "Ayurvedic Massage"),
    })),
    meals: {
      ...retreat.meals,
      description: "Simple vegetarian and vegan food, prepared in the traditional Ayurvedic way.",
      types: retreat.meals.types.map((type) => type.replace("Digestive herbal teas", "Herbal teas")),
    },
    faqs,
  };
}

function sevenDays(retreat: RetreatPackage): RetreatPackage {
  const { priceShared, pricePrivate } = retreat;
  const faqs: RetreatFaq[] = [
    {
      question: "How much does a 7 day yoga retreat in Rishikesh cost?",
      answer: `The fee is ${priceShared} per person in a shared room and ${pricePrivate} per person in a private room. It includes 6 nights, all meals and classes, two Ayurvedic therapies, the Kunjapuri sunrise trip and the airport transfer from Dehradun.`,
    },
    {
      question: "When does the 7-day retreat start?",
      answer: `${RISHIKESH_RETREAT_START_DATES} Our guide to the best time to visit Rishikesh explains the weather in each month.`,
      link: { text: "best time to visit Rishikesh", href: "/blogs/best-time-to-visit-rishikesh" },
    },
    {
      question: "Can I come if I am new to yoga?",
      answer: "Yes. Beginners are welcome, and our teachers explain yoga philosophy in simple, everyday language. If you have an injury or a health condition, tell us before you book.",
    },
    {
      question: "Should I choose 7 days or 14 days?",
      answer: "Choose 7 days if you have one week of holiday. If you want a slower pace, four therapies and more guided visits, choose the 14-day retreat.",
      link: { text: "14-day retreat", href: "/retreat/rishikesh/14-days" },
    },
    {
      question: "Which trips are part of the week?",
      answer: "A sunrise trip to Kunjapuri Temple is included. In the evening there is the Ganga Aarti ceremony or kirtan.",
    },
    {
      question: "How do I get there from the airport?",
      answer: "Fly to Dehradun Airport (DED). The transfer from the airport to the retreat is included in the fee.",
    },
    {
      question: "Do I need to bring a yoga mat?",
      answer: "No. You get a yoga kit with a mat, a meditation cushion and a neti pot.",
    },
    {
      question: "What is the food like?",
      answer: `All meals are vegetarian, with vegan and dairy-free options. We serve breakfast at ${spoken(mealTime(retreat, "Breakfast"))}, lunch at ${spoken(mealTime(retreat, "Lunch"))} and dinner at ${spoken(mealTime(retreat, "Dinner"))}. Let us know about allergies before you arrive.`,
    },
    {
      question: "Which costs are not in the fee?",
      answer: "Flights to India or Dehradun, Indian visa fees, personal expenses and tips.",
    },
    depositFaq,
  ];
  return {
    ...retreat,
    title: "7 Days Yoga Retreat in Rishikesh",
    tagline: "One week of yoga, meditation and quiet time in Tapovan",
    seoTitle: "7 Days Yoga Retreat in Rishikesh 2027 | YogaGarhi",
    seoDescription: `7 days yoga retreat in Rishikesh: 6 nights in Tapovan, daily yoga, 2 Ayurvedic therapies, a Kunjapuri sunrise trip and all meals. ${priceShared} shared, ${pricePrivate} private.`,
    heroImageAlt: "Person meditating on a wooden deck in front of palm trees at sunrise",
    overview: [
      `Our 7 days yoga retreat in Rishikesh gives you one full week in Tapovan, with 6 nights, daily yoga and meditation, and three vegetarian meals a day. Two Ayurvedic therapies, a sunrise trip to Kunjapuri Temple and the airport transfer from Dehradun are part of the price. You pay ${priceShared} for a shared room or ${pricePrivate} for a private room.`,
      "One week is long enough to find a rhythm and short enough for a normal holiday. Mornings are for breathing practice and yoga. Afternoons are slower, with time for a therapy, rest and meditation by the river.",
    ],
    highlights: retreat.highlights.map((item) =>
      item.replace("2x Authentic Ayurvedic treatments (Abhyanga & Shirodhara)", "Two Ayurvedic therapies")
    ),
    included: retreat.included.map((item) =>
      item.replace("2x Ayurvedic spa therapies (Abhyanga massage & Shirodhara)", "2x Ayurvedic therapies")
    ),
    schedule: retreat.schedule.map((item) => ({
      ...item,
      description: item.description.replace(
        "Shirodhara oil stream therapy for calming the mind.",
        "Time for one of your Ayurvedic therapies, or free time to rest."
      ),
    })),
    meals: {
      ...retreat.meals,
      types: retreat.meals.types.map((type) => type.replace("Digestive spices", "Spices")),
    },
    faqs,
  };
}

function fourteenDays(retreat: RetreatPackage): RetreatPackage {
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

const isRishikeshEn = (retreat: RetreatPackage, locale?: string) =>
  (!locale || locale === "en") && retreat.locationKey === "rishikesh";

/** The retreat with its English Rishikesh page text; any other retreat or language comes back unchanged. */
export function withRishikeshEn(retreat: RetreatPackage, locale?: string): RetreatPackage {
  if (!isRishikeshEn(retreat, locale)) return retreat;
  switch (retreat.slug) {
    case "3-days":
      return threeDays(retreat);
    case "7-days":
      return sevenDays(retreat);
    case "14-days":
      return fourteenDays(retreat);
    default:
      return retreat;
  }
}

const therapyCount = (retreat: RetreatPackage) =>
  /^(\d+)x\b/.exec(retreat.included.find((item) => /^\d+x .*Ayurvedic/.test(item)) || "")?.[1] || "";

type Slug = "3-days" | "7-days" | "14-days";

const compareColumn = (key: Slug, current: Slug, transfer: string, bestFor: string) => {
  const retreat = RETREATS_DATA[`rishikesh-${key}`];
  return {
    key,
    length: `${retreat.durationDays} days`,
    href: key === current ? null : `/retreat/rishikesh/${key}`,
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

const PAGE_TEXT: Record<
  Slug,
  {
    overviewHeading: string;
    audience: string[];
    rhythm: { heading: string; parts: { title: string; text: string }[] };
    compareIntro: string;
    /** Meals whose time comes from the daily schedule on the same page. */
    meals: string[];
  }
> = {
  "3-days": {
    overviewHeading: "What you can do in three days",
    audience: [
      "People who only have a weekend or a few free days.",
      "First-time guests who want to try a retreat before booking a longer one.",
      "Travellers in India who want to add a few days of yoga to their trip.",
      "People who want to see the evening Ganga Aarti with a guide.",
    ],
    rhythm: {
      heading: "How the three days work",
      parts: [
        {
          title: "A simple daily plan",
          text: "You begin at 6:00 AM with chanting, pranayama and meditation. The main yoga class is at 6:45 AM, before breakfast. At 10:30 AM there is a short introduction to yoga philosophy. Afternoons are for rest and your massage.",
        },
        {
          title: "One Ayurvedic massage",
          text: "The price includes one 60-minute full-body massage with warm herbal oil.",
        },
        {
          title: "Ganga Aarti with a guide",
          text: "Ganga Aarti is an evening ceremony on the river bank, with lamps, bells and chants. We go with you.",
        },
      ],
    },
    compareIntro:
      "The main difference is time. Three days is a first taste. The longer stays add more therapies and include the airport transfer from Dehradun.",
    meals: ["Breakfast", "Lunch", "Dinner"],
  },
  "7-days": {
    overviewHeading: "What one week gives you",
    audience: [
      "People who can take one week off work.",
      "Beginners who want more than a weekend of yoga.",
      "Students who practise at home and want a teacher every day.",
      "People who want yoga and a sunrise trip to Kunjapuri in one stay.",
    ],
    rhythm: {
      heading: "How the week works",
      parts: [
        {
          title: "Mornings and afternoons",
          text: "An optional cleansing practice opens the day at 6:00 AM. Pranayama and meditation come next, and Hatha yoga starts at 7:30 AM. After breakfast you join a philosophy class. At 5:00 PM there is gentle stretching and meditation by the river.",
        },
        {
          title: "Two Ayurvedic therapies",
          text: "Two traditional Ayurvedic therapies are part of the week. On other afternoons you can rest.",
        },
        {
          title: "Kunjapuri and the evenings",
          text: "One morning you visit Kunjapuri Temple for the sunrise. Evenings are for the Ganga Aarti ceremony or kirtan, which is devotional singing.",
        },
      ],
    },
    compareIntro:
      "Seven days is the middle option. Compared with 3 days, you get a second therapy and the airport transfer from Dehradun. Compared with 14 days, you need less time off.",
    meals: ["Breakfast", "Lunch", "Dinner"],
  },
  "14-days": {
    overviewHeading: "What to expect in two weeks",
    audience: [
      "Beginners who want time to learn slowly.",
      "Regular students who want a deeper daily practice.",
      "People who want a quiet break.",
      "People thinking about teacher training who want to try ashram life first.",
    ],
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
    compareIntro:
      "Our 14 days yoga retreat in Rishikesh is the longest of three stays. All three are in Tapovan, with daily yoga and vegetarian meals.",
    meals: ["Dinner"],
  },
};

/** Page sections that only the English Rishikesh retreat pages show; null on every other page. */
export function rishikeshPageEn(retreat: RetreatPackage, locale?: string) {
  const slug = retreat.slug as Slug;
  const text = PAGE_TEXT[slug];
  if (!isRishikeshEn(retreat, locale) || !text) return null;
  return {
    datesBadge: "First retreats: March 2027",
    startDates: RISHIKESH_RETREAT_START_DATES,
    overviewHeading: text.overviewHeading,
    audience: { heading: "Who is this retreat for?", items: text.audience },
    rhythm: text.rhythm,
    compare: {
      heading: "3, 7 or 14 days: which retreat should you choose?",
      intro: text.compareIntro,
      rows: ["Nights", "Shared room", "Private room", "Ayurvedic therapies", "Dehradun airport transfer", "Best for"],
      columns: [
        compareColumn("3-days", slug, "On request", "A short break or a first try"),
        compareColumn("7-days", slug, "Included", "A full week of practice and rest"),
        compareColumn("14-days", slug, "Included", "A slow pace and a steady daily practice"),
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
    mealTimes: Object.fromEntries(text.meals.map((meal) => [meal, mealTime(retreat, meal)])) as Record<string, string>,
    schedule: { heading: "Daily Schedule", sub: "This is a typical day at the retreat." },
    privateRoom: { label: "Single Occupancy", desc: "Complete privacy with king bed." },
    stay: {
      text: `You stay for ${retreat.durationNights} nights in Tapovan, Rishikesh.`,
      rooms: [
        { title: "Shared room", text: "Separate beds, shared with another retreat participant." },
        { title: "Private room", text: "A room to yourself with a king bed." },
      ],
      // As published on /contact-us
      address: "Tapovan, Badrinath Road, Rishikesh, Uttarakhand 249192, India",
    },
  };
}
