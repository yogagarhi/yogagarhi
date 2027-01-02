import { idText, withIdText } from "#id-text";
import { pickLocaleRecords } from "@/lib/locale-records/server";
import { LOCALE_RECORDS_KEY } from "@/lib/locale-records/types";
import { Metadata } from "next";
import { applyQualityGate, getReviewedHreflang } from "@/utils/seoQualityGate";

import Course300HourVarkala from "@/components/pages/Course300HourVarkala";
import CourseSyllabusDetails from "@/components/course200/CourseSyllabusDetails";
import { courseData } from "@/constants/courses";
import { BATCHES_300_HOUR_VARKALA, filterUpcomingBatches } from "@/constants/courseDates";
import { VARKALA_FAQS_300_HOUR, VARKALA_FAQS_300_HOUR_EN } from "@/constants/varkalaCourseData";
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
        const title = "300 Hour Yoga Teacher Training in Varkala | YogaGarhi";
        const description = "Advance your teaching with 300 hour yoga teacher training in Varkala, Kerala. Advanced Immersion, Ayurveda & beach yoga, E-RYT 500 faculty. Enroll now.";
        return {
            metadataBase: new URL("https://www.yogagarhi.com"),
            title: {
                absolute: title,
            },
            description,
            keywords: ["300 hour yoga teacher training in varkala","advanced yoga teacher training kerala","300 hour yoga varkala","yoga teacher training varkala"],
            alternates: {
                canonical: "https://www.yogagarhi.com/300-hour-yoga-teacher-training-in-varkala",
                languages: getReviewedHreflang("/300-hour-yoga-teacher-training-in-varkala"),
            },
            robots: {
                index: true,
                follow: true,
            },
            openGraph: {
                title,
                description,
                url: "https://www.yogagarhi.com/300-hour-yoga-teacher-training-in-varkala",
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

    const title = messages.course300Varkala?.metaTitle || tx("meta", "300 Hour Yoga Teacher Training in Varkala | YogaGarhi");
    const description = messages.course300Varkala?.metaDesc || tx("meta", "Advance your teaching with 300 hour yoga teacher training in Varkala, Kerala. Advanced Immersion, Ayurveda & beach yoga, E-RYT 500 faculty. Enroll now.");
    const url = `https://www.yogagarhi.com/${locale}/300-hour-yoga-teacher-training-in-varkala`;

    return applyQualityGate({
        metadataBase: new URL("https://www.yogagarhi.com"),
        title: {
            absolute: title,
        },
        description,
        keywords: [tx("meta", "300 hour yoga teacher training in varkala"),tx("meta", "advanced yoga teacher training kerala"),tx("meta", "300 hour yoga varkala"),tx("meta", "yoga teacher training varkala")],
        alternates: {
            canonical: url,
            languages: getReviewedHreflang("/300-hour-yoga-teacher-training-in-varkala"),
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

    // Lifetime re-attendance: the shared card names the 200-hour batches in Bali; here it names this course.
    const whyChooseSource = messages.home?.whyChoose || messages.whyChoose;
    const whyChoose = whyChooseSource && messages.course300Varkala?.repeatCardDesc
        ? { ...whyChooseSource, repeatCardDesc: messages.course300Varkala.repeatCardDesc }
        : whyChooseSource;

    // Texts the page does not show (they still describe the 200-hour course) stay out of the page payload.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { heroSub, whyYogaGarhiBox, hoursStructure, faqs, repeatCardDesc, ...course300Varkala } = messages.course300Varkala ?? {};

    const homeTrimmed = messages.home ? {
        ready: messages.home.ready,
        dosha: messages.home.dosha,
        webinar: messages.home.webinar,
        support: messages.home.support,
        whyChoose,
        founder: messages.home.founder,
        gallery: messages.home.gallery,
        videoGallery: messages.home.videoGallery,
        studentStories: messages.home.studentStories,
    } : undefined;

    const courseClientMessages = {
        [LOCALE_RECORDS_KEY]: pickLocaleRecords(locale),
        course300Varkala,
        course200: course200Shared,
        common: messages.common,
        dialogs: messages.dialogs,
        whyChoose,
        promo: messages.promo,
        faq: messages.faq,
        reviews: messages.reviews,
        home: homeTrimmed,
    };

    const course = courseData["300-hour-varkala"];
    const upcomingBatches = filterUpcomingBatches(BATCHES_300_HOUR_VARKALA);
    const pageUrl = locale === "en"
        ? "https://www.yogagarhi.com/300-hour-yoga-teacher-training-in-varkala"
        : `https://www.yogagarhi.com/${locale}/300-hour-yoga-teacher-training-in-varkala`;

    const isEn = locale === "en";

    /* =========================
       COURSE SCHEMA
    ========================= */
    const courseInstances = filterUpcomingBatches(BATCHES_300_HOUR_VARKALA).filter(b => !!b.startDate).map((batch) => ({
        "@type": "CourseInstance",
        "courseMode": "onsite",
        "startDate": batch.startDate,
        "endDate": batch.endDate,
        "duration": "P28D",
        // Google's course info needs a workload or a schedule for each instance.
        "courseWorkload": "PT300H",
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
            ? "300 Hour Yoga Teacher Training in Varkala, Kerala"
            : messages.course300Varkala?.metaTitle || tx("jsonld", "300 Hour Yoga Teacher Training in Varkala, Kerala"),
        "description": isEn
            ? course.welcomeText
            : messages.course300Varkala?.metaDesc || tx("jsonld", course.welcomeText),
        "inLanguage": "en",
        "educationalCredentialAwarded": tx("jsonld", "300-Hour Certificate of Completion from YogaGarhi"),
        "provider": {
            "@id": "https://www.yogagarhi.com/#organization"
        },
        "audience": {
            "@type": "Audience",
            "audienceType": tx("jsonld", "Certified 200-Hour Yoga Teachers")
        },
        "coursePrerequisites": tx("jsonld", "200-Hour Yoga Teacher Training (RYT 200) certification required"),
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
        "mainEntity": (isEn ? VARKALA_FAQS_300_HOUR_EN : VARKALA_FAQS_300_HOUR).map((faq) => ({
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
                "name": tx("jsonld", "300 Hour Yoga Teacher Training in Varkala, Kerala"),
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
                <Course300HourVarkala
                    locale={locale}
                    initialBatches={upcomingBatches}
                    syllabusSlot={<CourseSyllabusDetails courseKey="300-hour-varkala" />}
                />
            </NextIntlClientProvider>
        </>
    );
}
