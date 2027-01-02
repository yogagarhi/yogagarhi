import { idText, withIdText } from "#id-text";
import { pickLocaleRecords } from "@/lib/locale-records/server";
import { LOCALE_RECORDS_KEY } from "@/lib/locale-records/types";
import { Metadata } from "next";
import { applyQualityGate, getReviewedHreflang } from "@/utils/seoQualityGate";

import Course200HourVarkala from "@/components/pages/Course200HourVarkala";
import CourseSyllabusDetails from "@/components/course200/CourseSyllabusDetails";
import { courseData } from "@/constants/courses";
import { BATCHES_200_HOUR_VARKALA, filterUpcomingBatches } from "@/constants/courseDates";
import { VARKALA_FAQS_200_HOUR } from "@/constants/varkalaCourseData";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";

/* =========================
   SEO METADATA
========================= */
export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const tx = idText(locale);
    let messages: any;
    try {
        messages = (await import(`@/messages/${locale}.json`)).default;
    } catch (e) {
        messages = (await import(`@/messages/en.json`)).default;
    }

    if (locale === "en") {
        const title = "200 Hour Yoga Teacher Training in Varkala | YogaGarhi";
        const description = "Yoga Alliance registered 200 hour yoga teacher training in Varkala, Kerala. Beachside ashram, small batches 8-10, Ayurveda integration, E-RYT 500 teachers. Enroll from $999.";
        return {
            metadataBase: new URL("https://www.yogagarhi.com"),
            title: {
                absolute: title,
            },
            description,
            keywords: ["200 hour yoga teacher training in varkala","yoga teacher training varkala kerala","yttc varkala","yoga teacher training kerala"],
            alternates: {
                canonical: "https://www.yogagarhi.com/200-hour-yoga-teacher-training-in-varkala",
                languages: getReviewedHreflang("/200-hour-yoga-teacher-training-in-varkala"),
            },
            robots: {
                index: true,
                follow: true,
            },
            openGraph: {
                title,
                description,
                url: "https://www.yogagarhi.com/200-hour-yoga-teacher-training-in-varkala",
                type: "website",
                images: [
                    {
                        url: "https://www.yogagarhi.com/og-image.jpg",
                        width: 1200,
                        height: 630,
                        alt: title,
                    },
                ],
            },
            twitter: {
                card: "summary_large_image",
                title,
                description,
            },
        };
    }

    const title = messages.course200Varkala?.metaTitle || tx("meta", "200 Hour Yoga Teacher Training in Varkala | YogaGarhi");
    const description = messages.course200Varkala?.metaDesc || tx("meta", "Yoga Alliance registered 200 hour yoga teacher training in Varkala, Kerala. Beachside ashram, small batches 8-10, Ayurveda integration, E-RYT 500 teachers. Enroll from $999.");
    const url = `https://www.yogagarhi.com/${locale}/200-hour-yoga-teacher-training-in-varkala`;

    return applyQualityGate({
        metadataBase: new URL("https://www.yogagarhi.com"),
        title: {
            absolute: title,
        },
        description,
        keywords: [tx("meta", "200 hour yoga teacher training in varkala"),tx("meta", "yoga teacher training varkala kerala"),tx("meta", "yttc varkala"),tx("meta", "yoga teacher training kerala")],
        alternates: {
            canonical: url,
            languages: getReviewedHreflang("/200-hour-yoga-teacher-training-in-varkala"),
        },
        robots: {
            index: true,
            follow: true,
        },
        openGraph: {
            title,
            description,
            url,
            type: "website",
            images: [
                {
                    url: "https://www.yogagarhi.com/og-image.jpg",
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
        },
    }, locale);
}

/* =========================
   SERVER COMPONENT
========================= */
export const revalidate = 86400;

export default async function Page({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const tx = idText(locale);
    setRequestLocale(locale);
    const messages = await getMessages({ locale }) as any;

    const course200Shared = messages.course200 ? {
        curriculum: messages.course200.curriculum,
        syllabus: messages.course200.syllabus,
        syllabusDetails: messages.course200.syllabusDetails,
        schedule: messages.course200.schedule,
        excursions: messages.course200.excursions,
        food: messages.course200.food,
        accommodation: messages.course200.accommodation,
        inclusions: messages.course200.inclusions,
        courseOverview: messages.course200.courseOverview,
        stats: messages.course200.stats,
        whyYogaGarhi: messages.course200.whyYogaGarhi,
        highlights: messages.course200.highlights,
        dailySchedule: messages.course200.dailySchedule,
        upcomingDates: messages.course200.upcomingDates,
        readArticle: messages.course200.readArticle,
    } : undefined;

    const homeTrimmed = messages.home ? {
        ready: messages.home.ready,
        dosha: messages.home.dosha,
        webinar: messages.home.webinar,
        support: messages.home.support,
        whyChoose: messages.home.whyChoose,
        founder: messages.home.founder,
        gallery: messages.home.gallery,
        videoGallery: messages.home.videoGallery,
        studentStories: messages.home.studentStories,
    } : undefined;

    const courseClientMessages = {
        [LOCALE_RECORDS_KEY]: pickLocaleRecords(locale),
        course200Varkala: messages.course200Varkala,
        course200: course200Shared,
        common: messages.common,
        dialogs: messages.dialogs,
        whyChoose: messages.home?.whyChoose || messages.whyChoose,
        promo: messages.promo,
        faq: messages.faq,
        reviews: messages.reviews,
        home: homeTrimmed,
    };

    const course = courseData["200-hour-varkala"];
    const upcomingBatches = filterUpcomingBatches(BATCHES_200_HOUR_VARKALA);
    const pageUrl = locale === "en"
        ? "https://www.yogagarhi.com/200-hour-yoga-teacher-training-in-varkala"
        : `https://www.yogagarhi.com/${locale}/200-hour-yoga-teacher-training-in-varkala`;

    const isEn = locale === "en";

    /* =========================
       COURSE SCHEMA
    ========================= */
    const courseInstances = filterUpcomingBatches(BATCHES_200_HOUR_VARKALA).filter(b => !!b.startDate).map((batch) => ({
        "@type": "CourseInstance",
        "courseMode": "onsite",
        "startDate": batch.startDate,
        "endDate": batch.endDate,
        "duration": "P24D",
        // Google's course info needs a workload or a schedule for each instance.
        "courseWorkload": "PT200H",
        "location": {
            "@type": "Place",
            "name": "YogaGarhi Ashram",
            "address": {
                "@type": "PostalAddress",
                "addressLocality": "Varkala",
                "addressRegion": "Kerala",
                "addressCountry": "India"
            }
        }
    }));

    const courseSchema = {
        "@context": "https://schema.org",
        "@type": "Course",
        "name": isEn
            ? "200 Hour Yoga Teacher Training in Varkala, Kerala"
            : messages.course200Varkala?.metaTitle || tx("jsonld", "200 Hour Yoga Teacher Training in Varkala, Kerala"),
        "description": isEn
            ? course.welcomeText
            : messages.course200Varkala?.metaDesc || tx("jsonld", course.welcomeText),
        "inLanguage": "en",
        "educationalCredentialAwarded": tx("jsonld", "RYT 200 Yoga Alliance Certification"),
        "provider": {
            "@id": "https://www.yogagarhi.com/#organization"
        },
        "audience": {
            "@type": "Audience",
            "audienceType": tx("jsonld", "Beginner to advanced yoga practitioners")
        },
        "coursePrerequisites": tx("jsonld", "Basic yoga practice recommended but not mandatory"),
        ...(courseInstances.length > 0 ? { "hasCourseInstance": courseInstances } : {}),
        "offers": {
            "@type": "Offer",
            "price": course.price.replace("$", "").replace(",", ""),
            "priceCurrency": "USD",
            // Google accepts Free, Partially Free, Subscription or Paid here.
            "category": "Paid",
            "availability": "https://schema.org/PreOrder",
            "url": pageUrl
        }
    };

    /* =========================
       FAQ SCHEMA (16 Comprehensive Questions)
    ========================= */
    
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": VARKALA_FAQS_200_HOUR.map((faq) => ({
            "@type": "Question",
            "name": tx("jsonld", faq.question),
            "acceptedAnswer": {
                "@type": "Answer",
                "text": tx("jsonld", faq.answer)
            }
        }))
    };

    /* =========================
       BREADCRUMB SCHEMA
    ========================= */
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": tx("jsonld", "Home"),
                "item": "https://www.yogagarhi.com"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": tx("jsonld", "200 Hour Yoga Teacher Training in Varkala, Kerala"),
                "item": pageUrl
            }
        ]
    };

    /* =========================
       LOCAL BUSINESS SCHEMA
    ========================= */
    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": "https://www.yogagarhi.com/#localbusiness-varkala",
        "name": tx("jsonld", "YogaGarhi Yoga School - Varkala"),
        "parentOrganization": {
            "@id": "https://www.yogagarhi.com/#organization"
        },
        "url": pageUrl,
        "image": "https://res.cloudinary.com/dngsqdwbb/image/upload/f_auto,q_auto/yogagarhi/assets/beach-yoga.jpg",
        "description": tx("jsonld", "Yoga Alliance registered yoga teacher training and authentic Ayurveda immersion school in Varkala, Kerala, India."),
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Varkala Cliff, Papanasam Beach",
            "addressLocality": "Varkala",
            "addressRegion": "Kerala",
            "postalCode": "695141",
            "addressCountry": "IN"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 8.7333,
            "longitude": 76.7167
        },
        "telephone": "+91-7895350563",
        "priceRange": "$$"
    };

    return (
        <>
            {/* Preload Hero image for instant browser scanner discovery */}
            <link rel="preload" as="image" type="image/avif" href="/images/hero/hero-mobile-crop-420.avif" imageSrcSet="/images/hero/hero-mobile-crop-360.avif 360w, /images/hero/hero-mobile-crop-420.avif 420w"
                imageSizes="100vw"
                media="(max-width: 768px)"
                fetchPriority="high"
            />
            <link
                rel="preload"
                as="image"
                type="image/avif"
                href="/images/hero/hero-yoga-group-1920.avif"
                imageSrcSet="/images/hero/hero-yoga-group-1080.avif 1080w, /images/hero/hero-yoga-group-1280.avif 1280w, /images/hero/hero-yoga-group-1920.avif 1920w"
                imageSizes="100vw"
                media="(min-width: 769px)"
                fetchPriority="high"
            />

            
            {/* Course Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(courseSchema),
                }}
            />

            {/* FAQ Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqSchema),
                }}
            />

            {/* Breadcrumb Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(breadcrumbSchema),
                }}
            />

            {/* Local Business Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(localBusinessSchema),
                }}
            />

            {/* Page Content */}
            <NextIntlClientProvider locale={locale} messages={withIdText(courseClientMessages, locale)}>
                <Course200HourVarkala
                    locale={locale}
                    initialBatches={upcomingBatches}
                    syllabusSlot={<CourseSyllabusDetails courseKey="200-hour-varkala" />}
                />
            </NextIntlClientProvider>
        </>
    );
}
