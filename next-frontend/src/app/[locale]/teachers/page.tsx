import { withIdText, idText } from "#id-text";
import { Metadata } from "next";
import AboutTeachers from "@/components/pages/AboutTeachers";
import { applyQualityGate, getReviewedHreflang } from "@/utils/seoQualityGate";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";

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

    const title = locale === "en" ? "Our Teachers - Experienced Yoga Masters" : (messages.teachers?.metaTitle || "Our Teachers - Experienced Yoga Masters");
    const description = locale === "en" ? "Meet our experienced yoga teachers at YogaGarhi. Learn from Yogacharya Sachin and our expert faculty with decades of combined teaching experience." : (messages.teachers?.metaDesc || "Meet our experienced yoga teachers at YogaGarhi. Learn from Yogacharya Sachin and our expert faculty with decades of combined teaching experience.");
    const url = locale === "en" ? "https://www.yogagarhi.com/teachers" : `https://www.yogagarhi.com/${locale}/teachers`;

    const metadata: Metadata = {
        metadataBase: new URL("https://www.yogagarhi.com"),
        title: {
            absolute: `${title} | YogaGarhi`,
        },
        description,
        keywords: idText(locale)("meta", "yoga teachers Bali, yoga masters, YogaGarhi instructors, Sachin Ji, yoga teacher training faculty"),
        alternates: {
            canonical: url,
            languages: getReviewedHreflang("/teachers"),
        },
        openGraph: {
            title,
            description,
            url,
            type: "website",
        },
    };

    return locale === "en" ? metadata : applyQualityGate(metadata, locale);
}

export const revalidate = 86400;

