import Link from "next/link";

/**
 * English-only SEO content blocks for the Rishikesh 200hr / 300hr pages.
 * Plain server-renderable markup (no hooks) so every fact is in the initial HTML.
 * Every fact here mirrors data that already exists in the codebase:
 *  - dates: constants/courseDates.ts (BATCHES_200/300_HOUR_RISHIKESH)
 *  - prices: Course200HourRishikesh (EUR) / constants/pricing.ts (300hr USD)
 *  - inclusions, batch size, deposit, travel: constants/rishikeshCourseData.ts,
 *    the inclusions lists and HowToReachRishikeshSection.
 */

type Hours = "200" | "300";

const FACTS: Record<Hours, { label: string; value: React.ReactNode }[]> = {
  "300": [
    { label: "Hours & length", value: "300 hours, 28 days / 27 nights, residential" },
    {
      label: "Yoga Alliance",
      value:
        "YogaGarhi is a Yoga Alliance Registered Yoga School (RYS 200 & RYS 300). Together with your 200-hour training and 100 hours of teaching after your training, you can apply for RYT 500 with Yoga Alliance.",
    },
    { label: "Location", value: "YogaGarhi ashram, Tapovan, Rishikesh, Uttarakhand, India" },
    { label: "Group size", value: "8–10 students per batch" },
    {
      label: "2027 dates",
      value: "A new batch starts on the 1st of every month, March to December 2027 (e.g. 1–28 March, 1–28 April)",
    },
    {
      label: "Price",
      value: "€1,800 shared room · €2,800 private room",
    },
    {
      label: "Included",
      value:
        "Room in Tapovan with attached bathroom, three sattvic vegetarian meals daily, manuals and study material, Ganga Aarti, Kunjapuri sunrise trek and Vashistha Cave excursions, Ayurvedic massage, airport pickup assistance from Dehradun (DED)",
    },
    { label: "Prerequisite", value: "A completed 200 hour yoga teacher training" },
    { label: "Booking", value: "Reserve your seat with a 20% deposit (€360 shared room / €560 private room); the balance is due 30 days before the course starts" },
  ],
  "200": [
    { label: "Hours & length", value: "200 hours, 22 days / 21 nights, residential" },
    {
      label: "Yoga Alliance",
      value: "YogaGarhi is a Yoga Alliance Registered Yoga School (RYS 200). Graduates can register as an RYT 200.",
    },
    { label: "Location", value: "YogaGarhi ashram, Tapovan, Rishikesh, Uttarakhand, India" },
    { label: "Group size", value: "8–10 students per batch" },
    {
      label: "2027 dates",
      value: "A new batch starts on the 1st of every month, March to December 2027 (e.g. 1–22 March, 1–22 April)",
    },
    { label: "Price", value: "€1,550 double / shared room · €2,000 private room" },
    {
      label: "Included",
      value:
        "Room in Tapovan with attached bathroom, three sattvic vegetarian meals daily, manuals and study material, Ganga Aarti, Kunjapuri sunrise trek and Vashistha Cave excursions, Ayurvedic massage, airport pickup assistance from Dehradun (DED)",
    },
    { label: "Styles", value: "Classical Hatha, Ashtanga Vinyasa, Vinyasa Flow and Iyengar-inspired alignment" },
    { label: "Experience needed", value: "None – beginners with a regular interest in yoga are welcome" },
  ],
};

