import { idText, withIdText } from "#id-text";
import { pickLocaleRecords } from "@/lib/locale-records/server";
import { LOCALE_RECORDS_KEY } from "@/lib/locale-records/types";
import { Metadata } from "next";
import { applyQualityGate, getReviewedHreflang } from "@/utils/seoQualityGate";
import Course300HourRishikesh from "@/components/pages/Course300HourRishikesh";
import CourseSyllabusDetails from "@/components/course200/CourseSyllabusDetails";
import { courseData } from "@/constants/courses";
import { BATCHES_300_HOUR_RISHIKESH, filterUpcomingBatches } from "@/constants/courseDates";
import { RISHIKESH_FAQS_300_HOUR, RISHIKESH_FAQS_300_HOUR_EN } from "@/constants/rishikeshCourseData";
import { COURSE_300_HOUR_RISHIKESH_PRICING } from "@/constants/pricing";

// English (no-prefix) page only. Facts: pricing.ts, courseDates.ts, rishikeshCourseData.ts.
const EN_TITLE = "300 Hour Yoga Teacher Training in Rishikesh 2027 | RYT 500";
const EN_DESCRIPTION =
    "300 hour yoga teacher training in Rishikesh, India by a Yoga Alliance RYS 300 school, your path to RYT 500. 28 days, Mar–Dec 2027 batches, from $1,099.";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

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
                "300 hour yoga teacher training in rishikesh",
                "300 hour yoga ttc in rishikesh",
                "300 hour yoga teacher training course in rishikesh",
                "ryt 500 rishikesh"
            ],
            alternates: {
                canonical: "https://www.yogagarhi.com/300-hour-yoga-teacher-training-in-rishikesh",
                languages: getReviewedHreflang("/300-hour-yoga-teacher-training-in-rishikesh"),
            },
            robots: {
                index: true,
                follow: true,
            },
            openGraph: {
                title,
                description,
                url: "https://www.yogagarhi.com/300-hour-yoga-teacher-training-in-rishikesh",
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

    const title = messages.course300Rishikesh?.metaTitle || tx("meta", "300 Hour Yoga Teacher Training in Rishikesh | YogaGarhi");
    const description =
        messages.course300Rishikesh?.metaDesc ||
        tx("meta", "Advance your teaching with Yoga Alliance certified 300 hour yoga teacher training in Rishikesh. Advanced Immersion, E-RYT 500 faculty. Enroll now.");
    const url = `https://www.yogagarhi.com/${locale}/300-hour-yoga-teacher-training-in-rishikesh`;

    return applyQualityGate({
        metadataBase: new URL("https://www.yogagarhi.com"),
        title: {
            absolute: title,
        },
        description,
        alternates: {
            canonical: url,
            languages: getReviewedHreflang("/300-hour-yoga-teacher-training-in-rishikesh"),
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
   PAGE COMPONENT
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

    let messages: any;
    try {
        messages = (await import(`@/messages/${locale}.json`)).default;
    } catch (e) {
        messages = (await import(`@/messages/en.json`)).default;
    }

    const course300Shared = locale === "en" ? undefined : {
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
        course300Rishikesh: messages.course300Rishikesh,
        course300: messages.course300,
        course200: course300Shared,
        common: messages.common,
        dialogs: messages.dialogs,
        whyChoose: messages.home?.whyChoose || messages.whyChoose,
        promo: messages.promo,
        faq: messages.faq,
        reviews: messages.reviews,
        home: homeTrimmed,
    };

    const upcomingBatches = filterUpcomingBatches(BATCHES_300_HOUR_RISHIKESH);
    const course = courseData["300-hour-rishikesh"];
    const isEn = locale === "en";
    const pageUrl = isEn
        ? "https://www.yogagarhi.com/300-hour-yoga-teacher-training-in-rishikesh"
        : `https://www.yogagarhi.com/${locale}/300-hour-yoga-teacher-training-in-rishikesh`;

    const courseInstances = filterUpcomingBatches(BATCHES_300_HOUR_RISHIKESH).filter(b => !!b.startDate).map((batch) => ({
        "@type": "CourseInstance",
        "courseMode": "onsite",
        "startDate": batch.startDate,
        "endDate": batch.endDate,
        "duration": "P28D",
        ...(isEn ? { "courseWorkload": "PT300H" } : {}),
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
            ? "300 Hour Yoga Teacher Training in Rishikesh"
            : messages.course300Rishikesh?.metaTitle || tx("jsonld", "300 Hour Yoga Teacher Training in Rishikesh | YogaGarhi"),
        "description": isEn
            ? EN_DESCRIPTION
            : messages.course300Rishikesh?.metaDesc || tx("jsonld", "Advance your teaching with Yoga Alliance certified 300 hour yoga teacher training in Rishikesh. Advanced Immersion, E-RYT 500 faculty. Enroll now."),
        "inLanguage": "en",
        "provider": {
            "@type": "Organization",
            "name": "YogaGarhi",
            "url": "https://www.yogagarhi.com"
        },
        "audience": {
            "@type": "Audience",
            "audienceType": tx("jsonld", "Certified 200-Hour Yoga Teachers")
        },
        "coursePrerequisites": tx("jsonld", "200-Hour Yoga Teacher Training (RYT 200) certification required"),
        ...(courseInstances.length > 0 ? { "hasCourseInstance": courseInstances } : {}),
        "offers": isEn
            ? [
                  { name: "Tuition only", tier: COURSE_300_HOUR_RISHIKESH_PRICING.shared },
                  { name: "Shared room", tier: COURSE_300_HOUR_RISHIKESH_PRICING.triple },
                  { name: "Double sharing", tier: COURSE_300_HOUR_RISHIKESH_PRICING.deluxe },
                  { name: "Private room", tier: COURSE_300_HOUR_RISHIKESH_PRICING.vip },
              ].map(({ name, tier }) => ({
                  "@type": "Offer",
                  "name": name,
                  "category": "Paid",
                  "price": String(tier.numericPrice),
                  "priceCurrency": "USD",
                  "availability": "https://schema.org/PreOrder",
                  "url": pageUrl
              }))
            : {
                  "@type": "Offer",
                  "price": course.price.replace("$", ""),
                  "priceCurrency": "USD",
                  "availability": "https://schema.org/PreOrder",
                  "url": pageUrl
              },
        "educationalCredentialAwarded": isEn
            ? "300-Hour Yoga Teacher Training Certificate (Yoga Alliance RYS 300); with a 200-hour certificate, eligible for RYT 500"
            : tx("jsonld", "300-Hour Certificate of Completion from YogaGarhi")
    };

    /* =========================
       FAQ SCHEMA (16 Comprehensive Questions)
    ========================= */
    
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": (isEn ? RISHIKESH_FAQS_300_HOUR_EN : RISHIKESH_FAQS_300_HOUR).map((faq) => ({
            "@type": "Question",
            "name": tx("jsonld", faq.question),
            "acceptedAnswer": {
                "@type": "Answer",
                "text": tx("jsonld", faq.answer)
            }
        }))
    };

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
                "name": tx("jsonld", "300 Hour Yoga Teacher Training in Rishikesh"),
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

            <NextIntlClientProvider locale={locale} messages={withIdText(courseClientMessages, locale)}>
                <Course300HourRishikesh
                    locale={locale}
                    initialBatches={filterUpcomingBatches(BATCHES_300_HOUR_RISHIKESH)}
                    syllabusSlot={<CourseSyllabusDetails courseKey="300-hour-rishikesh" />}
                />
            </NextIntlClientProvider>
        </>
    );
}