export default async function AboutTeachersPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    setRequestLocale(locale);

    const messages: any = await getMessages();
    const clientMessages = {
        teachers: messages.teachers,
        common: messages.common,
        nav: messages.nav,
        dialogs: messages.dialogs,
        home: {
            ready: messages.home?.ready,
            dosha: messages.home?.dosha,
            webinar: messages.home?.webinar,
            support: messages.home?.support,
        },
    };

    const tx = idText(locale);
    const teachersListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": tx("jsonld", "YogaGarhi Teaching Faculty & Yoga Masters"),
        "description": tx("jsonld", "Experienced Yoga Masters and Himalayan Lineage Teachers at YogaGarhi."),
        "itemListElement": [
            {
                "@type": "Person",
                "position": 1,
                "name": "Yogacharya Sachin",
                "jobTitle": tx("jsonld", "Founder & Lead Yoga Master"),
                "worksFor": {
                    "@type": "EducationalOrganization",
                    "name": "YogaGarhi",
                    "url": "https://www.yogagarhi.com"
                },
                "image": "https://res.cloudinary.com/dngsqdwbb/image/upload/f_auto,q_auto/yogagarhi/assets/founder-image.png",
                "description": tx("jsonld", "Born in the foothills of the Himalayas, Yogacharya Sachin has dedicated over 15 years to authentic Hatha, Ashtanga, Pranayama, and Yogic Philosophy sadhana. E-RYT 500 accredited."),
                "knowsAbout": [
                    tx("jsonld", "Traditional Hatha Yoga"),
                    "Ashtanga Vinyasa",
                    "Pranayama",
                    tx("jsonld", "Yoga Philosophy"),
                    tx("jsonld", "Alignment & Adjustment")
                ],
                "hasCredential": {
                    "@type": "EducationalOccupationalCredential",
                    "credentialCategory": "degree",
                    "name": tx("jsonld", "E-RYT 500, Master in Yoga")
                }
            },
            {
                "@type": "Person",
                "position": 2,
                "name": "Chanda Ji",
                "jobTitle": tx("jsonld", "Co-Founder & Senior Master"),
                "worksFor": {
                    "@type": "EducationalOrganization",
                    "name": "YogaGarhi",
                    "url": "https://www.yogagarhi.com"
                },
                "image": "https://res.cloudinary.com/dngsqdwbb/image/upload/f_auto,q_auto/yogagarhi/assets/chanda-ji-hd.png",
                "description": tx("jsonld", "Over 40 years of sadhana in traditional Hatha, Bhakti, and Kriya Yoga traditions with 15+ years of international teaching."),
                "knowsAbout": [
                    "Hatha Yoga",
                    "Bhakti Yoga",
                    "Kriya Yoga",
                    tx("jsonld", "Vedic Mantra & Meditation")
                ]
            },
            {
                "@type": "Person",
                "position": 3,
                "name": "Rahul Ji",
                "jobTitle": tx("jsonld", "Senior Teacher - Vinyasa & Methodology"),
                "worksFor": {
                    "@type": "EducationalOrganization",
                    "name": "YogaGarhi",
                    "url": "https://www.yogagarhi.com"
                },
                "image": "https://res.cloudinary.com/dngsqdwbb/image/upload/f_auto,q_auto/yogagarhi/assets/rahul-ji-hd.png",
                "description": tx("jsonld", "Specialist in Vinyasa Flow, intelligent sequencing, and teacher practicum with over 7 years of teaching experience across Mysore and Rishikesh."),
                "knowsAbout": [
                    tx("jsonld", "Vinyasa Flow Sequencing"),
                    tx("jsonld", "Teaching Methodology"),
                    tx("jsonld", "Mindful Alignment")
                ]
            },
            {
                "@type": "Person",
                "position": 4,
                "name": "Rohit Ji",
                "jobTitle": tx("jsonld", "Senior Teacher - Hatha & Pranayama"),
                "worksFor": {
                    "@type": "EducationalOrganization",
                    "name": "YogaGarhi",
                    "url": "https://www.yogagarhi.com"
                },
                "image": "https://res.cloudinary.com/dngsqdwbb/image/upload/f_auto,q_auto/yogagarhi/assets/rohit-ji-hd.png",
                "description": tx("jsonld", "Over 10 years of teaching traditional Hatha yoga and classical breathwork techniques rooted in Rishikesh lineage."),
                "knowsAbout": [
                    tx("jsonld", "Classical Hatha Yoga"),
                    tx("jsonld", "Advanced Pranayama"),
                    tx("jsonld", "Shatkarmas & Kriyas")
                ]
            },
            {
                "@type": "Person",
                "position": 5,
                "name": "Abhishek Ji",
                "jobTitle": tx("jsonld", "Teacher - Alignment & Safe Practice"),
                "worksFor": {
                    "@type": "EducationalOrganization",
                    "name": "YogaGarhi",
                    "url": "https://www.yogagarhi.com"
                },
                "image": "https://res.cloudinary.com/dngsqdwbb/image/upload/f_auto,q_auto/yogagarhi/assets/abhishek-ji-hd.png",
                "description": tx("jsonld", "Bachelor in Yoga and 500-hour TTC certified instructor specializing in biomechanics, posture correction, and injury prevention."),
                "knowsAbout": [
                    tx("jsonld", "Anatomical Alignment"),
                    tx("jsonld", "Injury Prevention"),
                    tx("jsonld", "Functional Movement")
                ],
                "hasCredential": {
                    "@type": "EducationalOccupationalCredential",
                    "credentialCategory": "degree",
                    "name": tx("jsonld", "Bachelor's Degree in Yoga, 500-Hour YTTC")
                }
            },
            {
                "@type": "Person",
                "position": 6,
                "name": "Ankit Ji",
                "jobTitle": tx("jsonld", "Teacher - Ashtanga Flow & Yogic Science"),
                "worksFor": {
                    "@type": "EducationalOrganization",
                    "name": "YogaGarhi",
                    "url": "https://www.yogagarhi.com"
                },
                "image": "https://res.cloudinary.com/dngsqdwbb/image/upload/f_auto,q_auto/yogagarhi/assets/ankit-ji-hd.png",
                "description": tx("jsonld", "Born in Devprayag and raised in Rishikesh, holding a Master's degree in Yogic Science and 500-Hour Yoga Alliance certification."),
                "knowsAbout": [
                    tx("jsonld", "Ashtanga Primary Series"),
                    tx("jsonld", "Yogic Science"),
                    tx("jsonld", "Dynamic Sequencing")
                ],
                "hasCredential": {
                    "@type": "EducationalOccupationalCredential",
                    "credentialCategory": "degree",
                    "name": tx("jsonld", "Master's Degree in Yogic Science, RYT 500")
                }
            }
        ]
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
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
                                "name": tx("jsonld", "Our Teachers"),
                                "item": "https://www.yogagarhi.com/teachers"
                            }
                        ]
                    })
                }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(teachersListSchema)
                }}
            />
            <NextIntlClientProvider locale={locale} messages={withIdText(clientMessages, locale)}>
                <AboutTeachers />
            </NextIntlClientProvider>
        </>
    );
}
