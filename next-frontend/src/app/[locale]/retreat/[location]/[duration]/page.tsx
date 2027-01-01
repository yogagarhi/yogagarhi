import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRetreat, RETREATS_DATA } from "@/constants/retreats";
import { RETREAT_DETAIL_METADATA } from "@/constants/retreatMetadataTranslations";
import { withRishikesh14En } from "@/constants/retreatRishikesh14En";
import RetreatDetail from "@/components/pages/RetreatDetail";
import { applyQualityGate, getReviewedHreflang } from "@/utils/seoQualityGate";
import { setRequestLocale } from "next-intl/server";
import { idText } from "#id-text";

interface Props {
  params: Promise<{
    locale?: string;
    location: string;
    duration: string;
  }>;
}

export async function generateStaticParams() {
  const params: { location: string; duration: string }[] = [];

  Object.values(RETREATS_DATA).forEach((retreat) => {
    params.push({
      location: retreat.locationKey,
      duration: retreat.slug,
    });
  });

  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, location, duration } = await params;
  const baseRetreat = getRetreat(location, duration);

  if (!baseRetreat) {
    return {
      title: "Retreat Not Found | YogaGarhi",
      description: "Discover transformative yoga retreats in Bali, Rishikesh, and Varkala with YogaGarhi.",
    };
  }

  const retreat = withRishikesh14En(baseRetreat, locale);
  const isEn = !locale || locale === "en";
  const retreatKey = `${retreat.locationKey}-${retreat.slug}`;
  const metaItem = (isEn || !RETREAT_DETAIL_METADATA[locale || "en"]?.[retreatKey])
    ? { title: retreat.seoTitle, description: retreat.seoDescription }
    : RETREAT_DETAIL_METADATA[locale || "en"][retreatKey];

  const tx = idText(locale || "en");
  const pageTitle = metaItem.title;
  const pageDescription = metaItem.description;

  const canonicalUrl = isEn
    ? `https://www.yogagarhi.com/retreat/${retreat.locationKey}/${retreat.slug}`
    : `https://www.yogagarhi.com/${locale}/retreat/${retreat.locationKey}/${retreat.slug}`;

  const baseMeta: Metadata = {
    metadataBase: new URL("https://www.yogagarhi.com"),
    title: {
      absolute: pageTitle,
    },
    description: pageDescription,
    keywords: retreat.keywords.map((k) => tx("meta", k)),
    alternates: {
      canonical: canonicalUrl,
      languages: getReviewedHreflang(`/retreat/${retreat.locationKey}/${retreat.slug}`),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonicalUrl,
      type: "website",
      siteName: "YogaGarhi",
      images: [
        {
          url: retreat.heroImage,
          width: 1200,
          height: 630,
          alt: tx("meta", retreat.heroImageAlt),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [retreat.heroImage],
      creator: "@YogaGarhi",
    },
  };

  return isEn ? baseMeta : applyQualityGate(baseMeta, locale);
}

export default async function RetreatDetailPage({ params }: Props) {
  const { locale, location, duration } = await params;
  const currentLocale = locale || "en";
  setRequestLocale(currentLocale);

  const retreat = getRetreat(location, duration);

  if (!retreat) {
    notFound();
  }

  let messages: any = {};
  if (currentLocale !== "en") {
    try {
      messages = (await import(`@/messages/${currentLocale}.json`)).default.retreatDetail || {};
    } catch (e) {}
  }

  return <RetreatDetail retreat={retreat} locale={currentLocale} messages={messages} />;
}
