import { idText, withIdText } from "#id-text";
import { pickLocaleRecords } from "@/lib/locale-records/server";
import { LOCALE_RECORDS_KEY } from "@/lib/locale-records/types";
import { Metadata } from "next";
import { applyQualityGate, getReviewedHreflang } from "@/utils/seoQualityGate";
import Course200Hour from "@/components/pages/Course200Hour";
import CourseSyllabusDetails from "@/components/course200/CourseSyllabusDetails";
import {
    BaliWhyTrainSlot,
    BaliMidWorkshopsSupportScheduleSlot,
    BaliCarryTimelineAccomSlot,
    BaliLowerStaticSlot,
    BaliBottomStaticSlot,
} from "@/components/course200/Bali200StaticSlots";
import { courseData } from "@/constants/courses";
import { bali200, getBali200Batches, isSaleLive } from "@/config/bali200";
import { COURSE_200_FAQS } from "@/constants/course200Data";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";

/* English-only, easier-to-read copy of the two "YogaGarhi Difference" cards on this page.
   Other pages and locales keep the shared home.whyChoose text. */
const BALI200_EN_WHY_CHOOSE = {
    preTtcDesc:
        "Not sure if you are ready for a Yoga Teacher Training Course (TTC)? This program helps you find out. Most schools start on day one. We start weeks earlier, online and completely free.\n\nYou build a solid base before the course. So you arrive in Bali confident, grounded and stress-free.",
    postTtcDesc:
        "Most schools say goodbye on graduation day. We don't. For 12 months after your training, you join monthly live sessions with us. If you teach, you get feedback on your real classes. If you don't, you get guidance on your own practice. You also have a teacher to write to when you're stuck.\n\nThis is not a marketing idea. Students from our founder's past trainings still practice with him online, three, four, even five years after their course. We simply made it a promise.",
};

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

    if (locale !== "en") {
        const tx = idText(locale);
        const title = messages.course200?.metaTitle || tx("meta", "200 Hour Yoga Teacher Training Bali – 24 Days, from $999 | YogaGarhi");
        const description =
            messages.course200?.metaDesc ||
            tx("meta", "24-day Yoga Alliance RYT 200 course near Ubud, Bali. Small groups of 8–10, Hatha, Vinyasa & Ashtanga, 1-year mentorship. 5★ on Google. From $999.");
        const url = `https://www.yogagarhi.com/${locale}/200-hour-yoga-teacher-training-in-bali`;

        return applyQualityGate({
            metadataBase: new URL("https://www.yogagarhi.com"),
            title: {
                absolute: title,
            },
            description,
            robots: {
                index: true,
                follow: true,
            },
            alternates: {
                canonical: url,
                languages: getReviewedHreflang("/200-hour-yoga-teacher-training-in-bali"),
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
        }, locale, "/200-hour-yoga-teacher-training-in-bali");
    }

    // English page metadata
    const title = "200 Hour Yoga Teacher Training in Bali | Yoga Alliance RYT 200";
    const description =
        "Join our Yoga Alliance registered 200 hour yoga teacher training in Bali. Daily practice, expert instructors, lifetime support. Enroll now.";

    return {
        metadataBase: new URL("https://www.yogagarhi.com"),
        title: {
            absolute: title,
        },
        description,
        keywords: [
            "200 hour yoga teacher training in bali",
            "200 hour yoga TTC bali",
            "ryt 200 yoga teacher training bali",
            "yoga alliance 200 hour bali",
            "yoga teacher training bali 2027"
        ],
        alternates: {
            canonical: "https://www.yogagarhi.com/200-hour-yoga-teacher-training-in-bali",
            languages: getReviewedHreflang("/200-hour-yoga-teacher-training-in-bali"),
        },
        robots: {
            index: true,
            follow: true,
        },
        openGraph: {
            title,
            description,
            url: "https://www.yogagarhi.com/200-hour-yoga-teacher-training-in-bali",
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

/* =========================
   ISR REVALIDATION
========================= */
export const revalidate = 86400; // Revalidate daily (24h) to keep batch dates fresh

/* =========================
   PAGE
========================= */
export default async function Page({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);
    const tx = idText(locale);

    const messages: any = await getMessages();
    const courseClientMessages = {
        [LOCALE_RECORDS_KEY]: pickLocaleRecords(locale),
        course200: messages.course200,
        common: messages.common,
        dialogs: messages.dialogs,
        whyChoose: messages.home?.whyChoose || messages.whyChoose,
        promo: messages.promo,
        stickyContact: messages.stickyContact,
        switcher: messages.switcher,
        nav: messages.nav,
        navDropdown: messages.navDropdown,
        footer: messages.footer,
        faq: messages.faq,
        reviews: messages.reviews,
        home: locale === "en"
            ? {
                ...messages.home,
                whyChoose: { ...messages.home?.whyChoose, ...BALI200_EN_WHY_CHOOSE },
            }
            : messages.home,
    };

    const course = courseData["200-hour"];
    const initialBatches = getBali200Batches();
    const pageUrl = locale === "en"
        ? "https://www.yogagarhi.com/200-hour-yoga-teacher-training-in-bali"
        : `https://www.yogagarhi.com/${locale}/200-hour-yoga-teacher-training-in-bali`;

    const fullDescription = "Our 200 Hour Yoga Teacher Training in Bali is a full, beginner-to-intermediate level course for students who want to become confident yoga teachers or deeply understand yoga for their own life. Yoga Garhi is in Gianyar, only about 15 km from Ubud, so you enjoy a peaceful, green village setting close to nature with easy access to Bali’s main yoga and culture center. During the training, you practice asanas every day, learn correct alignment, study pranayama, meditation, yoga philosophy, anatomy, and full teaching methodology. Step by step, you build strength in your body, clarity in your mind, and the skills to guide safe and meaningful classes for others. Bali is one of the most loved places in the world for yoga, with rice fields, temples, daily prayers, and a gentle, spiritual feeling in the air. In Gianyar, you stay away from the crowded tourist areas but you can still visit Ubud’s cafes, markets, and healing centers in your free time. A typical day at Yoga Garhi starts with silence, pranayama, and meditation, followed by strong asana practice, then classes on philosophy or anatomy, and afternoon teaching practice or workshops. Evenings usually include gentle yoga, relaxation, chanting, or group sharing. This daily rhythm helps you live the yogic lifestyle, not just do yoga for one hour. Yoga Garhi is a heart-led school created by sincere yoga practitioners and teachers who truly live what they teach. We share yoga in a traditional yet simple way, using clear language and practical examples so you really understand. Our school in Gianyar has a calm, natural atmosphere with fresh air and village life around. We keep our groups small so every student gets personal guidance, alignment corrections, and support in their teaching practice. Our teachers are experienced and caring; they are patient with beginners, honest with feedback, and always open to questions. We believe yoga is not about perfect poses or performance. It is about awareness, kindness, balance, and connection with yourself and others. At Yoga Garhi, you will find discipline but also warmth, structure but also space to be yourself. Many students say our school feels like a home away from home where they feel safe to grow, release, and transform. By the end of your 200 hours, you will feel stronger, more centered, and ready to share yoga with others if you wish. If you are not ready for a full 200 hour course, or you prefer to study in parts, Yoga Garhi is also a great place for your 100 hour YTTC. Our 100 hour training offers the same peaceful location, small groups, and clear teaching in a shorter format. You can start with 100 hours to deepen your practice and sample training life.Then you can return later for another 100 hours.This will complete your 200-hour journey with teachers and a school you trust. Choosing Yoga Garhi—whether for 100 or 200 hours—means choosing a school that values authenticity, simplicity, and heart, and that truly cares about your growth as a practitioner and as a human being.";

    /* =========================
       ARTICLE SCHEMA
    ========================= */
    const isEn = locale === "en";
    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": isEn
            ? "200 Hour Yoga Teacher Training in Bali | Yogagarhi"
            : messages.course200?.metaTitle || tx("jsonld", "200 Hour Yoga Teacher Training in Bali | Yogagarhi"),
        "description": isEn
            ? "Join our residential 200 Hour Yoga Teacher Training in Bali, a Yoga Alliance RYT 200 course offering authentic yoga, asana, pranayama, and meditation."
            : messages.course200?.metaDesc || tx("jsonld", "Join our residential 200 Hour Yoga Teacher Training in Bali, a Yoga Alliance RYT 200 course offering authentic yoga, asana, pranayama, and meditation."),
        "inLanguage": isEn ? "en" : locale,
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
        "datePublished": "2026-03-13",
        "dateModified": "2026-03-13"
    };

    /* =========================
       COURSE SCHEMA
    ========================= */
    const courseSchema = {
        "@context": "https://schema.org",
        "@type": "Course",
        "name": locale === "it" ? "Corso di Formazione Insegnanti Yoga 200 Ore a Bali" : tx("jsonld", "200 Hour Yoga Teacher Training in Bali"),
        "description": locale === "it"
            ? "Corso residenziale intensivo di 24 giorni RYT 200 registrato presso Yoga Alliance a Gianyar, Bali, che comprende Hatha autentico, Vinyasa, Ashtanga, pranayama, meditazione, filosofia, anatomia e metodologia didattica."
            : tx("jsonld", "Comprehensive 24-day Yoga Alliance RYT 200 residential course in Gianyar, Bali covering authentic Hatha, Vinyasa, Ashtanga, pranayama, meditation, philosophy, anatomy, and teaching methodology."),
        "inLanguage": locale === "it" ? "it" : "en",
        "educationalCredentialAwarded": locale === "it"
            ? "Certificazione Yoga Alliance RYT 200"
            : tx("jsonld", "RYT 200 Yoga Alliance Certification"),
        "provider": {
            "@type": "Organization",
            "name": "YogaGarhi",
            "url": "https://www.yogagarhi.com"
        },
        "audience": {
            "@type": "Audience",
            "audienceType": locale === "it" ? "Praticanti di yoga da principianti a intermedi" : tx("jsonld", "Beginner to intermediate yoga practitioners")
        },
        "coursePrerequisites": locale === "it"
            ? "Pratica yoga di base consigliata ma non obbligatoria"
            : tx("jsonld", "Basic yoga practice recommended but not mandatory"),
        "hasCourseInstance": initialBatches.map((batch) => ({
            "@type": "CourseInstance",
            "courseMode": "onsite",
            "courseWorkload": "PT200H",
            "startDate": batch.startDate,
            "endDate": batch.endDate,
            "duration": "P24D",
            "location": {
                "@type": "Place",
                "name": "YogaGarhi Ashram",
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Ds Madangan Kaja, Desa Petak, Petak Kaja",
                    "addressLocality": "Gianyar",
                    "addressRegion": "Bali",
                    "postalCode": "80552",
                    "addressCountry": "Indonesia"
                },
                "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": -8.4982,
                    "longitude": 115.3051
                }
            }
        })),
        "offers": bali200.prices.map((pkg) => ({
            "@type": "Offer",
            "name": tx("jsonld", `${pkg.name} Package`),
            "price": (isSaleLive() ? pkg.sale : pkg.original).toString(),
            "priceCurrency": "USD",
            // Google accepts Free, Partially Free, Subscription or Paid here.
            "category": "Paid",
            "availability": "https://schema.org/InStock",
            "url": pageUrl
        }))
    };

    /* =========================
       FAQ SCHEMA
    ========================= */
    
    const eventSchemas = initialBatches.map((batch) => ({
        "@context": "https://schema.org",
        "@type": "Event",
        "name": locale === "it" ? `Corso Insegnanti Yoga 200 Ore Bali - ${batch.date}` : tx("jsonld", "200 Hour Yoga Teacher Training Bali - {date}", { date: tx("course", batch.date) }),
        "startDate": batch.startDate,
        "endDate": batch.endDate,
        "eventStatus": "https://schema.org/EventScheduled",
        "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
        "location": {
            "@type": "Place",
            "name": tx("jsonld", "YogaGarhi Bali Campus"),
            "address": {
                "@type": "PostalAddress",
                "streetAddress": "Ds Madangan Kaja, Desa Petak, Petak Kaja",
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
            "price": "999",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "url": pageUrl
        }
    }));
    
    const activeFaqs = (locale !== "en" && messages.course200?.faqs && Array.isArray(messages.course200.faqs) && messages.course200.faqs.length > 0)
        ? messages.course200.faqs
        : COURSE_200_FAQS;

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": activeFaqs.map((faq: any) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer,
            },
        })),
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
                "name": locale === "it" ? "Corso Insegnanti Yoga 200 Ore a Bali" : tx("jsonld", "200 Hour Yoga Teacher Training in Bali"),
                "item": pageUrl
            }
        ]
    };

    /* =========================
       LOCAL BUSINESS / PLACE SCHEMA
    ========================= */
    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": "https://www.yogagarhi.com/#school-bali",
        "name": "YogaGarhi Bali",
        "description": locale === "it"
            ? "Scuola residenziale per insegnanti di yoga registrata presso Yoga Alliance a Gianyar, Bali."
            : tx("jsonld", "Yoga Alliance registered residential Yoga Teacher Training School in Gianyar, Bali."),
        "image": "https://www.yogagarhi.com/logo.png",
        "url": pageUrl,
        "telephone": "+917895350563",
        "priceRange": "$$",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Ds Madangan Kaja, Desa Petak, Petak Kaja",
            "addressLocality": "Gianyar",
            "addressRegion": "Bali",
            "postalCode": "80552",
            "addressCountry": "ID"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": -8.4982,
            "longitude": 115.3051
        }
    };

    return (
        <>
            {/* Preload Hero image for instant browser scanner discovery on 200hr Course Page */}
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

            {/* Article Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(articleSchema),
                }}
            />

            
            {/* Event Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(eventSchemas),
                }}
            />
    
            {/* Course Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(courseSchema),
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

            {/* FAQ Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqSchema),
                }}
            />

            <NextIntlClientProvider locale={locale} messages={withIdText(courseClientMessages, locale)}>
                <Course200Hour
                    initialBatches={initialBatches}
                    syllabusSlot={<CourseSyllabusDetails courseKey="200-hour" />}
                    whyTrainSlot={<BaliWhyTrainSlot locale={locale} />}
                    midWorkshopsSupportScheduleSlot={<BaliMidWorkshopsSupportScheduleSlot locale={locale} />}
                    midCarryTimelineAccomSlot={<BaliCarryTimelineAccomSlot locale={locale} />}
                    lowerStaticSlot={<BaliLowerStaticSlot locale={locale} />}
                    bottomStaticSlot={<BaliBottomStaticSlot locale={locale} />}
                />
            </NextIntlClientProvider>
        </>
    );
}
