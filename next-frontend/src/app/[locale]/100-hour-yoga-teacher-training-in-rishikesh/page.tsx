import { idText, withIdText } from "#id-text";
import { pickLocaleRecords } from "@/lib/locale-records/server";
import { LOCALE_RECORDS_KEY } from "@/lib/locale-records/types";
import { Metadata } from "next";
import { applyQualityGate, getReviewedHreflang } from "@/utils/seoQualityGate";

import Course100HourRishikesh from "@/components/pages/Course100HourRishikesh";
import CourseSyllabusDetails from "@/components/course200/CourseSyllabusDetails";
import { courseData } from "@/constants/courses";
import { BATCHES_100_HOUR_RISHIKESH, filterUpcomingBatches } from "@/constants/courseDates";
import { RISHIKESH_FAQS_100_HOUR } from "@/constants/rishikeshCourseData";
import { RISHIKESH_100_CERTIFICATE, RISHIKESH_FAQS_100_HOUR_EN } from "@/constants/rishikesh100EnCopy";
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
        const title = "100 Hour Yoga Teacher Training in Rishikesh 2027 | YogaGarhi";
        const description =
            "100 hour yoga teacher training in Rishikesh: 12 days in a Tapovan ashram, 8–10 students, from €900. Batches March–December 2027. Yoga Alliance registered school.";
        return {
            metadataBase: new URL("https://www.yogagarhi.com"),
            title: {
                absolute: title,
            },
            description,
            keywords: [
                "100 hour yoga teacher training in rishikesh",
                "short yoga course rishikesh"
            ],
            alternates: {
                canonical: "https://www.yogagarhi.com/100-hour-yoga-teacher-training-in-rishikesh",
                languages: getReviewedHreflang("/100-hour-yoga-teacher-training-in-rishikesh"),
            },
            robots: {
                index: true,
                follow: true,
            },
            openGraph: {
                title,
                description,
                url: "https://www.yogagarhi.com/100-hour-yoga-teacher-training-in-rishikesh",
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

    const title = messages.course100Rishikesh?.metaTitle || tx("meta", "100 Hour Yoga Teacher Training Rishikesh | Short Yoga TTC");
    const description =
        messages.course100Rishikesh?.metaDesc ||
        tx("meta", "Residential 100-Hour Yoga Teacher Training in Rishikesh, India. Authentic Himalayan master teachers, sacred Ganga ashram & certification.");
    const url = `https://www.yogagarhi.com/${locale}/100-hour-yoga-teacher-training-in-rishikesh`;

    return applyQualityGate({
        metadataBase: new URL("https://www.yogagarhi.com"),
        title: {
            absolute: title,
        },
        description,
        keywords: [
            tx("meta", "100 hour yoga teacher training in rishikesh"),
            tx("meta", "100 hour yoga TTC rishikesh"),
            tx("meta", "beginner yoga teacher training rishikesh"),
            tx("meta", "short yoga teacher training rishikesh"),
            tx("meta", "yoga certification rishikesh")
        ],
        alternates: {
            canonical: url,
            languages: getReviewedHreflang("/100-hour-yoga-teacher-training-in-rishikesh"),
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
   PAGE (ISR 24 Hours)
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

    const messages: any = await getMessages();
    const course200Shared = locale === "en" ? undefined : {
        videoStoriesBadge: messages.course200?.videoStoriesBadge,
        videoStoriesHeading: messages.course200?.videoStoriesHeading,
        videoStoriesSub: messages.course200?.videoStoriesSub,
        verifiedGraduate: messages.course200?.verifiedGraduate,
        speakTeacherTitle: messages.course200?.speakTeacherTitle,
        speakTeacherDesc: messages.course200?.speakTeacherDesc,
        whyYogaGarhiBox: {
            bookFreeCall: messages.course200?.whyYogaGarhiBox?.bookFreeCall,
        },
        helpfulGuidesBadge: messages.course200?.helpfulGuidesBadge,
        helpfulGuidesTitle: messages.course200?.helpfulGuidesTitle,
        helpfulGuidesDesc: messages.course200?.helpfulGuidesDesc,
        readArticle: messages.course200?.readArticle,
    };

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
        course100Rishikesh: messages.course100Rishikesh,
        course200: course200Shared,
        common: messages.common,
        dialogs: messages.dialogs,
        whyChoose: messages.home?.whyChoose || messages.whyChoose,
        promo: messages.promo,
        faq: messages.faq,
        reviews: messages.reviews,
        home: homeTrimmed,
    };

    const course = courseData["100-hour-rishikesh"];
    const upcomingBatches = filterUpcomingBatches(BATCHES_100_HOUR_RISHIKESH);
    const pageUrl = locale === "en"
        ? "https://www.yogagarhi.com/100-hour-yoga-teacher-training-in-rishikesh"
        : `https://www.yogagarhi.com/${locale}/100-hour-yoga-teacher-training-in-rishikesh`;

    const isEn = locale === "en";

    /* =========================
       COURSE SCHEMA
    ========================= */
    const courseInstances = filterUpcomingBatches(BATCHES_100_HOUR_RISHIKESH).filter(b => !!b.startDate).map((batch) => ({
        "@type": "CourseInstance",
        "courseMode": "onsite",
        "startDate": batch.startDate,
        "endDate": batch.endDate,
        "duration": "P12D",
        // Google's course info needs a workload or a schedule for each instance.
        "courseWorkload": "PT100H",
        "location": {
            "@type": "Place",
            "name": "YogaGarhi Ashram",
            "address": {
                "@type": "PostalAddress",
                "addressLocality": "Rishikesh",
                "addressRegion": "Uttarakhand",
                "addressCountry": "India"
            }
        }
    }));

    const courseSchema = {
        "@context": "https://schema.org",
        "@type": "Course",
        "name": isEn
            ? "100 Hour Yoga Teacher Training in Rishikesh"
            : messages.course100Rishikesh?.metaTitle || tx("jsonld", "100 Hour Yoga Teacher Training in Rishikesh"),
        "description": isEn
            ? "A 12-day, 100 hour yoga teacher training in Rishikesh for beginners and regular practitioners. It covers the first half of YogaGarhi's 200-hour syllabus: asana, pranayama, meditation, anatomy, philosophy and teaching methodology."
            : messages.course100Rishikesh?.metaDesc || tx("jsonld", course.welcomeText),
        "inLanguage": "en",
        "educationalCredentialAwarded": isEn
            ? RISHIKESH_100_CERTIFICATE
            : tx("jsonld", "YogaGarhi Foundation Certificate"),
        "provider": {
            "@type": "Organization",
            "name": "YogaGarhi",
            "url": "https://www.yogagarhi.com"
        },
        "audience": {
            "@type": "Audience",
            "audienceType": tx("jsonld", "Beginner yoga practitioners")
        },
        "coursePrerequisites": tx("jsonld", "No prior teaching experience required"),
        ...(courseInstances.length > 0 ? { "hasCourseInstance": courseInstances } : {}),
        "offers": {
            "@type": "Offer",
            "price": "900",
            "priceCurrency": "EUR",
            // Google accepts Free, Partially Free, Subscription or Paid here.
            "category": "Paid",
            "availability": "https://schema.org/PreOrder",
            "url": pageUrl
        }
    };

    /* =========================
       FAQ SCHEMA (13 Comprehensive Questions)
    ========================= */
    
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": isEn
            ? RISHIKESH_FAQS_100_HOUR_EN.map((faq) => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
            }))
            : RISHIKESH_FAQS_100_HOUR.map((faq) => ({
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
                "name": tx("jsonld", "100 Hour Yoga Teacher Training in Rishikesh"),
                "item": pageUrl
            }
        ]
    };

    return (
        <>
            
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

            {/* Page Content */}
            <NextIntlClientProvider locale={locale} messages={withIdText(courseClientMessages, locale)}>
                <Course100HourRishikesh
                    locale={locale}
                    initialBatches={upcomingBatches}
                    syllabusSlot={<CourseSyllabusDetails courseKey="100-hour-rishikesh" />}
                />
            </NextIntlClientProvider>
        </>
    );
}
