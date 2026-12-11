/**
 * English-only copy for /100-hour-yoga-teacher-training-in-rishikesh.
 *
 * Same facts as the shared Rishikesh texts, rewritten in shorter sentences for
 * this page. The shared English texts (used by the 200/300-hour pages) and all
 * other locales are unchanged.
 */
import type { FAQItem } from "@/constants/rishikeshCourseData";
import { WHY_RISHIKESH_TRANSLATIONS, type WhyLocationData } from "@/constants/whyLocationTranslations";
import { YOGAGARHI_DIFFERENCE_RISHIKESH, type DifferenceSectionData } from "@/constants/courseSectionsTranslations";
import { STUDY_GUIDE_RISHIKESH, type StudyGuideData } from "@/constants/courseStudyGuidesTranslations";

export const RISHIKESH_100_CERTIFICATE = "YogaGarhi 100-Hour Certificate of Completion";

export const WHY_RISHIKESH_100_EN: WhyLocationData = {
  ...WHY_RISHIKESH_TRANSLATIONS.en,
  subtitle:
    "Train in the Yoga Capital of the World, where the Himalayan foothills meet the holy Ganga.",
  paragraphs: [
    "Rishikesh sits where the Himalayan mountains open onto the plains of north India. It is known around the world as the Yoga Capital of the World. For thousands of years, sages and yoga masters have practised along these riverbanks. When you train here, you join a living yoga tradition.",
    "The holy Ganga flows fast and clear from the mountains. The fresh air and the sound of the river calm the mind. Many students find it easier to concentrate (dharana) and meditate (dhyana) here.",
    "Daily life in Rishikesh is built around spiritual practice. At sunset, you hear Sanskrit chanting and temple bells. The Ganga Aarti fire ceremonies at Parmarth Niketan and Triveni Ghat light up the river. This setting links your asana practice to yoga philosophy.",
    "Our ashram is in Tapovan, a quiet area whose name means \"the forest of penance\". Wandering yogis once lived here. Tapovan sits above the busy market streets, surrounded by green hills. The river and Lakshman Jhula are a short, pleasant walk away.",
    "You will meditate in the ancient cave of Sage Vashistha on the white-sand banks of the river. You will also watch the sunrise over the snow peaks from Kunjapuri Temple, at 1,676 metres. These experiences ground your teaching in real practice.",
  ],
};

const difference = YOGAGARHI_DIFFERENCE_RISHIKESH.en;
const differenceText = [
  "Many schools in Rishikesh teach 25 to 35 students in one hall. At YogaGarhi, every batch has 8 to 10 students. Your teachers see your breath, alignment and effort in each pose. You get daily one-to-one feedback and adjustments that suit your body. You are never just a face in the back row.",
  "We do not believe in one sequence for everyone. Our teachers use classical Ayurveda to understand your Prakriti: your natural balance of Vata, Pitta and Kapha. You learn how to adapt asanas, breathing and meditation to your own nature. You also learn to build safe sequences for students of different ages, bodies and health needs.",
  "You learn directly from Himalayan teachers, led by Sachin Ji and our senior faculty. Our teachers hold E-RYT 500 designations and university degrees in Yogic Science. Many have trained for decades in the gurukul tradition. They teach traditional yoga together with modern anatomy and safe sequencing.",
  "Your training starts as soon as your booking is confirmed. You get lifetime access to our Pre-YTTC online video course. Short lessons cover Sanskrit pronunciation, basic alignment, breathwork and joint warm-ups. You arrive at our Tapovan ashram prepared and confident from day one.",
  "Our support does not end on graduation day. As a YogaGarhi graduate, you can come back and re-attend your completed course for free. This applies at our Rishikesh or Bali campus, at any time in the future. Come back to refresh your sequencing, your philosophy or simply your energy.",
];
export const DIFFERENCE_RISHIKESH_100_EN: DifferenceSectionData = {
  ...difference,
  subtitle: "What makes our teaching, small groups, Ayurvedic approach and Himalayan lineage different.",
  pillars: difference.pillars.map((p, i) => ({ ...p, description: differenceText[i] ?? p.description })),
};

