import { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import BlogPost, { getBlogDates } from "@/components/pages/BlogPost";

const BLOG_SLUGS = [
    "bali-vs-thailand-yoga",
    "how-much-do-yoga-teachers-make",
    "couples-retreat-bali",
    "womens-retreat-bali",
    "best-time-to-visit-rishikesh",
    "meditation-retreat-bali",
    "bali-yoga-retreat-cost",
    "bali-vs-rishikesh-yoga-teacher-training",
    "200-vs-300-hour-yoga-teacher-training",
    "yoga-in-ubud",
    "yoga-retreats-for-beginners",
    "yoga-teacher-training-in-india",
    "bali-weather-by-month",
    "yoga-teacher-training-retreat-abroad",
    "yoga-teacher-training-schedule",
    "what-is-ryt-200",
    "yoga-teacher-training-cost-bali",
    "how-to-become-a-yoga-instructor",
    "yoga-instructor-certification-bali",
    "benefits-yttc-bali",
    "what-to-expect-200hr",
    "himalayan-roots-yoga",
];

export function generateStaticParams() {
    return BLOG_SLUGS.map((slug) => ({ slug }));
}

type Props = {
    params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const slug = (await params).slug;

    const postMetadata: Record<string, { title: string; description: string; image?: string; imageAlt?: string; imageWidth?: number; imageHeight?: number }> = {
        "bali-vs-thailand-yoga": {
            title: "Bali vs Thailand for Yoga: Teacher Training & Retreats",
            description: "Bali or Thailand for yoga teacher training or a retreat? Compare the yoga scene, seasons, visas, costs and vibe, plus an honest verdict on which suits you.",
            image: "https://www.yogagarhi.com/images/blogs/bali-vs-thailand-yoga-balinese-temple-steps.jpg",
            imageAlt: "Students practising yoga in an open-air shala in the green hills near Ubud, Bali",
            imageWidth: 1024,
            imageHeight: 682,
        },
        "how-much-do-yoga-teachers-make": {
            title: "How Much Do Yoga Teachers Make? Salary Guide (2027)",
            description: "How much do yoga teachers make? Real pay data for the US, UK, Australia and India, how teachers are paid per class, and 7 ways to earn more. 2027 guide.",
            image: "https://www.yogagarhi.com/images/blogs/how-much-do-yoga-teachers-make-banner.jpg",
            imageAlt: "Yoga teacher gently adjusting a student's cobra pose in a sunlit yoga hall",
        },
        "couples-retreat-bali": {
            title: "Couples Retreat in Bali: A Yoga Retreat for Two (2027)",
            description: "Planning a couples retreat in Bali? Yoga for two, private rooms, what a day looks like, Ubud activities for couples, real costs and when to go. 2027 guide.",
            image: "https://www.yogagarhi.com/images/blogs/couples-retreat-bali-banner.jpg",
            imageAlt: "Couple doing partner acro yoga together on a sunny sandy riverbank",
        },
        "womens-retreat-bali": {
            title: "Women's Retreat in Bali: Honest Guide for Solo Women 2027",
            description: "Planning a women's retreat in Bali? Women-only vs mixed retreats, safety tips for solo women, Ubud vs the beach, real costs in AUD and USD, and what to ask.",
            image: "https://www.yogagarhi.com/images/blogs/womens-retreat-bali-banner.jpg",
            imageAlt: "Women holding Balinese offerings and marigold garlands at a blessing ceremony during a retreat in Bali",
        },
        "best-time-to-visit-rishikesh": {
            title: "Best Time to Visit Rishikesh for Yoga: Weather by Month",
            description: "The best time to visit Rishikesh for yoga, month by month: temperature, rain, crowds, festivals and what to pack, plus why March is a special month to train.",
            image: "https://www.yogagarhi.com/images/blogs/best-time-to-visit-rishikesh-banner.jpg",
            imageAlt: "Yoga class on the ghats of the Ganges by Ram Jhula in Rishikesh",
        },
        "meditation-retreat-bali": {
            title: "Meditation Retreat in Bali: Types, Prices & How to Choose",
            description: "Planning a meditation retreat in Bali? Silent, Vipassana, yoga and healing retreats explained, what a day looks like, prices, and how to choose the right one.",
            image: "https://www.yogagarhi.com/images/blogs/meditation-retreat-bali-banner.jpg",
            imageAlt: "Guided meditation at a yoga and meditation retreat near Ubud, Bali",
        },
        "bali-yoga-retreat-cost": {
            title: "Bali Yoga Retreat Cost 2027: Real Prices in AUD and USD",
            description: "How much does a yoga retreat in Bali cost? Real 3, 7 and 14 day prices in AUD and USD, what's included, flights from Australia, hidden extras and red flags.",
            image: "https://www.yogagarhi.com/images/blogs/bali-yoga-retreat-cost-banner.jpg",
            imageAlt: "Retreat guest holding a Balinese offering during a blessing ceremony",
        },
        "bali-vs-rishikesh-yoga-teacher-training": {
            title: "Bali vs Rishikesh Yoga Teacher Training: Which Is Better?",
            description: "Bali vs Rishikesh for yoga teacher training: style, weather, cost, food, daily life and travel compared by a school that teaches in both, so you can choose.",
            image: "https://www.yogagarhi.com/images/blogs/bali-vs-rishikesh-yoga-teacher-training-banner.jpg",
            imageAlt: "Yoga teacher training in Bali and in Rishikesh compared",
        },
        "200-vs-300-hour-yoga-teacher-training": {
            title: "200 vs 300 Hour Yoga Teacher Training: Which One Is Right?",
            description: "200 vs 300 hour yoga teacher training explained: who each is for, what you learn, cost, time, RYT 200 vs RYT 500, and how to choose the right next step.",
            image: "https://www.yogagarhi.com/images/blogs/200-vs-300-hour-yoga-teacher-training-banner.jpg",
            imageAlt: "Yoga teacher training graduate at a fire ceremony in the shala",
        },
        "yoga-in-ubud": {
            title: "Yoga in Ubud: Classes, Studios, Retreats & Training (2027)",
            description: "A yoga school's honest guide to yoga in Ubud, Bali: the best-known studios, drop-in class prices, retreats, teacher training, and where to stay to practise.",
            image: "https://www.yogagarhi.com/images/blogs/yoga-in-ubud-banner.jpg",
            imageAlt: "Yoga students at a waterfall on a retreat excursion",
        },
        "yoga-retreats-for-beginners": {
            title: "Yoga Retreats for Beginners: A Complete First-Timer Guide",
            description: "Thinking about your first yoga retreat? What to expect, how long to go, what it costs, what to pack, and how to choose a beginner-friendly retreat in Bali or India.",
            image: "https://www.yogagarhi.com/images/blogs/yoga-retreats-for-beginners-banner.jpg",
            imageAlt: "Beginner yoga class on the banks of the Ganges in Rishikesh",
        },
        "yoga-teacher-training-in-india": {
            title: "Yoga Teacher Training in India 2027: Cost, Places & Dates",
            description: "Compare yoga teacher training in India for 2027: real prices, Rishikesh vs Kerala vs Goa, 100, 200 and 300-hour courses, Yoga Alliance registration and visa rules.",
            image: "https://www.yogagarhi.com/images/blogs/yoga-teacher-training-in-india-banner.jpg",
            imageAlt: "Yoga teacher giving an adjustment by the Ganges in Rishikesh",
        },
        "bali-weather-by-month": {
            title: "Bali Weather by Month: Best Time to Visit (2027 Guide)",
            description: "Bali weather by month: rainfall, temperature, crowds and the best time to visit Ubud and the coast, plus which month suits a yoga teacher training in Bali.",
            image: "https://www.yogagarhi.com/images/blogs/bali-weather-by-month-banner.jpg",
            imageAlt: "Kecak fire dance at a clifftop temple in Bali",
        },
        "yoga-teacher-training-retreat-abroad": {
            title: "Yoga Teacher Training Retreat Abroad: Bali vs India 2027",
            description: "Planning a yoga teacher training retreat abroad? Compare Bali vs India, see a sample day, the 10 questions to ask, red flags, costs and how to choose a school.",
            image: "https://www.yogagarhi.com/images/blogs/yoga-teacher-training-retreat-abroad-poster.jpg",
            imageAlt: "Yoga teacher training retreat abroad guide comparing Bali vs India by Yogagarhi",
        },
        "yoga-teacher-training-schedule": {
            title: "Yoga Teacher Training Schedule: 200-Hour Day, Week & Month",
            description: "What does a 200-hour yoga teacher training schedule look like? See a sample day, week and month for intensive, weekend and online formats.",
            image: "https://www.yogagarhi.com/images/blogs/yoga-teacher-training-schedule-poster.png",
            imageAlt: "Yoga teacher training schedule: a 200-hour day, week and month at Yogagarhi",
        },
        "what-is-ryt-200": {
            title: "What Is RYT 200? Yoga Alliance Certification Explained",
            description: "What does RYT 200 mean, how is it different from your school certificate, and how do you register with Yoga Alliance? A clear guide, updated for 2027.",
            image: "https://www.yogagarhi.com/images/blogs/what-is-ryt-200-poster.png",
            imageAlt: "What Is RYT 200? Yoga Alliance Certification Explained by Yogagarhi",
        },
        "yoga-teacher-training-cost-bali": {
            title: "Yoga Teacher Training Cost in Bali (2027): Full Price Guide",
            description: "What does yoga teacher training in Bali cost in 2027? Real prices, what's included, a full trip budget and how to compare schools before you pay.",
            image: "https://www.yogagarhi.com/images/blogs/yoga-teacher-training-cost-bali-poster.png",
            imageAlt: "Yoga teacher training cost in Bali 2027 price guide by Yogagarhi, with a teacher training group in Bali",
        },
        "how-to-become-a-yoga-instructor": {
            title: "Become a Yoga Instructor: 2027 Step-by-Step Guide | YogaGarhi",
            description: "Learn how to become a yoga instructor with this step-by-step guide for 2027: training, skills, Yoga Alliance credential updates and your first class.",
            image: "https://www.yogagarhi.com/images/blogs/how-to-become-a-yoga-instructor-poster.jpg",
            imageAlt: "How to become a yoga instructor — step-by-step guide 2027 by Yogagarhi",
        },
        "yoga-instructor-certification-bali": {
            title: "Yoga Instructor Certification in Bali: 2027 Guide | YogaGarhi",
            description: "How to get a yoga instructor certification in Bali: RYT 200 rules, real costs, visas, where to train and how to choose a school. Updated for 2027.",
            image: "https://www.yogagarhi.com/images/blogs/yoga-instructor-certification-bali-poster.jpg",
            imageAlt: "Students practising yoga in an open-air shala in Bali during a yoga instructor certification course",
        },
        "benefits-yttc-bali": {
            title: "Benefits of Yoga Teacher Training in Bali: 10 Reasons",
            description: "Is yoga teacher training in Bali worth it? 10 real benefits, from a deeper practice to RYT 200 eligibility, plus honest downsides, costs and who it suits.",
            image: "https://www.yogagarhi.com/images/blogs/benefits-yttc-bali-banner.jpg",
            imageAlt: "Yoga teacher giving a hands-on adjustment to a student in a standing forward fold during a yoga teacher training class",
        },
        "what-to-expect-200hr": {
            title: "What to Expect in 200-Hour Yoga TTC Bali | YogaGarhi",
            description: "What happens in a 200-Hour Yoga TTC in Bali? Discover daily schedules, difficulty, anatomy, exams & packing tips in this complete guide.",
        },
        "himalayan-roots-yoga": {
            title: "Himalayan Roots of Authentic Yoga in Bali | YogaGarhi",
            description: "Discover why authentic Himalayan lineage matters for your yoga teacher training in Bali. Explore traditional Hatha wisdom and lineage teachings.",
        },
    };

    const meta = postMetadata[slug] || {
        title: "Blog - Insights & Wisdom | YogaGarhi",
        description: "Discover authentic yogic wisdom, teacher training insights, and Himalayan lineage practices at YogaGarhi.",
    };

    const finalTitle = (slug === "bali-vs-thailand-yoga" || slug === "how-much-do-yoga-teachers-make" || slug === "couples-retreat-bali" || slug === "benefits-yttc-bali" || slug === "womens-retreat-bali" || slug === "best-time-to-visit-rishikesh" || slug === "meditation-retreat-bali" || slug === "bali-yoga-retreat-cost" || slug === "bali-vs-rishikesh-yoga-teacher-training" || slug === "200-vs-300-hour-yoga-teacher-training" || slug === "yoga-in-ubud" || slug === "yoga-retreats-for-beginners" || slug === "yoga-teacher-training-in-india" || slug === "bali-weather-by-month" || slug === "yoga-teacher-training-cost-bali" || slug === "what-is-ryt-200" || slug === "yoga-teacher-training-schedule" || slug === "yoga-teacher-training-retreat-abroad")
        ? meta.title
        : (meta.title.includes("YogaGarhi") ? meta.title : `${meta.title} | YogaGarhi`);

    const ogWidth = (slug === "how-much-do-yoga-teachers-make" || slug === "couples-retreat-bali" || slug === "benefits-yttc-bali" || slug === "womens-retreat-bali" || slug === "best-time-to-visit-rishikesh" || slug === "meditation-retreat-bali" || slug === "bali-yoga-retreat-cost" || slug === "bali-vs-rishikesh-yoga-teacher-training" || slug === "200-vs-300-hour-yoga-teacher-training" || slug === "yoga-in-ubud" || slug === "yoga-retreats-for-beginners" || slug === "yoga-teacher-training-in-india" || slug === "bali-weather-by-month")
        ? 1200
        : (slug === "yoga-teacher-training-cost-bali" || slug === "what-is-ryt-200" || slug === "yoga-teacher-training-schedule" || slug === "yoga-teacher-training-retreat-abroad")
            ? 1024
            : 1200;
    const ogHeight = (slug === "how-much-do-yoga-teachers-make" || slug === "couples-retreat-bali" || slug === "benefits-yttc-bali" || slug === "womens-retreat-bali" || slug === "best-time-to-visit-rishikesh" || slug === "meditation-retreat-bali" || slug === "bali-yoga-retreat-cost" || slug === "bali-vs-rishikesh-yoga-teacher-training" || slug === "200-vs-300-hour-yoga-teacher-training" || slug === "yoga-in-ubud" || slug === "yoga-retreats-for-beginners" || slug === "yoga-teacher-training-in-india" || slug === "bali-weather-by-month")
        ? 630
        : (slug === "yoga-teacher-training-cost-bali" || slug === "what-is-ryt-200" || slug === "yoga-teacher-training-schedule" || slug === "yoga-teacher-training-retreat-abroad")
            ? 537
            : 630;

    const { published, modified } = getBlogDates(slug);

    return {
        metadataBase: new URL("https://www.yogagarhi.com"),
        title: {
            absolute: finalTitle,
        },
        description: meta.description,
        // The site-wide default keywords are about Bali and Ubud, so drop them on the India guide.
        ...(slug === "yoga-teacher-training-in-india" ? { keywords: null } : {}),
        robots: {
            index: true,
            follow: true,
        },
        alternates: {
            canonical: `https://www.yogagarhi.com/blogs/${slug}`,
        },
        openGraph: {
            title: finalTitle,
            description: meta.description,
            url: `https://www.yogagarhi.com/blogs/${slug}`,
            siteName: "YogaGarhi",
            locale: "en_US",
            type: "article",
            publishedTime: published,
            modifiedTime: modified,
            images: [
                {
                    url: meta.image || "https://www.yogagarhi.com/og-image.jpg",
                    width: meta.imageWidth || ogWidth,
                    height: meta.imageHeight || ogHeight,
                    alt: meta.imageAlt || meta.title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: finalTitle,
            description: meta.description,
            images: [meta.image || "https://www.yogagarhi.com/og-image.jpg"],
        },
    };
}

export default async function BlogDetailPage({ params }: Props) {
    const { locale, slug } = await params;
    setRequestLocale(locale);
    return <BlogPost slug={slug} />;
}
