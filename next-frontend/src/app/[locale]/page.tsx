import { withIdText, idText } from "#id-text";
import { Metadata } from "next";

export const revalidate = 86400;
import Index from "@/components/pages/Index";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { applyQualityGate, getReviewedHreflang } from "@/utils/seoQualityGate";
import { routing } from "@/i18n/routing";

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

  if (locale === "en") {
    const title = "Yoga Teacher Training in Bali, Rishikesh & Varkala | YogaGarhi";
    const description =
      "Yoga Alliance registered 100, 200 & 300 Hour Yoga Teacher Training in Bali, Rishikesh & Varkala. Authentic Himalayan lineage, small batches 8–10, 1-year mentorship.";
    return {
      metadataBase: new URL("https://www.yogagarhi.com"),
      title: {
        absolute: title,
      },
      description,
      keywords:
        "yoga teacher training Bali, YTTC Ubud, 200 hour yoga certification, yoga alliance registered, yoga retreat Bali, yoga school Indonesia, RYT 200, yoga ashram Bali, meditation training, pranayama course, YogaGarhi",
      alternates: {
        canonical: "https://www.yogagarhi.com",
        languages: getReviewedHreflang(""),
      },
      openGraph: {
        title,
        description,
        url: "https://www.yogagarhi.com",
        type: "website",
        images: [
          {
            url: "/opengraph-image",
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
        images: ["/opengraph-image"],
      },
    };
  }

  const title = messages.home?.metaTitle || "Yoga Teacher Training in Bali, Rishikesh & Varkala | YogaGarhi";
  const description =
    messages.home?.metaDesc ||
    "Yoga Alliance registered 100, 200 & 300 Hour Yoga Teacher Training in Bali, Rishikesh & Varkala. Authentic Himalayan lineage, small batches 8–10, 1-year mentorship.";

  return applyQualityGate({
    metadataBase: new URL("https://www.yogagarhi.com"),
    title: {
      absolute: title,
    },
    description,
    keywords: idText(locale)("meta", "yoga teacher training Bali, YTTC Ubud, 200 hour yoga certification, yoga alliance registered, yoga retreat Bali, yoga school Indonesia, RYT 200, yoga ashram Bali, meditation training, pranayama course, YogaGarhi"),
    alternates: {
      canonical: `https://www.yogagarhi.com/${locale}`,
      languages: getReviewedHreflang(""),
    },
    openGraph: {
      title,
      description,
      url: `https://www.yogagarhi.com/${locale}`,
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: title,
        }
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  }, locale);
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages: any = await getMessages();
  const pageMessages = {
    home: {
      hero: messages.home?.hero,
      courses: messages.home?.courses,
      gallery: messages.home?.gallery,
      faq: messages.home?.faq,
      ready: messages.home?.ready,
      dosha: messages.home?.dosha,
      webinar: messages.home?.webinar,
      support: messages.home?.support,
    },
    yogicEnergy: messages.yogicEnergy,
    promo: messages.promo,
    common: messages.common,
    dialogs: messages.dialogs,
    stickyContact: messages.stickyContact,
    switcher: messages.switcher,
    nav: messages.nav,
    navDropdown: messages.navDropdown,
  };

  const tx = idText(locale);
  const homeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": tx("jsonld", "Is YogaGarhi registered with Yoga Alliance?"),
        "acceptedAnswer": {
          "@type": "Answer",
          "text": tx("jsonld", "Yes, YogaGarhi is a Registered Yoga School (RYS 200) with Yoga Alliance. Upon successful completion of our courses, you receive an internationally recognized certificate to register as an RYT.")
        }
      },
      {
        "@type": "Question",
        "name": tx("jsonld", "Can beginners join the 200 Hour Yoga Teacher Training?"),
        "acceptedAnswer": {
          "@type": "Answer",
          "text": tx("jsonld", "Yes, our 200-hour YTTC is designed for beginner to intermediate practitioners. We provide pre-training preparation and teach foundational asana, alignment, and philosophy from the ground up.")
        }
      },
      {
        "@type": "Question",
        "name": tx("jsonld", "Where are YogaGarhi ashrams located?"),
        "acceptedAnswer": {
          "@type": "Answer",
          "text": tx("jsonld", "Our primary ashrams and training centers are located in Gianyar / Ubud (Bali, Indonesia) and Tapovan / Laxman Jhula (Rishikesh, India).")
        }
      },
      {
        "@type": "Question",
        "name": tx("jsonld", "What yoga styles are taught during the teacher training?"),
        "acceptedAnswer": {
          "@type": "Answer",
          "text": tx("jsonld", "We specialize in authentic Multi-Style training including Traditional Classical Hatha, Ashtanga Vinyasa Primary Series, Iyengar-informed Alignment with Props, Pranayama, and Meditation.")
        }
      }
    ]
  };

  const homeVideoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": tx("jsonld", "Yoga Teacher Training Student Experience & Review at YogaGarhi Bali"),
    "description": tx("jsonld", "Watch graduates share their authentic transformation and training experience at YogaGarhi Ashram in Ubud, Bali."),
    "thumbnailUrl": "https://img.youtube.com/vi/aM3Qx1fHk88/hqdefault.jpg",
    "uploadDate": "2025-01-15",
    "contentUrl": "https://www.youtube.com/watch?v=aM3Qx1fHk88",
    "embedUrl": "https://www.youtube.com/embed/aM3Qx1fHk88"
  };

  const homeOrganizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "YogaGarhi",
    "url": "https://www.yogagarhi.com",
    "logo": "https://www.yogagarhi.com/favicon.png",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Banjar Dinas Petak Kaja",
      "addressLocality": "Gianyar",
      "addressRegion": "Bali",
      "postalCode": "80552",
      "addressCountry": "ID"
    },
    "sameAs": [
      "https://www.instagram.com/yogagarhi",
      "https://www.facebook.com/yogagarhi",
      "https://www.youtube.com/@yogagarhi"
    ]
  };

  return (
    <>
      {/* Preload Hero image for instant browser scanner discovery on Homepage */}
      <link
        rel="preload"
        as="image"
        type="image/avif"
        href="/images/hero/hero-mobile-crop-420.avif"
        imageSrcSet="/images/hero/hero-mobile-crop-360.avif 360w, /images/hero/hero-mobile-crop-420.avif 420w"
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeOrganizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeVideoSchema) }}
      />
      <NextIntlClientProvider locale={locale} messages={withIdText(pageMessages, locale)}>
        <Index />
      </NextIntlClientProvider>
    </>
  );
}
