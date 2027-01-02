/**
 * FAQ of the English 300-hour Bali page. One list feeds both the visible
 * accordion and the FAQPage JSON-LD, so the two cannot drift apart.
 *
 * `link` turns the first occurrence of `link.text` inside the answer into a link.
 */
export type CourseFaq = {
  question: string;
  answer: string;
  link?: { text: string; href: string };
};

export const FAQ_300_BALI_HEADING = "Frequently Asked Questions";

export const FAQ_300_BALI: CourseFaq[] = [
  {
    question: "Who can join the 300 hour yoga teacher training in Bali?",
    answer:
      "The course is for yoga teachers and practitioners who have completed a 200-hour yoga teacher training. It suits intermediate to advanced students who want to deepen their practice and teaching.",
  },
  {
    question: "How long is the 300 hour training?",
    answer: "The course runs for 28 days (27 nights), from the 1st to the 28th of each month, May to December 2027.",
  },
  {
    question: "How much does the 300 hour yoga teacher training in Bali cost?",
    answer:
      "Residential packages start from $2,499 for triple sharing, $2,699 for double sharing and $3,499 for a private room. The fee includes accommodation, three Sattvic meals a day, course materials and excursions.",
  },
  {
    question: "What is the difference between a 200 hour and a 300 hour yoga teacher training?",
    answer:
      "A 200-hour training is the foundation for teaching. The 300-hour training is advanced: deeper asana, pranayama, philosophy, therapeutic alignment and teaching methodology. Completing both gives you 500 hours of training. Read our full guide to 200 vs 300 hour yoga teacher training.",
    link: { text: "200 vs 300 hour yoga teacher training", href: "/blogs/200-vs-300-hour-yoga-teacher-training" },
  },
  {
    question: "Where does the training take place?",
    answer: "At the YogaGarhi ashram in Gianyar, near Ubud, Bali, surrounded by rice fields.",
  },
  {
    question: "How many students are in each batch?",
    answer: "Each batch is a small group of 8–10 students, so every student gets personal guidance and feedback.",
  },
  {
    question: "What will I receive after completing the course?",
    answer:
      "You receive a 300-hour certificate from YogaGarhi, a Yoga Alliance Registered Yoga School (RYS 300). Together with your 200-hour training from a registered school and 100 hours of teaching after your training, you can apply for RYT 500 with Yoga Alliance. Registration is a separate step with Yoga Alliance's own fee.",
  },
  {
    question: "Is the 300 hour yoga teacher training in Bali Yoga Alliance registered?",
    answer:
      "Yes. YogaGarhi is registered with Yoga Alliance USA at both the 200-hour and 300-hour levels (RYS 200 and RYS 300).",
  },
  {
    question: "What is the refund and cancellation policy?",
    answer:
      "The 20% booking deposit ($500–$700, depending on your room) is non-refundable. If you must cancel due to an emergency, you can move your deposit to a future batch within 12 months. If you cancel 30 or more days before the start date, we refund the full balance you paid; bank fees are deducted. If you cancel less than 30 days before the start date, the balance becomes credit valid for 12 months. Once the course starts, we cannot give refunds or credits. Read the full refund policy for details.",
    link: { text: "refund policy", href: "/refund-policy" },
  },
];
