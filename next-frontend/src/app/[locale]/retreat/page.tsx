import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { RETREAT_LOCATIONS, RETREATS_DATA } from "@/constants/retreats";
import { withRishikeshEn } from "@/constants/retreatRishikeshEn";
import { SHOW_COMPARE_PRICE } from "@/config/pricingConfig";
import { applyQualityGate, getReviewedHreflang } from "@/utils/seoQualityGate";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { idText } from "#id-text";

interface Props {
  params: Promise<{
    locale: string;
  }>;
}

export function getLocalizedLocationName(locKey: string, locName: string, locale: string): string {
  if (locKey === 'varkala') {
    switch (locale) {
      case 'ru': return 'Варкала';
      case 'ja': return 'ヴァルカラ';
      case 'ko': return '바르칼라';
      case 'zh': return '瓦尔卡拉';
      default: return 'Varkala';
    }
  }
  return locName;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  if (locale === "en") {
    const enTitle = "Yoga Retreats in Bali, Rishikesh & Varkala | YogaGarhi";
    const enDesc = "Rejuvenate with 3, 7 and 14-day yoga retreats in Ubud Bali, Rishikesh and Varkala beach. Daily yoga, sound healing and organic meals. Book now!";
    return {
      metadataBase: new URL("https://www.yogagarhi.com"),
      title: {
        absolute: enTitle,
      },
      description: enDesc,
      alternates: {
        canonical: "https://www.yogagarhi.com/retreat",
        languages: getReviewedHreflang("/retreat"),
      },
      openGraph: {
        title: enTitle,
        description: enDesc,
        url: "https://www.yogagarhi.com/retreat",
        type: "website",
        siteName: "YogaGarhi",
      },
      twitter: {
        card: "summary_large_image",
        title: enTitle,
        description: enDesc,
      },
    };
  }

  let messages: any;
  try {
    messages = (await import(`@/messages/${locale}.json`)).default;
  } catch (e) {
    messages = (await import(`@/messages/en.json`)).default;
  }

  const title = messages.retreatHub?.metaTitle || "Yoga Retreats in Bali, Rishikesh & Varkala | YogaGarhi";
  const description = messages.retreatHub?.metaDesc || "Rejuvenate with 3, 7 and 14-day yoga retreats in Ubud Bali, Rishikesh and Varkala beach. Daily yoga, sound healing and organic meals. Book now!";
  const url = `https://www.yogagarhi.com/${locale}/retreat`;

  return applyQualityGate({
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: url,
      languages: getReviewedHreflang("/retreat"),
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: "YogaGarhi",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  }, locale, "/retreat");
}

