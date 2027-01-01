// Configuration for 200-Hour Yoga Teacher Training Bali
// NOTE: Sections will ONLY render on the live page if data is present and confirmed.
// Placeholders stay here in comments/config and NEVER appear as raw text to visitors.

export interface TeacherMember {
  name: string;
  role: string;
  speciality: string;
  bio?: string;
  image?: string;
}

export interface HoursBreakdown {
  totalHours: number;
  contactHours?: number;
  selfStudyHours?: number;
  categories?: { title: string; hours: number; description?: string }[];
}

export interface HowToReachInfo {
  nearestAirport?: string;
  airportDistanceKm?: number | string;
  airportPickupDetails?: string;
  checkInTime?: string;
  checkOutTime?: string;
  arrivalDayDetails?: string;
}

export interface YogaAllianceProfile {
  schoolName: string;
  rysDesignation: string;
  publicProfileUrl?: string; // [CONFIRM: Yoga Alliance public directory link]
  description?: string;
}

export interface HelpfulGuide {
  title: string;
  slug: string;
  excerpt: string;
}

// [CONFIRM: Teachers list - add when confirmed: name, role, speciality, bio, image]
// Empty array = section does NOT render on the live page
export const TEACHERS_LIST: TeacherMember[] = [];

// [CONFIRM: Hours breakdown e.g. contact hours + self-study]
// null = section does NOT render on the live page
export const HOURS_BREAKDOWN: HoursBreakdown | null = null;

// [CONFIRM: How to Reach YogaGarhi Bali details: distance from DPS, airport pickup instructions, check-in / check-out times]
// null = section does NOT render on the live page
export const HOW_TO_REACH: HowToReachInfo | null = null;

// Yoga Alliance School info
// If publicProfileUrl is empty string or not set, the public profile button will not render
export const YOGA_ALLIANCE_PROFILE: YogaAllianceProfile = {
  schoolName: "YogaGarhi",
  rysDesignation: "RYS 200",
  // TODO: Yoga Alliance profile URL: [PASTE URL] - Currently empty, guarded so no empty link renders
  publicProfileUrl: "",
};

// Helpful Guides: verified published blogs on the site
export const HELPFUL_GUIDES: HelpfulGuide[] = [
  {
    title: "Benefits of Yoga Teacher Training in Bali",
    slug: "benefits-yttc-bali",
    excerpt: "10 real benefits of training in Bali, from a deeper practice to RYT 200 eligibility, plus the honest downsides and who it suits."
  },
  {
    title: "What to Expect in a 200 Hour YTTC in Bali",
    slug: "what-to-expect-200hr",
    excerpt: "A complete guide to daily schedules, training intensity, anatomy study, teaching practicums, and preparation tips."
  },
  {
    title: "Himalayan Roots of Authentic Yoga",
    slug: "himalayan-roots-yoga",
    excerpt: "Learn why authentic Himalayan lineage matters for your yoga teacher training in Bali, preserving traditional Hatha wisdom."
  }
];

export interface FAQItem {
  question: string;
  answer: string;
}