const guide = STUDY_GUIDE_RISHIKESH.en;
const moduleText = [
  "Our asana classes combine classical Hatha Yoga with Ashtanga Vinyasa flow. You study more than 75 basic and intermediate poses step by step. Topics include Surya Namaskar A and B, standing poses, hip openers, arm balances and inversions. We teach you to respect each body, use props well and guide students into steady, easy poses (Sthira Sukham Asanam).",
  "Breath links the body and the mind. You practise Nadi Shodhana, Kapalabhati, Bhastrika, Ujjayi and the cooling Sheetali and Sheetkari. You also learn about the energy body: the nadis (Ida, Pingala, Sushumna), the 7 chakras and the five vayus. Cleansing kriyas such as Jala Neti, Sutra Neti and Nauli clear the airways and sharpen the mind.",
  "Senior anatomy teachers explain how the body moves in yoga. You study muscles, bones, joints, fascia and the spine. You learn the difference between bone compression and muscle tension, and why some poses need changes for different hips. We focus on preventing injury, on contraindications for high blood pressure and pregnancy, and on how yoga calms the nervous system.",
  "Yoga goes far beyond the mat. You study Patanjali's Yoga Sutras and the Eight Limbs of yoga: Yama, Niyama, Asana, Pranayama, Pratyahara, Dharana, Dhyana and Samadhi. You explore non-violence (Ahimsa), truthfulness (Satya) and self-study (Svadhyaya) in modern life. You also study the Bhagavad Gita's paths of Karma, Bhakti and Jnana Yoga.",
  "Here you move from your own practice to teaching others. You learn to plan a class: warm-up, build-up to a peak pose, counter-poses and Savasana. You practise clear verbal cues, body language and gentle hands-on adjustments. From the first week, you teach short sessions to your group and get feedback.",
];
export const STUDY_GUIDE_RISHIKESH_100_EN: StudyGuideData = {
  ...guide,
  subtitle: "Our curriculum combines traditional Himalayan practice with anatomy, philosophy and teaching methodology.",
  dailyDesc:
    "Yoga is learned by living it. Each day builds inner calm, stamina and awareness. Away from everyday life, the steady rhythm of our Tapovan ashram turns theory into practice.",
  modules: guide.modules.map((m, i) => ({ ...m, description: moduleText[i] ?? m.description })),
};

/**
 * FAQ for the English 100-hour Rishikesh page (visible list and FAQPage JSON-LD).
 * The shared RISHIKESH_FAQS_100_HOUR list stays as is: other locales translate it by its English text.
 */