export default async function RetreatsHubPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const isEn = locale === "en";
  const t = await getTranslations({ locale, namespace: "retreatHub" });
  let messages: any = {};
  if (!isEn) {
    try {
      messages = (await import(`@/messages/${locale}.json`)).default;
    } catch (e) {}
  }
  const locations = Object.values(RETREAT_LOCATIONS);
  const tx = idText(locale);

  const homeUrl = isEn ? "https://www.yogagarhi.com" : `https://www.yogagarhi.com/${locale}`;
  const retreatUrl = isEn ? "https://www.yogagarhi.com/retreat" : `https://www.yogagarhi.com/${locale}/retreat`;
  const breadcrumbHomeLabel = (!isEn && t.has("breadcrumbHome")) ? t("breadcrumbHome") : "Home";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": breadcrumbHomeLabel,
        "item": homeUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": isEn ? "Yoga Retreats" : t("retreatsHeading"),
        "item": retreatUrl
      }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": isEn ? "What durations are available for YogaGarhi yoga retreats?" : t("faqQ1"),
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn 
            ? "We offer 3-day weekend resets, 7-day rejuvenation retreats, and 14-day deep healing wellness holidays across Ubud Bali, Rishikesh, and Varkala."
            : t("faqA1")
        }
      },
      {
        "@type": "Question",
        "name": isEn ? "Are retreats suitable for complete beginners?" : t("faqQ2"),
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? "Yes, our retreats are designed for all levels from beginners to regular practitioners looking to rest, rejuvenate, and experience authentic yoga."
            : t("faqA2")
        }
      },
      {
        "@type": "Question",
        "name": isEn ? "What is included in the retreat packages?" : t("faqQ3"),
        "acceptedAnswer": {
          "@type": "Answer",
          "text": isEn
            ? "All packages include daily multi-style yoga, meditation, Balinese or Ayurvedic massages, 3 organic vegetarian/vegan meals daily, cultural excursions, and comfortable accommodation."
            : t("faqA3")
        }
      }
    ]
  };

  return (
    <Layout>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero Header */}
      <header className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-secondary/60 via-background to-background text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center justify-center gap-2 text-xs md:text-sm text-muted-foreground">
              <li>
                <Link href={isEn ? "/" : `/${locale}`} prefetch={false} className="hover:text-primary transition-colors">
                  {breadcrumbHomeLabel}
                </Link>
              </li>
              <li>/</li>
              <li className="text-foreground font-semibold" aria-current="page">
                {isEn ? "Yoga Retreats" : t("retreatsHeading")}
              </li>
            </ol>
          </nav>

          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-6">
            {isEn ? "✦ Sacred Wellness Sanctuaries" : t("badge")}
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold text-foreground leading-[1.15] mb-6">
            {isEn ? "Transformative Yoga Retreats" : t("heroHeading")}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
            {isEn 
              ? "Escape the ordinary and immerse in healing practices, Sattvic nutrition, and spiritual nature across our three handpicked destinations in Bali, Rishikesh, and Varkala."
              : t("heroSub")
            }
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {locations.map((loc) => {
              const displayName = getLocalizedLocationName(loc.key, loc.name, locale);
              return (
                <a
                  key={loc.key}
                  href={`#${loc.key}`}
                  className="px-5 py-2 rounded-full border border-border bg-card text-foreground text-sm font-semibold hover:border-primary hover:text-primary transition-colors"
                >
                  {isEn ? `${loc.name} Packages ↓` : `${displayName} ${t("packagesDown")}`}
                </a>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content: Destinations & Packages */}
      <main className="py-12 bg-background space-y-24">
        {locations.map((loc) => {
          const retreats = Object.values(RETREATS_DATA).filter(
            (r) => r.locationKey === loc.key
          );
          const displayName = getLocalizedLocationName(loc.key, loc.name, locale);

          return (
            <section key={loc.key} id={loc.key} className="container mx-auto px-4 max-w-6xl scroll-mt-28">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-border/60 gap-4">
                <div>
                  <span className="text-xs uppercase font-bold tracking-widest text-primary">
                    {isEn ? "Destination" : t("destination")}
                  </span>
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-1">
                    {isEn ? `${loc.name} Yoga Retreats` : `${displayName} ${t("retreatsHeading")}`}
                  </h2>
                  <p className="text-muted-foreground text-sm md:text-base mt-1">
                    {tx("retreat", loc.description)}
                  </p>
                </div>
                <Button asChild variant="outline" className="rounded-full w-fit">
                  <Link href={isEn ? `/retreat/${loc.key}` : `/${locale}/retreat/${loc.key}`}>
                    {isEn ? `Explore All ${loc.name} Packages` : t("exploreAll", { loc: displayName })}
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </Button>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {retreats.map((retreat) => {
                  const retreatKey = `${retreat.locationKey}-${retreat.slug}`;
                  const pkg = !isEn && messages?.retreatDetail?.packages ? messages.retreatDetail.packages[retreatKey] : null;
                  // The 14-day card shows the same English text as its page.
                  const cardRetreat = retreat.slug === "14-days" ? withRishikeshEn(retreat, locale) : retreat;
                  const cardTitle = (!isEn && pkg?.title) ? pkg.title : cardRetreat.title;
                  const cardBadge = (!isEn && pkg?.badge) ? pkg.badge : retreat.badge;
                  const cardTagline = (!isEn && pkg?.tagline) ? pkg.tagline : cardRetreat.tagline;
                  const cardHeroAlt = (!isEn && pkg?.heroImageAlt) ? pkg.heroImageAlt : cardRetreat.heroImageAlt;
                  const cardHighlights = (!isEn && pkg?.included && pkg.included.length > 0) ? pkg.included.slice(0, 3) : cardRetreat.highlights.slice(0, 3);
                  return (
                  <div
                    key={retreat.slug}
                    className="rounded-3xl bg-card border border-border/70 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="relative h-56 overflow-hidden">
                        <Image
                          src={retreat.heroImage}
                          alt={cardHeroAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-white text-xs font-semibold rounded-full">
                            {isEn 
                              ? `${retreat.durationDays} Days / ${retreat.durationNights} Nights`
                              : t("daysNights", { days: retreat.durationDays, nights: retreat.durationNights })
                            }
                          </span>
                        </div>
                        {SHOW_COMPARE_PRICE && (
                          <div className="absolute top-4 right-4">
                            <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full shadow-sm">
                              {isEn ? `Save ${retreat.earlyBirdSaving}` : t("save", { amount: retreat.earlyBirdSaving })}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="p-6">
                        <span className="text-xs uppercase font-bold tracking-wider text-primary">
                          {cardBadge}
                        </span>
                        <h3 className="font-heading font-bold text-xl text-foreground mt-1 mb-2">
                          {cardTitle}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                          {cardTagline}
                        </p>
                        <div className="space-y-2 mb-6">
                          {cardHighlights.map((h: string, i: number) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-foreground/80">
                              <Check className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                              <span className="line-clamp-1">{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0 border-t border-border/40 mt-auto flex items-center justify-between">
                      <div>
                        <span className="text-xs text-muted-foreground">{isEn ? "From" : t("from")}</span>
                        <p className="font-heading font-bold text-xl text-primary">{retreat.priceShared}</p>
                      </div>
                      <Button asChild className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground">
                        <Link href={isEn ? `/retreat/${loc.key}/${retreat.slug}` : `/${locale}/retreat/${loc.key}/${retreat.slug}`}>
                          {isEn ? "View Package" : t("viewPackage")}
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>
    </Layout>
  );
}
