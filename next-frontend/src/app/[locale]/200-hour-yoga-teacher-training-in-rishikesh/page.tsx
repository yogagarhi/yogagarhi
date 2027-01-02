import { idText, withIdText } from "#id-text";
import { pickLocaleRecords } from "@/lib/locale-records/server";
import { LOCALE_RECORDS_KEY } from "@/lib/locale-records/types";
import { Metadata } from "next";
import { applyQualityGate, getReviewedHreflang } from "@/utils/seoQualityGate";

import Course200HourRishikesh from "@/components/pages/Course200HourRishikesh";
import CourseSyllabusDetails from "@/components/course200/CourseSyllabusDetails";
import { courseData } from "@/constants/courses";
import { BATCHES_200_HOUR_RISHIKESH, filterUpcomingBatches } from "@/constants/courseDates";
import { RISHIKESH_FAQS_200_HOUR, RISHIKESH_FAQS_200_HOUR_EN } from "@/constants/rishikeshCourseData";

// English (no-prefix) page only. Facts: Course200HourRishikesh pricing (EUR), courseDates.ts, rishikeshCourseData.ts.
const EN_TITLE = "200 Hour Yoga Teacher Training in Rishikesh 2027 | RYT 200";
const EN_DESCRIPTION =
    "200 hour yoga teacher training in Rishikesh, India. Yoga Alliance RYT 200 in 22 days, Mar–Dec 2027 batches, from €1,550. Only 8–10 students.";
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
        const title = EN_TITLE;
        const description = EN_DESCRIPTION;
        return {
            metadataBase: new URL("https://www.yogagarhi.com"),
            title: {
                absolute: title,
            },
            description,
            keywords: [
                "200 hour yoga teacher training in rishikesh",
                "200 hour yoga ttc in rishikesh",
                "200 hour hatha yoga teacher training in rishikesh",
                "yoga teacher training in rishikesh",
                "yoga certification rishikesh"
            ],
            alternates: {
                canonical: "https://www.yogagarhi.com/200-hour-yoga-teacher-training-in-rishikesh",
                languages: getReviewedHreflang("/200-hour-yoga-teacher-training-in-rishikesh"),
            },
            robots: {
                index: true,
                follow: true,
            },
            openGraph: {
                title,
                description,
                url: "https://www.yogagarhi.com/200-hour-yoga-teacher-training-in-rishikesh",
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

    const title = messages.course200Rishikesh?.metaTitle || tx("meta", "200 Hour Yoga Teacher Training Rishikesh | RYT 200 India");
    const description =
        messages.course200Rishikesh?.metaDesc ||
        tx("meta", "Master authentic yoga with 200-Hour Yoga TTC in Rishikesh. Yoga Alliance registered RYT 200 residential course by the Ganges. Register now!");
    const url = `https://www.yogagarhi.com/${locale}/200-hour-yoga-teacher-training-in-rishikesh`;

    return applyQualityGate({
        metadataBase: new URL("https://www.yogagarhi.com"),
        title: {
            absolute: title,
        },
        description,
        keywords: [
            tx("meta", "200 hour yoga teacher training in rishikesh"),
            tx("meta", "200 hour yoga TTC rishikesh"),
            tx("meta", "ryt 200 yoga teacher training rishikesh"),
            tx("meta", "yoga alliance 200 hour rishikesh"),
            tx("meta", "yoga teacher training rishikesh")
        ],
        alternates: {
            canonical: url,
            languages: getReviewedHreflang("/200-hour-yoga-teacher-training-in-rishikesh"),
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
        course200Rishikesh: messages.course200Rishikesh,
        course200: course200Shared,
        common: messages.common,
        dialogs: messages.dialogs,
        whyChoose: messages.home?.whyChoose || messages.whyChoose,
        promo: messages.promo,
        faq: messages.faq,
        reviews: messages.reviews,
        home: homeTrimmed,
    };

    const course = courseData["200-hour-rishikesh"];
    const upcomingBatches = filterUpcomingBatches(BATCHES_200_HOUR_RISHIKESH);
    const pageUrl = locale === "en"
        ? "https://www.yogagarhi.com/200-hour-yoga-teacher-training-in-rishikesh"
        : `https://www.yogagarhi.com/${locale}/200-hour-yoga-teacher-training-in-rishikesh`;

    const isEn = locale === "en";

    /* =========================
       COURSE SCHEMA
    ========================= */
    const courseInstances = filterUpcomingBatches(BATCHES_200_HOUR_RISHIKESH).filter(b => !!b.startDate).map((batch) => ({
        "@type": "CourseInstance",
        "courseMode": "onsite",
        "startDate": batch.startDate,
        "endDate": batch.endDate,
        "duration": "P22D",
        "courseWorkload": "PT200H",
        "location": {
            "@type": "Place",
            "name": "YogaGarhi Ashram",
            "address": {
                "@type": "PostalAddress",
                ...(isEn ? { "streetAddress": "Tapovan", "postalCode": "249192" } : {}),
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
            ? "200 Hour Yoga Teacher Training in Rishikesh"
            : messages.course200Rishikesh?.metaTitle || tx("jsonld", "200 Hour Yoga Teacher Training in Rishikesh"),
        "description": isEn
            ? EN_DESCRIPTION
            : messages.course200Rishikesh?.metaDesc || tx("jsonld", course.welcomeText),
        "inLanguage": "en",
        "educationalCredentialAwarded":
            tx("jsonld", "RYT 200 Yoga Alliance Certification"),
        "provider": {
            "@type": "Organization",
            "name": "YogaGarhi",
            "url": "https://www.yogagarhi.com"
        },
        "audience": {
            "@type": "Audience",
            "audienceType": tx("jsonld", "Beginner to intermediate yoga practitioners")
        },
        "coursePrerequisites":
            tx("jsonld", "Basic yoga practice recommended but not mandatory"),
        ...(courseInstances.length > 0 ? { "hasCourseInstance": courseInstances } : {}),
        "offers": isEn
            ? [
                  { name: "Double / shared room", price: "1550" },
                  { name: "Private room", price: "2000" },
              ].map(({ name, price }) => ({
                  "@type": "Offer",
                  "name": name,
                  "category": "Paid",
                  "price": price,
                  "priceCurrency": "EUR",
                  "availability": "https://schema.org/PreOrder",
                  "url": pageUrl
              }))
            : {
                  "@type": "Offer",
                  "category": "Paid",
                  "price": "1550",
                  "priceCurrency": "EUR",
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
        "mainEntity": (isEn ? RISHIKESH_FAQS_200_HOUR_EN : RISHIKESH_FAQS_200_HOUR).map((faq) => ({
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
                "name": tx("jsonld", "200 Hour Yoga Teacher Training in Rishikesh"),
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
                <Course200HourRishikesh
                    locale={locale}
                    initialBatches={upcomingBatches}
                    syllabusSlot={<CourseSyllabusDetails courseKey="200-hour-rishikesh" />}
                />
            </NextIntlClientProvider>
        </>
    );
}
