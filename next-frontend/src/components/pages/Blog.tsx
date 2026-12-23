import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowRight } from "lucide-react";
import { getCloudinaryImage } from "@/utils/cloudinary";
import { getLocale, getTranslations } from "next-intl/server";

const heroImage = getCloudinaryImage("hero-yoga-bali.jpg");

const blogPosts = [
  {
    title: "Bali vs Thailand for Yoga: Teacher Training & Retreats",
    excerpt: "Bali or Thailand for yoga teacher training or a retreat? Compare the yoga scene, seasons, visas, costs and vibe, plus an honest verdict on which suits you.",
    date: "December 23, 2026",
    image: "/images/blogs/bali-vs-thailand-yoga-balinese-temple-steps.jpg",
    slug: "bali-vs-thailand-yoga",
    imageAlt: "Students practising yoga in an open-air shala in the green hills near Ubud, Bali"
  },
  {
    title: "How Much Do Yoga Teachers Make? Salary Guide (2027)",
    excerpt: "How much do yoga teachers make? Real pay data for the US, UK, Australia and India, how teachers are paid per class, and 7 ways to earn more. 2027 guide.",
    date: "December 17, 2026",
    image: "/images/blogs/how-much-do-yoga-teachers-make-banner.webp",
    slug: "how-much-do-yoga-teachers-make",
    imageAlt: "Yoga teacher gently adjusting a student's cobra pose in a sunlit yoga hall"
  },
  {
    title: "Couples Retreat in Bali: A Yoga Retreat for Two (2027)",
    excerpt: "Planning a couples retreat in Bali? Yoga for two, private rooms, what a day looks like, Ubud activities for couples, real costs and when to go. 2027 guide.",
    date: "December 7, 2026",
    image: "/images/blogs/couples-retreat-bali-banner.webp",
    slug: "couples-retreat-bali",
    imageAlt: "Couple doing partner acro yoga together on a sunny sandy riverbank"
  },
  {
    title: "Benefits of Yoga Teacher Training in Bali: 10 Reasons",
    excerpt: "Is yoga teacher training in Bali worth it? 10 real benefits, from a deeper practice to RYT 200 eligibility, plus honest downsides, costs and who it suits.",
    date: "December 6, 2026",
    image: "/images/blogs/benefits-yttc-bali-banner.webp",
    slug: "benefits-yttc-bali",
    imageAlt: "Yoga teacher giving a hands-on adjustment to a student in a standing forward fold during a yoga teacher training class"
  },
  {
    title: "Women's Retreat in Bali: Honest Guide for Solo Women 2027",
    excerpt: "Planning a women's retreat in Bali? Women-only vs mixed retreats, safety tips for solo women, Ubud vs the beach, real costs in AUD and USD, and what to ask.",
    date: "December 6, 2026",
    image: "/images/blogs/womens-retreat-bali-banner.webp",
    slug: "womens-retreat-bali",
    imageAlt: "Women holding Balinese offerings and marigold garlands at a blessing ceremony during a retreat in Bali"
  },
  {
    title: "Best Time to Visit Rishikesh for Yoga: Weather by Month",
    excerpt: "The best time to visit Rishikesh for yoga, month by month: temperature, rain, crowds, festivals and what to pack, plus why March is a special month to train.",
    date: "December 6, 2026",
    image: "/images/blogs/best-time-to-visit-rishikesh-banner.webp",
    slug: "best-time-to-visit-rishikesh",
    imageAlt: "Yoga class on the ghats of the Ganges by Ram Jhula in Rishikesh"
  },
  {
    title: "Meditation Retreat in Bali: Types, Prices & How to Choose",
    excerpt: "Planning a meditation retreat in Bali? Silent, Vipassana, yoga and healing retreats explained, what a day looks like, prices, and how to choose the right one.",
    date: "December 6, 2026",
    image: "/images/blogs/meditation-retreat-bali-banner.webp",
    slug: "meditation-retreat-bali",
    imageAlt: "Guided meditation at a yoga and meditation retreat near Ubud, Bali"
  },
  {
    title: "Bali Yoga Retreat Cost 2027: Real Prices in AUD and USD",
    excerpt: "How much does a yoga retreat in Bali cost? Real 3, 7 and 14 day prices in AUD and USD, what's included, flights from Australia, hidden extras and red flags.",
    date: "December 6, 2026",
    image: "/images/blogs/bali-yoga-retreat-cost-banner.webp",
    slug: "bali-yoga-retreat-cost",
    imageAlt: "Retreat guest holding a Balinese offering during a blessing ceremony"
  },
  {
    title: "Bali vs Rishikesh Yoga Teacher Training: Which Is Better?",
    excerpt: "Bali vs Rishikesh for yoga teacher training: style, weather, cost, food, daily life and travel compared by a school that teaches in both, so you can choose.",
    date: "December 5, 2026",
    image: "/images/blogs/bali-vs-rishikesh-yoga-teacher-training-banner.webp",
    slug: "bali-vs-rishikesh-yoga-teacher-training",
    imageAlt: "Yoga teacher training in Bali and in Rishikesh compared"
  },
  {
    title: "200 vs 300 Hour Yoga Teacher Training: Which One Is Right?",
    excerpt: "200 vs 300 hour yoga teacher training explained: who each is for, what you learn, cost, time, RYT 200 vs RYT 500, and how to choose the right next step.",
    date: "December 5, 2026",
    image: "/images/blogs/200-vs-300-hour-yoga-teacher-training-banner.webp",
    slug: "200-vs-300-hour-yoga-teacher-training",
    imageAlt: "Yoga teacher training graduate at a fire ceremony in the shala"
  },
  {
    title: "Yoga in Ubud: Classes, Studios, Retreats & Training (2027)",
    excerpt: "A yoga school's honest guide to yoga in Ubud, Bali: the best-known studios, drop-in class prices, retreats, teacher training, and where to stay to practise.",
    date: "December 5, 2026",
    image: "/images/blogs/yoga-in-ubud-banner.webp",
    slug: "yoga-in-ubud",
    imageAlt: "Yoga students at a waterfall on a retreat excursion"
  },
  {
    title: "Yoga Retreats for Beginners: A Complete First-Timer Guide",
    excerpt: "Thinking about your first yoga retreat? What to expect, how long to go, what it costs, what to pack, and how to choose a beginner-friendly retreat in Bali or India.",
    date: "December 4, 2026",
    image: "/images/blogs/yoga-retreats-for-beginners-banner.webp",
    slug: "yoga-retreats-for-beginners",
    imageAlt: "Beginner yoga class on the banks of the Ganges in Rishikesh"
  },
  {
    title: "Yoga Teacher Training in India: 2027 Guide (Where & Cost)",
    excerpt: "Planning a yoga teacher training in India? Compare Rishikesh, Kerala and Goa, see costs, the best time to go, visas, certification and how to choose a school.",
    date: "December 4, 2026",
    image: "/images/blogs/yoga-teacher-training-in-india-banner.webp",
    slug: "yoga-teacher-training-in-india",
    imageAlt: "Yoga teacher giving an adjustment by the Ganges in Rishikesh"
  },
  {
    title: "Bali Weather by Month: Best Time to Visit (2027 Guide)",
    excerpt: "Bali weather by month: rainfall, temperature, crowds and the best time to visit Ubud and the coast, plus which month suits a yoga teacher training in Bali.",
    date: "December 4, 2026",
    image: "/images/blogs/bali-weather-by-month-banner.webp",
    slug: "bali-weather-by-month",
    imageAlt: "Kecak fire dance at a clifftop temple in Bali"
  },
  {
    title: "Yoga Teacher Training Retreat Abroad: Bali vs India 2027",
    excerpt: "Planning a yoga teacher training retreat abroad? Compare Bali vs India, see a sample day, the 10 questions to ask, red flags, costs and how to choose a school.",
    date: "December 1, 2026",
    image: "/images/blogs/yoga-teacher-training-retreat-abroad-poster.jpg",
    slug: "yoga-teacher-training-retreat-abroad",
    imageAlt: "Yoga teacher training retreat abroad guide comparing Bali vs India by Yogagarhi"
  },
  {
    title: "Yoga Teacher Training Schedule: 200-Hour Day, Week & Month",
    excerpt: "What does a 200-hour yoga teacher training schedule look like? See a sample day, week and month for intensive, weekend and online formats.",
    date: "November 30, 2026",
    image: "/images/blogs/yoga-teacher-training-schedule-poster.png",
    slug: "yoga-teacher-training-schedule",
    imageAlt: "Yoga teacher training schedule: a 200-hour day, week and month at Yogagarhi"
  },
  {
    title: "What Is RYT 200? Yoga Alliance Certification Explained",
    excerpt: "What does RYT 200 mean, how is it different from your school certificate, and how do you register with Yoga Alliance? A clear guide, updated for 2027.",
    date: "November 30, 2026",
    image: "/images/blogs/what-is-ryt-200-poster.png",
    slug: "what-is-ryt-200",
    imageAlt: "What Is RYT 200? Yoga Alliance Certification Explained by Yogagarhi"
  },
  {
    title: "Yoga Teacher Training Cost in Bali (2027): Full Price Guide",
    excerpt: "What does yoga teacher training in Bali cost in 2027? Real prices, what's included, a full trip budget and how to compare schools before you pay.",
    date: "November 29, 2026",
    image: "/images/blogs/yoga-teacher-training-cost-bali-poster.png",
    slug: "yoga-teacher-training-cost-bali",
    imageAlt: "Yoga teacher training cost in Bali 2027 price guide by Yogagarhi, with a teacher training group in Bali"
  },
  {
    title: "How to Become a Yoga Instructor: Step-by-Step Guide (2027)",
    excerpt: "Learn how to become a yoga instructor with this step-by-step guide for 2027: training, skills, Yoga Alliance credential updates and your first class.",
    date: "November 28, 2026",
    image: "/images/blogs/how-to-become-a-yoga-instructor-poster.png",
    slug: "how-to-become-a-yoga-instructor",
    imageAlt: "How to become a yoga instructor — step-by-step guide 2027 by Yogagarhi"
  },
  {
    title: "Yoga Instructor Certification in Bali: The Complete 2027 Guide",
    excerpt: "How to get a yoga instructor certification in Bali: RYT 200 rules, real costs, visas, where to train and how to choose a school. Updated for 2027.",
    date: "November 28, 2026",
    image: "/images/blogs/yoga-instructor-certification-bali-poster.png",
    slug: "yoga-instructor-certification-bali",
    imageAlt: "Students practising yoga in an open-air shala in Bali during a yoga instructor certification course"
  },
  {
    title: "What to Expect in Your 200 Hour YTTC",
    excerpt: "A comprehensive guide to preparing for your 200-hour yoga teacher training certification journey.",
    date: "December 28, 2024",
    image: heroImage,
    slug: "what-to-expect-200hr",
    imageAlt: "Yoga teacher training preparation"
  },
  {
    title: "The Himalayan Roots of Authentic Yoga: Why It Matters for Your Training in Bali",
    excerpt: "Discover the Himalayan roots of authentic yoga and why this lineage matters for your yoga teacher training in Bali. Learn what makes training truly traditional.",
    date: "December 20, 2024",
    image: heroImage,
    slug: "himalayan-roots-yoga",
    imageAlt: "Himalayan yoga traditions in Bali"
  }
];