// TODO: Confirm evening session wording with owner ("Ashtanga / Yin / Restorative" vs "Ashtanga & Iyengar with Yoga Therapy").
export const COURSE_200_FAQS: FAQItem[] = [
  {
    "question": "Is this 200-Hour Yoga Teacher Training suitable for beginners?",
    "answer": "Yes, this course is a great fit for beginners. We build your practice step by step, from basic postures to intermediate flows. Before you fly to Bali, you also get free access to our online preparation course. It helps you build strength and flexibility. New to teaching? Start with our step-by-step guide on how to become a yoga instructor."
  },
  {
    "question": "What styles of yoga are taught in this 200-Hour TTC?",
    "answer": "You learn four styles of traditional Himalayan yoga. They are Classical Hatha, energetic Vinyasa Flow, the Ashtanga Primary Series, and Iyengar alignment with props."
  },
  {
    "question": "Is yin yoga part of the 200-hour course?",
    "answer": "Yes, as an additional class and a bonus workshop. The main training covers Hatha, Vinyasa, Ashtanga and Iyengar-based alignment, together with anatomy, philosophy, pranayama and teaching practice."
  },
  {
    "question": "What is the daily schedule during the training?",
    "answer": "A typical training day runs from 6:00 AM to 9:00 PM:\n• 6:00 AM – Wake Up & Morning Cleansing\n• 6:30 AM – Pranayama & Meditation\n• 7:30 AM – Hatha & Vinyasa\n• 9:00 AM – Breakfast\n• 10:00 AM – Yoga Philosophy\n• 12:00 PM – Lunch & Rest\n• 3:00 PM – Applied Anatomy & Bio Mechanics\n• 4:30 PM – Alignment, Adjustments & Teaching Methodology\n• 6:00 PM – Ashtanga & Iyengar with Yoga Therapy\n• 7:30 PM – Dinner\n• 9:00 PM – Self-Study / Lights Off"
  },
  {
    "question": "What is the batch size at YogaGarhi Bali?",
    "answer": "Each batch has only 8 to 10 students. Small groups mean you get personal care, hands-on posture adjustments and direct feedback from your lead teachers."
  },
  {
    "question": "What certification will I receive, and is it globally recognized?",
    "answer": "Yes, you receive a certificate that is recognized worldwide. When you complete all contact hours and pass the practical assessments, you get a 200-Hour Certificate of Completion from YogaGarhi. YogaGarhi is a Yoga Alliance Registered Yoga School (RYS 200). As a graduate, you can register with Yoga Alliance as RYT 200 and teach yoga professionally around the world."
  },
  {
    "question": "What room accommodation options and prices are available?",
    "answer": "There are four packages, from $999 USD for tuition only to $2,499 USD for a private room (early-bird prices).\n• Tuition Only: $999 USD early-bird (regular $1,299 USD). You arrange your own room and meals off-campus.\n• Triple Sharing: $1,750 USD early-bird (regular $2,050 USD)\n• Double Sharing: $1,899 USD early-bird (regular $2,199 USD)\n• Private Room: $2,499 USD early-bird (regular $2,799 USD)\nAll residential room packages include 23 nights of accommodation and 3 meals a day."
  },
  {
    "question": "What is included in the course fee?",
    "answer": "Residential packages include the full training, your room, 3 meals a day and many extras:\n• 23 nights accommodation (with attached bathroom, hot water, AC or fan, Wi-Fi, and daily cleaning)\n• 3 healthy vegetarian meals daily, plus herbal teas and drinking water\n• Official study manuals and notebooks\n• Yoga mats and props for practice\n• Airport pickup from DPS\n• Cultural excursions (rice field trek, Balinese dance show, and sacred water temple visits)\n• A Balinese massage\n• Pre-TTC online preparation\n• Special workshops in Arm Balance and Ayurveda\n• YogaGarhi 35+ creative sequencing book\n• Certificate of Completion from YogaGarhi (RYS 200), eligible to register with Yoga Alliance as RYT 200\n• Lifetime course repetition privileges\nThe Tuition-Only package ($999 USD) does not include accommodation or meals."
  },
  {
    "question": "What is the refund and cancellation policy?",
    "answer": "Your deposit is non-refundable, but the rest of your fee can be refunded or kept as credit, depending on when you cancel.\n• Deposit: 20% of your package ($200–$500). It is non-refundable. In an emergency, you can move it to a future batch within 12 months.\n• Balance: due 30 days before the course starts.\n• Cancel 30 or more days before the start: we refund the full balance you paid, minus bank fees.\n• Cancel later: the balance becomes credit for any course within 12 months.\n• After the course begins: there are no refunds.\n• If YogaGarhi cancels a batch: you choose a full refund of everything you paid, or a move to another batch at no extra cost."
  },
  {
    "question": "What kind of food is served during the training?",
    "answer": "We serve three fresh vegetarian and vegan meals every day. Our kitchen uses local organic produce and follows Ayurvedic principles. Every meal is wholesome, balanced and easy to digest, so your energy stays high."
  },
  {
    "question": "How do I get to the ashram from Bali airport?",
    "answer": "Fly into Ngurah Rai International Airport (DPS) in Denpasar, then drive about 1.5 to 2 hours to Gianyar. Airport pickup from DPS is included in residential packages. Tuition-only students can arrange a transfer or book an airport taxi directly."
  },
  {
    "question": "What is the best month for yoga teacher training in Bali?",
    "answer": "April to October is best if you want dry weather. These months have mild humidity, which is ideal for outdoor practice and coastal excursions. November to March brings warmer afternoons and short tropical showers. It also has quieter beaches and lush greenery."
  },
  {
    "question": "Do I need a visa for Bali?",
    "answer": "Most nationalities can get a 30-day visa on arrival, which covers our 24-day course. You can get it as an Indonesian e-VOA (Electronic Visa on Arrival) or as a visa on arrival. Always check your passport's current entry rules with official Indonesian immigration before you travel."
  }
];
