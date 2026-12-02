import { Metadata } from "next";
import BlogPost from "@/components/pages/BlogPost";

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const slug = (await params).slug;

    const postMetadata: Record<string, { title: string; description: string; image?: string; imageAlt?: string }> = {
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
            title: "Benefits of Yoga Teacher Training in Bali | YogaGarhi",
            description: "Discover why Bali is the premier yoga training hub. Learn how a Yoga TTC transforms practice, mindset & teaching skills. Read our guide!",
        },
        "what-to-expect-200hr": {
            title: "What to Expect in 200-Hour Yoga TTC Bali | YogaGarhi",
            description: "What happens in a 200-Hour Yoga TTC in Bali? Discover daily schedules, difficulty, anatomy, exams & packing tips in this complete guide.",
        },
        "himalayan-roots-yoga": {
            title: "Himalayan Roots of Authentic Yoga in Bali | YogaGarhi",
            description: "Discover why authentic Himalayan lineage matters for your yoga teacher training in Bali. Explore traditional Hatha wisdom and lineage teachings.",
        },
        "bali-vs-rishikesh-yttc-comparison": {
            title: "Bali vs Rishikesh Yoga TTC Comparison | YogaGarhi",
            description: "Comparing a Yoga Teacher Training in Bali vs Rishikesh? Discover costs, atmosphere, curriculum, weather, and spiritual vibe to choose your ideal YTTC.",
        },
    };

    const meta = postMetadata[slug] || {
        title: "Blog - Insights & Wisdom | YogaGarhi",
        description: "Discover authentic yogic wisdom, teacher training insights, and Himalayan lineage practices at YogaGarhi.",
    };

    const finalTitle = (slug === "yoga-teacher-training-cost-bali" || slug === "what-is-ryt-200" || slug === "yoga-teacher-training-schedule" || slug === "yoga-teacher-training-retreat-abroad")
        ? meta.title
        : (meta.title.includes("YogaGarhi") ? meta.title : `${meta.title} | YogaGarhi`);

    return {
        metadataBase: new URL("https://www.yogagarhi.com"),
        title: {
            absolute: finalTitle,
        },
        description: meta.description,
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
            images: [
                {
                    url: meta.image || "https://www.yogagarhi.com/og-image.jpg",
                    width: (slug === "yoga-teacher-training-cost-bali" || slug === "what-is-ryt-200" || slug === "yoga-teacher-training-schedule" || slug === "yoga-teacher-training-retreat-abroad") ? 1024 : 1200,
                    height: (slug === "yoga-teacher-training-cost-bali" || slug === "what-is-ryt-200" || slug === "yoga-teacher-training-schedule" || slug === "yoga-teacher-training-retreat-abroad") ? 537 : 630,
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

export default function BlogDetailPage() {
    return <BlogPost />;
}