// Newest first by publish date; posts from the same day keep the order above.
const sortedPosts = [...blogPosts].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

interface BlogProps {
  locale?: string;
}

export default async function Blog({ locale: propLocale }: BlogProps) {
  let activeLocale = propLocale;
  try {
    const hookLocale = await getLocale();
    if (!activeLocale) activeLocale = hookLocale;
  } catch {
    if (!activeLocale) activeLocale = "en";
  }

  const isEn = activeLocale === "en";
  let t = (key: string, _params?: any) => key;
  try {
    t = await getTranslations("blogsListing");
  } catch {
    // fallback if no provider
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-80 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt="Hero Background"
            fill sizes="100vw" 
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-primary/70" />
        </div>
        <div className="relative z-10 text-center text-primary-foreground">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            {isEn ? "Our Blog" : t("heroTitle")}
          </h1>
          <p className="text-xl opacity-90">
            {isEn ? "Insights, stories, and wisdom from YogaGarhi" : t("heroSubtitle")}
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {sortedPosts.map((post) => (
              <article
                key={post.slug}
                className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-500 hover:-translate-y-2"
              >
                <div className="relative w-full aspect-[1200/630] overflow-hidden bg-muted">
                  <Image
                    src={post.image}
                    alt={(post as any).imageAlt || post.title}
                    fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>
                  <h2 className="font-heading text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <Button variant="link" className="p-0 h-auto text-primary" asChild>
                    <Link
                      href={`/blogs/${post.slug}`}
                      aria-label={isEn ? `Read full guide: ${post.title}` : t("guideAria", { title: post.title })}
                    >
                      {isEn ? "Read More" : t("readMore")} <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