export const RISHIKESH_FAQS_100_HOUR_EN: FAQItem[] = [
  {
    question: "Who is the 100 hour yoga teacher training in Rishikesh for?",
    answer: "It is for beginners and regular practitioners who want a strong, structured start in yoga. It also suits wellness seekers and busy professionals who want to live and study in an ashram for 12 days. If you later want to teach, the 100 hours can count toward our 200-hour training.",
  },
  {
    question: "What is the cost of the 100-Hour Yoga Teacher Training in Rishikesh?",
    answer: "The 100-hour course in Rishikesh costs €900. The fee includes your ashram room in Tapovan, three Sattvic meals a day, study materials, Ganga Aarti excursions and airport pickup support. You reserve your seat with a 20% deposit (€180).",
  },
  {
    question: "Is the 100-Hour course suitable for beginners?",
    answer: "Yes, the 100-hour course is made for beginners. It also suits busy professionals and regular practitioners who want ashram life and a deeper personal practice without joining the full 22-day 200-hour course. You do not need any certificate or special flexibility.",
  },
  {
    question: "What is the difference between the 100 hour and 200 hour course in Rishikesh?",
    answer: "The 100-hour course is the first half of our 200-hour course. It runs for 12 days and costs €900. The 200-hour course runs for 22 days, starts from €1,550 (shared room) and covers the full syllabus: teaching methodology, anatomy, alignment and adjustments. After the 200 hours, you can register with Yoga Alliance as an RYT 200.",
  },
  {
    question: "Can I convert my 100-Hour training into a 200-Hour RYT later?",
    answer: "Yes, your 100 hours can count toward our 200-hour training. The 100-hour course covers the first half (Part 1) of our 200-hour syllabus. You can complete the second 100 hours within 12 to 24 months at our Rishikesh or Bali school, without repeating modules. After the full 200 hours, you can register with Yoga Alliance as an RYT 200.",
  },
  {
    question: "What certification do I receive upon finishing the 100-Hour course?",
    answer: `You receive the ${RISHIKESH_100_CERTIFICATE}. It is issued by YogaGarhi, a Yoga Alliance Registered Yoga School (RYS 200). A 100-hour certificate on its own does not make you a Registered Yoga Teacher (RYT). Its hours can count toward your 200-hour training at YogaGarhi.`,
  },
  {
    question: "How long is the 100-Hour training?",
    answer: "The course runs for 12 days and 11 nights. Every batch starts on the 1st of the month. You study Hatha and Ashtanga yoga, pranayama, meditation, philosophy and basic anatomy.",
  },
  {
    question: "Is Rishikesh safe for solo travelers?",
    answer: "Yes, Rishikesh is one of the safest pilgrimage towns in north India. Our ashram is in Tapovan, a quiet and peaceful area. We offer 24/7 security and student care, so solo travellers from around the world feel safe.",
  },
  {
    question: "How do I reach the ashram from Delhi?",
    answer: "The fastest way is a 45-minute flight from Delhi (DEL) to Dehradun Jolly Grant Airport (DED), 35 km from our ashram. You can also take the Shatabdi or Vande Bharat express train to Haridwar (about 4.5 hours). We can arrange a private taxi from Delhi Airport to the ashram gate.",
  },
  {
    question: "Can I pay in installments?",
    answer: "Yes, you can pay in two parts. You reserve your seat with a 20% deposit (€180). You pay the balance at least 30 days before your course starts.",
  },
  {
    question: "What is the refund policy?",
    answer: "Your 20% deposit (€180) is non-refundable. If you must cancel because of an emergency, you can move it to a future batch within 12 months. The rest of the fee is due 30 days before the course starts. If you cancel 30 or more days before the start, we refund the full balance you paid; bank fees are deducted. If you cancel later, the balance becomes credit for any course within 12 months. There are no refunds after the course begins. If YogaGarhi cancels a batch, you can choose a full refund of everything you paid or move to another batch at no extra cost.",
  },
  {
    question: "What is the best time of year to visit Rishikesh?",
    answer: "October to March has the most pleasant weather, about 15–25°C with clear skies and fresh mornings. April to June is warmer and lively on the river. July to September brings the green monsoon season, good for quiet study.",
  },
  {
    question: "What should I pack for the 100-hour course in Rishikesh?",
    answer: "Pack comfortable, breathable yoga clothes made from natural fabrics. Bring a light shawl or sweater for early morning and evening meditation, slip-on shoes or sandals, a refillable water bottle and your toiletries. Bring modest clothes that cover your shoulders and knees for temple visits and walks along the Ganga.",
  },
  {
    question: "What meals are provided during the course?",
    answer: "You get three fresh vegetarian Sattvic meals every day. The food is organic and follows Ayurvedic guidelines. It nourishes your body, calms the mind and supports your daily practice.",
  },
  {
    question: "What is the batch size for the 100-Hour course?",
    answer: "Each batch has 8–10 students. This small group means personal attention, hands-on adjustments and real time with our Himalayan teachers.",
  },
  {
    question: "Do you provide airport pickup?",
    answer: "Yes, our team can arrange airport pickup. We pick you up from Dehradun Jolly Grant Airport (DED) or New Delhi International Airport (DEL) and bring you to our ashram in Tapovan.",
  },
];
