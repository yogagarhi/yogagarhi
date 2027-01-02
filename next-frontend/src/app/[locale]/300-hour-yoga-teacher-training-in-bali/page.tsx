import { idText, withIdText } from "#id-text";
import { pickLocaleRecords } from "@/lib/locale-records/server";
import { LOCALE_RECORDS_KEY } from "@/lib/locale-records/types";
import { Metadata } from "next";
import { applyQualityGate, getReviewedHreflang } from "@/utils/seoQualityGate";
import Course300Hour from "@/components/pages/Course300Hour";
import CourseSyllabusDetails from "@/components/course200/CourseSyllabusDetails";
import { courseData } from "@/constants/courses";
import { BATCHES_300_HOUR, filterUpcomingBatches } from "@/constants/courseDates";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { FAQ_300_BALI } from "@/constants/faq300Bali";

/* =========================
   SEO METADATA
========================= */
export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    let messages: any;
    try {
        messages = (await import(`@/messages/${locale}.json`)).default;
    } catch (e) {
        messages = (await import(`@/messages/en.json`)).default;
    }
    const tx = idText(locale);

    if (locale === "en") {
        const title = "300 Hour Yoga Teacher Training in Bali | Advanced YTT | YogaGarhi";
        const description =
            "Yoga Alliance registered 300 hour yoga teacher training in Bali, near Ubud. 28 days, small groups, for 200-hour graduates. Advanced asana, pranayama and teaching. From $2,499.";
        return {
            metadataBase: new URL("https://www.yogagarhi.com"),
            title: {
                absolute: title,
            },
            description,
            alternates: {
                canonical: "https://www.yogagarhi.com/300-hour-yoga-teacher-training-in-bali",
                languages: getReviewedHreflang("/300-hour-yoga-teacher-training-in-bali"),
            },
            robots: {
                index: true,
                follow: true,
            },
            openGraph: {
                title,
                description,
                url: "https://www.yogagarhi.com/300-hour-yoga-teacher-training-in-bali",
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

    const title = messages.course300?.metaTitle || tx("meta", "300 Hour Yoga Teacher Training Bali – Advanced Immersion | YogaGarhi");
    const description =
        messages.course300?.metaDesc ||
        tx("meta", "28-day advanced 300-hour training near Ubud, Bali for RYT 200 graduates. Deepen teaching, philosophy & therapeutic yoga. Small groups of 8–10.");
    const url = `https://www.yogagarhi.com/${locale}/300-hour-yoga-teacher-training-in-bali`;

    return applyQualityGate({
        metadataBase: new URL("https://www.yogagarhi.com"),
        title: {
            absolute: title,
        },
        description,
        alternates: {
            canonical: url,
            languages: getReviewedHreflang("/300-hour-yoga-teacher-training-in-bali"),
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
    setRequestLocale(locale);
    const tx = idText(locale);

    const messages: any = await getMessages();
    const isEn = locale === "en";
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

    // Lifetime re-attendance applies to this course too. The shared card names the
    // 200-hour batches; on the English 300-hour page it names this course.
    const whyChooseSource = messages.home?.whyChoose || messages.whyChoose;
    const whyChoose = isEn && whyChooseSource
        ? {
            ...whyChooseSource,
            repeatCardDesc: String(whyChooseSource.repeatCardDesc ?? "").replace("200-hour batches", "300-hour batches"),
            repeatDesc: String(whyChooseSource.repeatDesc ?? "").replace("200-hour batches", "300-hour batches"),
        }
        : whyChooseSource;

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
        course300: messages.course300,
        course200: course200Shared,
        common: messages.common,
        dialogs: messages.dialogs,
        whyChoose,
        promo: messages.promo,
        faq: messages.faq,
        reviews: messages.reviews,
        home: homeTrimmed,
    };

    const course = courseData["300-hour"];
    const upcomingBatches = filterUpcomingBatches(BATCHES_300_HOUR);
    const pageUrl = locale === "en"
        ? "https://www.yogagarhi.com/300-hour-yoga-teacher-training-in-bali"
        : `https://www.yogagarhi.com/${locale}/300-hour-yoga-teacher-training-in-bali`;

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": isEn
            ? "300 Hour Yoga Teacher Training in Bali | Yogagarhi"
            : messages.course300?.metaTitle || tx("jsonld", "300 Hour Yoga Teacher Training in Bali | Yogagarhi"),
        "description": isEn
            ? "Join 300 Hour Yoga Teacher Training in Bali, an advanced Yoga Alliance registered course for dedicated practitioners who have already completed a 200 Hour YTT."
            : messages.course300?.metaDesc || tx("jsonld", "Join 300 Hour Yoga Teacher Training in Bali, an advanced Yoga Alliance registered course for dedicated practitioners who have already completed a 200 Hour YTT."),
        "image": "https://www.yogagarhi.com/og-image.jpg",
        "author": {
            "@type": "Organization",
            "name": "Yogagarhi"
        },
        "publisher": {
            "@type": "Organization",
            "name": "Yogagarhi",
            "logo": {
                "@type": "ImageObject",
                "url": "https://www.yogagarhi.com/logo.png"
            }
        },
        "datePublished": "2026-03-22",
        "dateModified": isEn ? "2026-12-05" : "2026-03-22"
    };

    const courseSchema = {
        "@context": "https://schema.org",
        "@type": "Course",
        "name": isEn
            ? "300 Hour Yoga Teacher Training in Bali"
            : messages.course300?.metaTitle || tx("jsonld", "300 Hour Yoga Teacher Training in Bali | Yogagarhi"),
        "description": isEn
            ? "Join 300 Hour Yoga Teacher Training in Bali, an advanced Yoga Alliance registered course for dedicated practitioners who have already completed a 200 Hour YTT."
            : messages.course300?.metaDesc || tx("jsonld", "Join 300 Hour Yoga Teacher Training in Bali, an advanced Yoga Alliance registered course for dedicated practitioners who have already completed a 200 Hour YTT."),
        "inLanguage": "en",
        "provider": {
            "@type": "Organization",
            "@id": "https://www.yogagarhi.com/#organization",
            "name": "YogaGarhi",
            "url": "https://www.yogagarhi.com"
        },
        "hasCourseInstance": filterUpcomingBatches(BATCHES_300_HOUR).map((batch) => ({
            "@type": "CourseInstance",
            "courseMode": "onsite",
            // Google's course info needs a workload or a schedule for each instance.
            "courseWorkload": "PT300H",
            "startDate": batch.startDate,
            "endDate": batch.endDate,
            "duration": "P28D",
            "location": {
                "@type": "Place",
                "name": "YogaGarhi Ashram",
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Gianyar",
                    "addressLocality": "Gianyar",
                    "addressRegion": "Bali",
                    "postalCode": "80515",
                    "addressCountry": "ID"
                },
                "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": -8.4982,
                    "longitude": 115.3051
                }
            }
        })),
        // The three residential packages shown in the fee table of the page.
        "offers": isEn
            ? [
                { name: "Triple Sharing Room", price: "2499" },
                { name: "Double Sharing Room", price: "2699" },
                { name: "Private Room", price: "3499" },
            ].map((room) => ({
                "@type": "Offer",
                "name": room.name,
                "price": room.price,
                "priceCurrency": "USD",
                // Google accepts Free, Partially Free, Subscription or Paid here.
                "category": "Paid",
                "availability": "https://schema.org/InStock",
                "url": pageUrl
            }))
            : {
                "@type": "Offer",
                "price": course.price.replace("$", "").replace(",", ""),
                "priceCurrency": "USD",
                "category": "Paid",
                "availability": "https://schema.org/InStock",
                "url": pageUrl
            },
        "educationalCredentialAwarded": isEn
            ? "300-Hour Yoga Teacher Training Certificate (Yoga Alliance RYS 300)"
            : tx("jsonld", "300-Hour Certificate of Completion from YogaGarhi"),
        // Plain text on purpose: a nested Course would need its own description, provider and offers.
        "coursePrerequisites": tx("jsonld", "200-Hour Yoga Teacher Training (RYT 200) certification required")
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
                "name": tx("jsonld", "300 Hour Yoga Teacher Training in Bali"),
                "item": pageUrl
            }
        ]
    };

    
    const eventSchemas = upcomingBatches.map((batch: any) => ({
        "@context": "https://schema.org",
        "@type": "Event",
        "name": tx("jsonld", "300 Hour Yoga Teacher Training Bali - {date}", { date: tx("course", batch.date) }),
        "startDate": batch.startDate,
        "endDate": batch.endDate,
        "eventStatus": "https://schema.org/EventScheduled",
        "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
        "location": {
            "@type": "Place",
            "name": tx("jsonld", "YogaGarhi Bali Campus"),
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "Banjar Dinas Petak Kaja",
                "addressLocality": "Gianyar",
                "addressRegion": "Bali",
                "postalCode": "80552",
                "addressCountry": "ID"
            }
        },
        "organizer": {
            "@type": "Organization",
            "name": "YogaGarhi",
            "url": "https://www.yogagarhi.com"
        },
        "offers": {
            "@type": "Offer",
            "price": "1999",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "url": pageUrl
        }
    }));
    
    // English: the same list the page shows (src/constants/faq300Bali.ts).
    const faqSchema = isEn
        ? {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": FAQ_300_BALI.map((faq) => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": faq.answer
                }
            }))
        }
        : {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [{
            "@type": "Question",
            "name": tx("jsonld", "Who can join the 300 hour YTTC?"),
            "acceptedAnswer": {
                "@type": "Answer",
                "text": tx("jsonld", "This 300 hour yoga teacher training course in Bali is for students who already hold a 200 hour yoga teacher training certificate (from Yoga Garhi or any other recognized school). It is best suited for teachers or serious practitioners who want to grow further in both practice and teaching.")
            }
        }, {
            "@type": "Question",
            "name": tx("jsonld", "How is the 300 hour course different from the 200 hour course?"),
            "acceptedAnswer": {
                "@type": "Answer",
                "text": tx("jsonld", "The 200 hour course gives you a strong foundation and basic teaching skills. The 300 hour course goes deeper into advanced asanas, pranayama, meditation, philosophy, sequencing, adjustments, and specialized topics. It focuses more on teaching experience, refinement, and personal transformation.")
            }
        }, {
            "@type": "Question",
            "name": tx("jsonld", "What will I learn in the 300 hours yttc in Bali?"),
            "acceptedAnswer": {
                "@type": "Answer",
                "text": tx("jsonld", "You will study advanced asana variations and biomechanics, deeper pranayama and meditation techniques, detailed yoga philosophy and texts, applied anatomy, intelligent class sequencing for different levels, hands-on adjustments and assists, teaching skills for workshops and retreats, and how to hold space for different kinds of students.")
            }
        }, {
            "@type": "Question",
            "name": tx("jsonld", "Can I join if I have not been teaching after my 200 hours?"),
            "acceptedAnswer": {
                "@type": "Answer",
                "text": tx("jsonld", "Yes. Even if you haven’t been actively teaching, you can still join, as long as you have a 200 hour certificate and some ongoing personal practice. The course will help you build or rebuild confidence and skills as a teacher.")
            }
        }, {
            "@type": "Question",
            "name": tx("jsonld", "Will there be exams or assessments?"),
            "acceptedAnswer": {
                "@type": "Answer",
                "text": tx("jsonld", "Yes. There will be practical teaching assessments and simple written or oral evaluations. These are used to check your understanding and skills, and to help you grow. Our teachers support you throughout and give constructive feedback.")
            }
        }, {
            "@type": "Question",
            "name": tx("jsonld", "What certification will I receive after the 300 hours?"),
            "acceptedAnswer": {
                "@type": "Answer",
                "text": tx("jsonld", "After completing all requirements, you will receive a 300 Hour Yoga Teacher Training certificate from Yoga Garhi. Combined with your 200 hours, this gives you a total of 500 hours of training, showing a higher level of education and experience.")
            }
        }]
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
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
                <Course300Hour
                    locale={locale}
                    initialBatches={upcomingBatches}
                    syllabusSlot={<CourseSyllabusDetails courseKey="300-hour" />}
                />
            </NextIntlClientProvider>
        </>
    );
}