export function RishikeshQuickFacts({ hours }: { hours: Hours }) {
  const facts = FACTS[hours];
  return (
    <section id="quick-facts" className="py-12 md:py-16 bg-background" aria-labelledby="quick-facts-heading">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 id="quick-facts-heading" className="font-heading text-2xl md:text-4xl font-bold text-foreground mb-4 text-center">
            {hours} Hour Yoga Teacher Training in Rishikesh: Quick Facts
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8 text-center">
            {hours === "300"
              ? "Our 300 hour yoga teacher training in Rishikesh is an advanced, residential course for teachers who already hold a 200 hour certificate. Here is everything you need to plan your 2027 batch at a glance."
              : "Our 200 hour yoga teacher training in Rishikesh is a residential Yoga Alliance course that takes you from dedicated student to certified teacher. Here is everything you need to plan your 2027 batch at a glance."}
          </p>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {facts.map((f) => (
              <div key={f.label} className="rounded-xl border border-border bg-card p-4 shadow-sm">
                <dt className="text-xs font-bold uppercase tracking-wider text-primary mb-1">{f.label}</dt>
                <dd className="text-sm md:text-base text-foreground leading-relaxed">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

const linkCls = "text-primary font-semibold underline decoration-primary/40 underline-offset-2 hover:decoration-primary";

export function RishikeshWhoFor({ hours }: { hours: Hours }) {
  if (hours === "300") {
    return (
      <section id="who-is-it-for" className="py-12 md:py-16 bg-secondary/30" aria-labelledby="who-for-heading">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground leading-relaxed text-base md:text-lg">
            <h2 id="who-for-heading" className="font-heading text-2xl md:text-4xl font-bold text-foreground text-center">
              Who is the 300 hour course for?
            </h2>
            <p>
              This 300 hour yoga teacher training course in Rishikesh is for yoga teachers who have already completed a
              200 hour training and want to go deeper: advanced asana and sequencing, hands-on adjustments, pranayama,
              meditation and yoga philosophy, taught in a small group of 8–10 students.
            </p>
            <p>
              <strong className="text-foreground">Prerequisite:</strong> a completed 200 hour yoga teacher training from a
              recognised school. You will be asked for a copy of your certificate when you enrol. Together with your
              200-hour training and 100 hours of teaching after your training, you can apply for RYT 500 with Yoga Alliance – see{" "}
              <Link href="/blogs/200-vs-300-hour-yoga-teacher-training" className={linkCls}>
                how the 200 and 300 hour levels compare
              </Link>
              .
            </p>
            <p>
              Haven&apos;t done your 200 hour yet? Start with our{" "}
              <Link href="/200-hour-yoga-teacher-training-in-rishikesh" className={linkCls}>
                200 hour yoga teacher training in Rishikesh
              </Link>{" "}
              and come back for the 300 hour course when you are ready.
            </p>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section id="is-it-for-beginners" className="py-12 md:py-16 bg-secondary/30" aria-labelledby="who-for-heading">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto space-y-5 text-muted-foreground leading-relaxed text-base md:text-lg">
          <h2 id="who-for-heading" className="font-heading text-2xl md:text-4xl font-bold text-foreground text-center">
            Is the 200 hour course right for beginners?
          </h2>
          <p>
            Yes. You don&apos;t need teaching experience or advanced flexibility to join. The course builds your practice
            step by step, from foundations to confident teaching, and every student gets our free Pre-YTTC online
            preparation modules before arrival. If you want to learn to teach yoga in Rishikesh, this is the place to
            start.
          </p>
          <p>
            Over 22 days you study Classical Hatha, Ashtanga Vinyasa, Vinyasa Flow and alignment, plus pranayama,
            meditation, anatomy, philosophy and teaching methodology. Curious what a day looks like? Read{" "}
            <Link href="/blogs/what-to-expect-200hr" className={linkCls}>
              what to expect in a 200 hour training
            </Link>
            .
          </p>
          <p>
            Already certified? The next step after your RYT 200 is our{" "}
            <Link href="/300-hour-yoga-teacher-training-in-rishikesh" className={linkCls}>
              300 hour yoga teacher training in Rishikesh
            </Link>
            . Together with this course and 100 hours of teaching after your training, you can then apply for RYT 500 with
            Yoga Alliance.
          </p>
        </div>
      </div>
    </section>
  );
}

const GUIDES = [
  {
    href: "/blogs/best-time-to-visit-rishikesh",
    title: "Best time to visit Rishikesh",
    desc: "Weather month by month and which season suits your training.",
  },
  {
    href: "/blogs/200-vs-300-hour-yoga-teacher-training",
    title: "200 vs 300 hour yoga teacher training",
    desc: "What each level covers and which one you need.",
  },
  {
    href: "/blogs/yoga-teacher-training-in-india",
    title: "Yoga teacher training in India",
    desc: "How to choose a school and what to expect in India.",
  },
];

export function RishikeshRelatedGuides() {
  return (
    <section className="py-12 md:py-16 bg-background" aria-labelledby="related-guides-heading">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2 id="related-guides-heading" className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">
            Related guides
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {GUIDES.map((g) => (
              <li key={g.href}>
                <Link
                  href={g.href}
                  prefetch={false}
                  className="block h-full rounded-xl border border-border bg-card p-5 shadow-sm hover:border-primary transition-colors"
                >
                  <span className="block font-heading text-lg font-semibold text-foreground mb-1">{g.title}</span>
                  <span className="block text-sm text-muted-foreground">{g.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
