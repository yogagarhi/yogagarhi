import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Check,
  X,
  ShieldCheck,
  Heart,
  Users,
  Utensils,
  Home,
  MessageSquare,
  ArrowRight,
  Sun,
  Flame,
  Award,
  Waves,
  Palmtree,
  Phone,
  CheckCircle2,
  Info,
  Coffee,
  Bed,
  Compass
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import { RetreatPackage, RETREAT_LOCATIONS, DEFAULT_RESCHEDULE_POLICY } from "@/constants/retreats";
import { rishikeshPageEn, withRishikeshEn } from "@/constants/retreatRishikeshEn";
import RetreatActionButton from "@/components/retreat/RetreatActionButton";
import RetreatScheduleTabs from "@/components/retreat/RetreatScheduleTabs";
import RetreatFAQAccordion from "@/components/retreat/RetreatFAQAccordion";
import { getCloudinaryUrl } from "@/utils/cloudinary";
import { RETREAT_EXTRA_UI } from "@/constants/courseSectionsTranslations";
import { getRetreatUI, getLocalizedRoomFeature, getLocalizedRoomType, getLocalizedScheduleActivity } from "@/constants/retreatUiTranslations";
import { SHOW_COMPARE_PRICE } from "@/config/pricingConfig";
import { whatsappLink } from "@/config/contactConfig";
import { idText } from "#id-text";

interface RetreatDetailProps {
  retreat: RetreatPackage;
  locale?: string;
  messages?: any;
}

function getLocalizedLocName(locKey: string, locName: string, locale: string) {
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

// Teacher profiles for the retreat faculty section
const RETREAT_TEACHERS = [
  {
    name: "Yogacharya Sachin",
    role: "Founder & Spiritual Director",
    credentials: "E-RYT 500 • Master in Yogic Science",
    image: getCloudinaryUrl("founder-image.png") || "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=600&q=80",
    specialties: ["Hatha Yoga", "Ashtanga Flow", "Yoga Philosophy"],
    bio: "With over 12 years of Himalayan sadhana, Sachin Ji bridges ancient Vedic techniques with modern mindfulness, guiding thousands of international practitioners to profound awakening."
  },
  {
    name: "Chanda Ji",
    role: "Co-Founder & Lead Mentor",
    credentials: "Bhakti & Kriya Yoga Lineage",
    image: getCloudinaryUrl("chanda-ji-hd.png") || "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80",
    specialties: ["Hatha Yoga", "Bhakti Yoga", "Kriya & Breath"],
    bio: "Born into a traditional yogic family, Chanda Ji spent over four decades practicing deep sadhana, inspiring students through gentle alignment, mudras, and devotion."
  },
  {
    name: "Rahul Ji",
    role: "Senior Vinyasa Master",
    credentials: "E-RYT 500 • Alignment Specialist",
    image: getCloudinaryUrl("rahul-ji-hd.png") || "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=600&q=80",
    specialties: ["Vinyasa Flow", "Alignment", "Sequencing"],
    bio: "Known for his fluid sequencing and anatomical precision, Rahul Ji brings vibrant energy to morning flows, making advanced asanas joyful and safe."
  },
  {
    name: "Rohit Ji",
    role: "Pranayama & Meditation Guru",
    credentials: "Traditional Hatha Yogic Scholar",
    image: getCloudinaryUrl("rohit-ji-hd.png") || "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=600&q=80",
    specialties: ["Pranayama", "Yoga Nidra", "Shatkarma"],
    bio: "Trained at sacred ashrams along the Ganges, Rohit Ji teaches subtle breath mechanics and deep somatic release that melt nervous tension."
  }
];

// Campus gallery images
const CAMPUS_GALLERY = [
  {
    url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
    title: "Sanctuary Swimming Pool",
    desc: "Open daily 10:00 AM – 8:00 PM amidst jungle greenery"
  },
  {
    url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
    title: "Open-Air Bamboo Yoga Shala",
    desc: "High ceilings and natural airflow facing Ubud palms"
  },
  {
    url: getCloudinaryUrl("private-bedroom-1.png") || "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
    title: "Deluxe Private Garden Suite",
    desc: "Plush king bed, silent air conditioning & terrace"
  },
  {
    url: getCloudinaryUrl("double-bedroom-1.png") || "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80",
    title: "Twin Shared Room Comfort",
    desc: "Spacious layout with two separate beds & ensuite bath"
  },
  {
    url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    title: "Ahimsa Plant-Based Dining",
    desc: "Three daily fresh, organic vegan and vegetarian feasts"
  },
  {
    url: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=800&q=80",
    title: "Sound Healing & Meditation",
    desc: "Tibetan singing bowls and sacred vibration therapy"
  }
];

export default function RetreatDetail({ retreat: baseRetreat, locale = "en", messages = {} }: RetreatDetailProps) {
  const currentLocale = locale || "en";
  const isEn = currentLocale === "en";
  // The English Rishikesh pages have their own text; null on every other retreat page.
  const rishikeshEn = rishikeshPageEn(baseRetreat, currentLocale);
  const retreat = withRishikeshEn(baseRetreat, currentLocale);
  // Locale-specific retreat texts: used when the locale's messages have them, English otherwise.
  const isId = !isEn;
  const displayName = getLocalizedLocName(retreat.locationKey, retreat.locationName, currentLocale);
  const linkPrefix = isEn ? "" : `/${currentLocale}`;
  const extraUI = isEn ? RETREAT_EXTRA_UI.en : (RETREAT_EXTRA_UI[currentLocale] || RETREAT_EXTRA_UI.en);
  const retreatUI = getRetreatUI(currentLocale);
  const tx = idText(currentLocale);

  const retreatKey = `${retreat.locationKey}-${retreat.slug}`;
  const pkg = !isEn && messages?.packages ? messages.packages[retreatKey] : null;
  const displayTitle = (isEn || !pkg?.title) ? retreat.title : pkg.title;
  const displayTagline = (isEn || !pkg?.tagline) ? retreat.tagline : pkg.tagline;
  const displayBadge = (isEn || !pkg?.badge) ? retreat.badge : pkg.badge;
  const displayHeroImageAlt = (isEn || !pkg?.heroImageAlt) ? retreat.heroImageAlt : pkg.heroImageAlt;
  const displayIncluded = (isEn || !pkg?.included) ? retreat.included : pkg.included;
  const displayNotIncluded = (isEn || !pkg?.notIncluded) ? retreat.notIncluded : pkg.notIncluded;
  const displayFaqs = (isEn || !pkg?.faqs) ? retreat.faqs : pkg.faqs;
  const displayOverview = (isId && Array.isArray(pkg?.overview) && pkg.overview.length > 0) ? pkg.overview : retreat.overview;
  const displayMealsDescription = (isId && pkg?.meals?.description) ? pkg.meals.description : retreat.meals.description;
  const displayMealsTypes = (isId && Array.isArray(pkg?.meals?.types) && pkg.meals.types.length > 0) ? pkg.meals.types : retreat.meals.types;
  const displayAccomTitle = (isId && pkg?.accommodation?.title) ? pkg.accommodation.title : retreat.accommodation.title;
  const displayAccomDescription = (isId && pkg?.accommodation?.description) ? pkg.accommodation.description : retreat.accommodation.description;
  const displayDaysNights = (!isEn && messages?.daysNights)
    ? messages.daysNights.replace("{days}", String(retreat.durationDays)).replace("{nights}", String(retreat.durationNights))
    : `${retreat.durationDays} Days / ${retreat.durationNights} Nights`;
  const displayCurrency = (isId && messages?.currencyCode) ? messages.currencyCode : "USD";
  const displayLocationFullName = (isId && messages?.locationFullNames?.[retreat.locationKey])
    ? messages.locationFullNames[retreat.locationKey]
    : RETREAT_LOCATIONS[retreat.locationKey].fullName;



  const locationInfo = RETREAT_LOCATIONS[retreat.locationKey];
  const isBali = retreat.locationKey === "bali";

  const whatsappPrefill = (!isEn && messages?.whatsappPrefill)
    ? messages.whatsappPrefill.replace("{title}", displayTitle)
    : `Hello YogaGarhi! I am interested in booking the ${retreat.title}. Please share availability and current discounts.`;

  // WhatsApp prefilled booking message
  const whatsappUrl = whatsappLink(whatsappPrefill);

  // Schema.org Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristTrip",
        "name": tx("jsonld", retreat.title),
        "description": tx("jsonld", retreat.seoDescription),
        "touristType": [tx("jsonld", "Yoga Enthusiast"), tx("jsonld", "Wellness Traveler"), tx("jsonld", "Solo Traveler")],
        "provider": {
          "@type": "Organization",
          "@id": "https://www.yogagarhi.com/#organization",
          "name": "YogaGarhi",
          "url": "https://www.yogagarhi.com",
          "logo": "https://www.yogagarhi.com/yogagarhi-logo-hd-preview.png"
        },
        "offers": rishikeshEn ? [["Shared room", retreat.priceShared], ["Private room", retreat.pricePrivate]].map(([name, price]) => ({
          "@type": "Offer",
          "name": name,
          "price": price.replace("$", "").replace(",", ""),
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "validFrom": "2026-01-01",
          "url": `https://www.yogagarhi.com/retreat/${retreat.locationKey}/${retreat.slug}`
        })) : {
          "@type": "Offer",
          "price": retreat.priceShared.replace("$", "").replace(",", ""),
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "validFrom": "2026-01-01",
          "url": `https://www.yogagarhi.com/retreat/${retreat.locationKey}/${retreat.slug}`
        },
        "itinerary": {
          "@type": "ItemList",
          "numberOfItems": retreat.schedule.length,
          "itemListElement": retreat.schedule.map((item, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": tx("jsonld", `${item.time} - ${item.activity}`),
            "description": tx("jsonld", item.description)
          }))
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": tx("jsonld", "Home"),
            "item": isEn ? "https://www.yogagarhi.com" : `https://www.yogagarhi.com/${currentLocale}`
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": tx("jsonld", "Retreats"),
            "item": isEn ? "https://www.yogagarhi.com/retreat" : `https://www.yogagarhi.com/${currentLocale}/retreat`
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": isEn ? retreat.locationName : displayName,
            "item": isEn ? `https://www.yogagarhi.com/retreat/${retreat.locationKey}` : `https://www.yogagarhi.com/${currentLocale}/retreat/${retreat.locationKey}`
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": tx("jsonld", "{days} Days", { days: retreat.durationDays }),
            "item": isEn ? `https://www.yogagarhi.com/retreat/${retreat.locationKey}/${retreat.slug}` : `https://www.yogagarhi.com/${currentLocale}/retreat/${retreat.locationKey}/${retreat.slug}`
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": retreat.faqs.map((faq) => ({
          "@type": "Question",
          "name": tx("jsonld", faq.question),
          "acceptedAnswer": {
            "@type": "Answer",
            "text": tx("jsonld", faq.answer)
          }
        }))
      }
    ]
  };

  const rawDaySchedules = retreat.dayByDaySchedule || [];
  const daySchedules = (isId && Array.isArray(pkg?.dayByDaySchedule) && pkg.dayByDaySchedule.length > 0)
    ? pkg.dayByDaySchedule
    : rawDaySchedules;

  return (
    <Layout>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Top Special Offer Announcement Bar (Bali Yoga School Style) */}
      {SHOW_COMPARE_PRICE && (
        <aside aria-label={isEn ? "Special Offer" : (messages?.limitedOfferAriaLabel || "Special Offer")} className="bg-[#460e40] text-white py-2.5 px-4 text-center text-xs md:text-sm font-medium tracking-wide">
          <div className="container mx-auto flex items-center justify-center gap-3 flex-wrap">
            <span className="bg-amber-400 text-stone-900 text-[11px] font-bold px-2 py-0.5 rounded-full uppercase">
              {isEn ? "Limited Time Offer" : (messages?.limitedOfferBadge || "Limited Time Offer")}
            </span>
            <span>
              {isEn ? (
                <>Save up to <strong>${retreat.earlyBirdSaving} USD</strong> on all upcoming {retreat.locationName} retreat dates!</>
              ) : (
                messages?.limitedOfferText
                  ? messages.limitedOfferText.replace(/(\$?[0-9,]+\s*(USD|米ドル|美元)?)/i, `$${retreat.earlyBirdSaving} USD`)
                  : `Save up to $${retreat.earlyBirdSaving} USD on all upcoming dates!`
              )}
            </span>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:text-white underline underline-offset-2 transition-colors ml-1"
            >
              {isEn ? "WhatsApp for Quick Booking →" : (messages?.whatsappNow || "WhatsApp for Quick Booking →")}
            </a>
          </div>
        </aside>
      )}

      {/* ========================================================
          HERO & HEADER (Bali Yoga School Style)
      ======================================================== */}
      <header className="relative pt-10 pb-16 md:pt-14 md:pb-20 bg-gradient-to-b from-[#FAF6F0] via-[#FAF6F0]/70 to-background border-b border-amber-900/10">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-xs md:text-sm text-stone-500 flex-wrap">
              <li>
                <Link href={`${linkPrefix}/`} prefetch={false} className="hover:text-amber-800 transition-colors">{isEn ? "Home" : (messages?.breadcrumbHome || "Home")}</Link>
              </li>
              <li>/</li>
              <li>
                <Link href={`${linkPrefix}/retreat`} prefetch={false} className="hover:text-amber-800 transition-colors">
                  {isEn ? "Retreats" : (messages?.breadcrumbRetreats || "Retreats")}
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href={`${linkPrefix}/retreat/${retreat.locationKey}`} prefetch={false} className="hover:text-amber-800 transition-colors">
                  {isEn ? retreat.locationName : displayName}
                </Link>
              </li>
              <li>/</li>
              <li className="text-stone-900 font-semibold" aria-current="page">
                {retreat.durationDays} {isId && messages?.daysSuffix ? messages.daysSuffix : "Days"}
              </li>
            </ol>
          </nav>

          {/* Subtitle Badge */}
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-100/80 border border-amber-300/60 text-amber-900 text-xs font-bold uppercase tracking-wider">
              ✦ {isBali
                  ? (isId && messages?.heroBadgeBali ? messages.heroBadgeBali : "AUTHENTIC YOGIC JOURNEY NEAR UBUD, BALI")
                  : (retreat.locationKey === "rishikesh"
                      ? (isId && messages?.heroBadgeRishikesh ? messages.heroBadgeRishikesh : (rishikeshEn ? rishikeshEn.datesBadge : "First Batch: March 2027"))
                      : (retreat.locationKey === "varkala"
                          ? (isId && messages?.heroBadgeVarkala ? messages.heroBadgeVarkala : "First Batch: July 2027")
                          : displayBadge))}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-stone-200/60 text-stone-700 text-xs font-medium">
              <MapPin className="w-3.5 h-3.5 text-amber-700" />
              {displayLocationFullName}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-stone-200/60 text-stone-700 text-xs font-medium">
              <Clock className="w-3.5 h-3.5 text-amber-700" />
              {displayDaysNights}
            </span>
          </div>

          {/* Main Title - Bali Yoga School Uppercase Serif Style */}
          <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-extrabold text-amber-950 uppercase tracking-tight leading-[1.2] mb-5 max-w-4xl">
            {displayTitle}
          </h1>

          {/* Zen Zone Statement / Tagline */}
          <p className="text-base sm:text-lg md:text-xl text-stone-700 leading-relaxed max-w-3xl mb-8 font-serif italic">
            {rishikeshEn ? displayTagline : <>"{displayTagline}"</>}
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 md:p-6 rounded-2xl bg-white border border-stone-200/80 shadow-sm mb-8 max-w-4xl">
            <div>
              <span className="text-xs text-stone-500 uppercase font-semibold tracking-wider">{isEn ? "Duration" : (messages?.duration || "Duration")}</span>
              <p className="font-heading font-bold text-base sm:text-lg text-amber-950 mt-0.5">
                {displayDaysNights}
              </p>
            </div>
            <div>
              <span className="text-xs text-stone-500 uppercase font-semibold tracking-wider">{isEn ? "Yoga Style" : (messages?.yogaStyle || "Yoga Style")}</span>
              <p className="font-heading font-bold text-base sm:text-lg text-amber-950 mt-0.5">
                {isId && messages?.yogaStyleVal ? messages.yogaStyleVal : "Hatha & Vinyasa Flow"}
              </p>
            </div>
            <div>
              <span className="text-xs text-stone-500 uppercase font-semibold tracking-wider">{isEn ? "Skill Level" : (messages?.skillLevel || "Skill Level")}</span>
              <p className="font-heading font-bold text-base sm:text-lg text-amber-950 mt-0.5">
                {isEn ? "Beginner to Advanced" : (messages?.skillLevelVal || "Beginner to Advanced")}
              </p>
            </div>
            <div>
              <span className="text-xs text-stone-500 uppercase font-semibold tracking-wider">{isEn ? "Starting From" : (messages?.startingFrom || "Starting From")}</span>
              <p className="font-heading font-bold text-lg sm:text-xl text-amber-800 mt-0.5">
                {retreat.priceShared} {displayCurrency}
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 mb-10">
            <RetreatActionButton
              action="enroll"
              size="lg"
              className="bg-amber-800 hover:bg-amber-900 text-white font-bold px-7 py-6 text-sm sm:text-base rounded-xl shadow-md transition-transform active:scale-95"
            >
              {(retreat.locationKey === "rishikesh" || retreat.locationKey === "varkala")
                ? (isId && messages?.reserveYourSeat ? messages.reserveYourSeat : "Reserve Your Seat")
                : (isEn ? "Book Your Retreat Now" : (messages?.bookNow || "Book Your Retreat Now"))}
              <ArrowRight className="w-4 h-4 ml-2" />
            </RetreatActionButton>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#128c7e] text-white font-bold px-6 py-3.5 rounded-xl text-sm sm:text-base shadow-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              {isEn ? "Book via WhatsApp" : (messages?.whatsappNow || "Book via WhatsApp")}
            </a>
            <RetreatActionButton
              action="enquiry"
              variant="outline"
              size="lg"
              className="rounded-xl px-5 py-6 text-sm sm:text-base border-stone-300 text-stone-700 hover:bg-stone-100"
            >
              {isEn ? "Ask a Question" : (messages?.talkCounselor || "Ask a Question")}
            </RetreatActionButton>
          </div>

          {/* Hero Image Showcase */}
          <div className="relative h-[320px] sm:h-[440px] md:h-[500px] rounded-2xl overflow-hidden shadow-lg border border-stone-200">
            <Image
              src={retreat.heroImage}
              alt={displayHeroImageAlt}
              fill sizes="100vw" 
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white flex-wrap gap-2">
              {/* These photos were not taken in Rishikesh, so they carry no place name. */}
              {!rishikeshEn && (
              <span className="text-sm font-medium flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-lg">
                <MapPin className="w-4 h-4 text-amber-300" />
                {displayLocationFullName}
              </span>
              )}
              <span className="bg-amber-500 text-stone-950 font-bold px-3 py-1.5 rounded-lg text-xs uppercase tracking-wider shadow-sm">
                {isId && messages?.yearRoundAvailability ? messages.yearRoundAvailability : (rishikeshEn ? rishikeshEn.startDates : "Year-Round Availability • Start Any Date")}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================================
          MAIN ARTICLE CONTENT
      ======================================================== */}
      <main className="py-16 bg-white">
        <article className="container mx-auto px-4 max-w-6xl space-y-20">

          {/* ========================================================
              SECTION 1: OVERVIEW
          ======================================================== */}
          <section id="overview" className="max-w-4xl">
            <div className="text-center sm:text-left mb-6">
              <span className="text-xs uppercase font-bold tracking-widest text-amber-800">
                {isBali
                  ? (isEn ? "Ubud Sanctuary Immersion" : (currentLocale === 'nl' ? "Oase van Rust in Ubud" : (isId && messages?.overviewEyebrowBali ? messages.overviewEyebrowBali : "Ubud Sanctuary Immersion")))
                  : (isEn ? "Sanctuary Immersion" : (currentLocale === 'nl' ? "Oase van Rust" : (isId && messages?.overviewEyebrowDefault ? messages.overviewEyebrowDefault : "Sanctuary Immersion")))}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-amber-950 uppercase tracking-tight mt-1">
                {isEn
                  ? (rishikeshEn ? rishikeshEn.overviewHeading : `${retreat.durationDays} Days & ${retreat.durationNights} Nights Yoga Retreat in ${retreat.locationName}`)
                  : (currentLocale === 'nl'
                      ? `${retreat.durationDays} Dagen & ${retreat.durationNights} Nachten Yoga Retraite in ${displayName}`
                      : currentLocale === 'de'
                      ? `${retreat.durationDays} Tage & ${retreat.durationNights} Nächte Yoga Retreat in ${displayName}`
                      : currentLocale === 'fr'
                      ? `${retreat.durationDays} Jours & ${retreat.durationNights} Nuits Retraite de Yoga à ${displayName}`
                      : currentLocale === 'es'
                      ? `${retreat.durationDays} Días y ${retreat.durationNights} Noches Retiro de Yoga en ${displayName}`
                      : currentLocale === 'it'
                      ? `${retreat.durationDays} Giorni e ${retreat.durationNights} Notti Ritiro di Yoga a ${displayName}`
                      : currentLocale === 'ru'
                      ? `${retreat.durationDays} Дней и ${retreat.durationNights} Ночей Ретрит Йоги в ${displayName}`
                      : currentLocale === 'id'
                      ? `${retreat.durationDays} Hari & ${retreat.durationNights} Malam Retret Yoga di ${displayName}`
                      : currentLocale === 'ja'
                      ? `${displayName} ${retreat.durationDays}日間＆${retreat.durationNights}泊 ヨガリトリート`
                      : currentLocale === 'ko'
                      ? `${displayName} ${retreat.durationDays}일 ${retreat.durationNights}박 요가 리트리트`
                      : currentLocale === 'zh'
                      ? `${displayName} ${retreat.durationDays}天${retreat.durationNights}晚 瑜伽静修`
                      : `${retreat.durationDays} Days & ${retreat.durationNights} Nights Yoga Retreat in ${displayName}`)}
              </h2>
            </div>
            <div className="space-y-4 text-stone-700 text-base md:text-lg leading-[1.85]">
              {displayOverview.map((para: string, idx: number) => (
                <p key={idx}>{para}</p>
              ))}
              {isEn && retreatKey === "bali-3-days" && (
                <p>
                  Adding a few days of classes to your trip? Our{" "}
                  <Link href="/blogs/yoga-in-ubud" className="text-amber-900 font-semibold underline underline-offset-2 hover:text-amber-700">
                    yoga in Ubud guide
                  </Link>{" "}
                  covers studios, prices and where to stay.
                </p>
              )}
              {isEn && retreatKey === "bali-3-days" && (
                <p>
                  This is the shortest of our{" "}
                  <Link href="/retreat/bali" className="text-amber-900 font-semibold underline underline-offset-2 hover:text-amber-700">
                    yoga retreats in Bali
                  </Link>{" "}
                  and is easy to add to a holiday.
                </p>
              )}
              {isEn && retreatKey === "bali-7-days" && (
                <p>
                  Not sure a week is right for you? Compare the 3, 7 and 14-day stays on our{" "}
                  <Link href="/retreat/bali" className="text-amber-900 font-semibold underline underline-offset-2 hover:text-amber-700">
                    Bali yoga retreat
                  </Link>{" "}
                  page.
                </p>
              )}
              {isEn && retreatKey === "bali-14-days" && (
                <p>
                  Would a shorter stay suit you better? See all our{" "}
                  <Link href="/retreat/bali" className="text-amber-900 font-semibold underline underline-offset-2 hover:text-amber-700">
                    Bali retreat packages
                  </Link>{" "}
                  side by side.
                </p>
              )}
            </div>
          </section>

          {rishikeshEn && (
            <>
              <section id="who-is-it-for" className="max-w-4xl">
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-amber-950 uppercase tracking-tight mb-6">
                  {rishikeshEn.audience.heading}
                </h2>
                <ul className="space-y-3.5 text-stone-700 text-base md:text-lg">
                  {rishikeshEn.audience.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section id="how-it-works" className="max-w-4xl">
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-amber-950 uppercase tracking-tight mb-6">
                  {rishikeshEn.rhythm.heading}
                </h2>
                <div className="space-y-6">
                  {rishikeshEn.rhythm.parts.map((part) => (
                    <div key={part.title}>
                      <h3 className="font-heading font-bold text-lg text-amber-950 mb-1.5">{part.title}</h3>
                      <p className="text-stone-700 text-base md:text-lg leading-[1.85]">{part.text}</p>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* ========================================================
              SECTION 2: YOGAGARHI OFFERS (Bali Yoga School 6-Card Grid)
          ======================================================== */}
          <section id="offers" className="p-8 sm:p-10 rounded-3xl bg-[#FAF6F0] border border-amber-900/10" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 650px" }}>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="text-xs uppercase font-bold tracking-widest text-amber-800">
                {isEn ? "Signature Experience" : (currentLocale === 'nl' ? "Kenmerkende Ervaring" : (isId && messages?.offersEyebrow ? messages.offersEyebrow : "Signature Experience"))}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-amber-950 uppercase tracking-tight mt-1">
                {isEn ? "YogaGarhi Offers" : (messages?.retreatHighlights || (currentLocale === 'nl' ? "Wat YogaGarhi Biedt" : "YogaGarhi Offers"))}
              </h2>
              <p className="text-stone-600 mt-2 text-sm sm:text-base">
                {isEn
                  ? (retreat.locationKey === 'rishikesh'
                      ? "An authentic Himalayan immersion where sacred Ganga river energy meets profound Vedic traditions."
                      : retreat.locationKey === 'varkala'
                      ? "A coastal Ayurvedic retreat where Arabian Sea cliff views meet traditional healing therapies."
                      : "An all-inclusive transformative wellness retreat where ancient yogic lineage meets the healing energy of Bali.")
                  : (retreatUI.offersSub[retreat.locationKey] || retreatUI.offersSub.bali)}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(retreatUI.offersCards[retreat.locationKey] || retreatUI.offersCards.bali).map((card, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-white border border-stone-200/80 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4 font-bold text-xl">
                    {card.icon}
                  </div>
                  <h3 className="font-heading font-bold text-lg text-amber-950 mb-2 uppercase">
                    {rishikeshEn?.offerCards[idx]?.title || card.title}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    {rishikeshEn?.offerCards[idx]?.desc || card.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ========================================================
              SECTION 3: RETREAT FEES & DATES (Bali Yoga School Pricing)
          ======================================================== */}
          <section id="pricing" className="scroll-mt-20" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 650px" }}>
            <div className="text-center max-w-3xl mx-auto mb-8">
              <span className="text-xs uppercase font-bold tracking-widest text-amber-800">
                {isEn ? "Transparent Pricing" : (retreatUI.transparentPricing || "Transparent Pricing")}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-amber-950 uppercase tracking-tight mt-1">
                {isEn ? "Retreat Fees & Dates" : (messages?.pricingTitle || "Retreat Fees & Dates")}
              </h2>
              <p className="text-stone-600 mt-2 text-sm sm:text-base">
                {isEn ? "Choose the accommodation style that suits your journey. All packages include daily yoga, treatments, meals, and full campus access." : (retreatUI.pricingDescription || "Choose the accommodation style that suits your journey. All packages include daily yoga, treatments, meals, and full campus access.")}
              </p>
              {isEn && isBali && (
                <p className="text-stone-600 mt-2 text-sm sm:text-base">
                  Comparing options? Read our{" "}
                  <Link href="/blogs/bali-yoga-retreat-cost" className="text-amber-900 font-semibold underline underline-offset-2 hover:text-amber-700">Bali yoga retreat cost guide</Link>.
                </p>
              )}
            </div>

            {/* Dates & Flexibility Banner */}
            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-amber-800 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-amber-950 text-sm sm:text-base">
                    {isEn ? (rishikeshEn ? "Retreat Dates" : "Retreat Dates – Year-Round Availability") : retreatUI.datesTitle}
                  </h3>
                  <p className="text-stone-700 text-xs sm:text-sm">
                    {isEn
                      ? rishikeshEn ? rishikeshEn.startDates : (<>We offer yoga retreats year-round. You can start on any day of the week based on your travel schedule.{isBali && <>{" "}Planning your dates? Read our{" "}<Link href="/blogs/bali-weather-by-month" className="text-amber-900 font-semibold underline underline-offset-2 hover:text-amber-700">Bali weather by month</Link>{" "}guide.</>}</>)
                      : retreatUI.datesSub}
                  </p>
                </div>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-800 hover:bg-amber-900 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
              >
                {isEn ? "Check Date Availability →" : retreatUI.checkAvailability}
              </a>
            </div>

            {isEn && isBali && retreat.slug === "7-days" && (
              <p className="text-stone-600 text-sm sm:text-base mb-6">
                Travelling alone? Shared rooms are same-gender, so women share only with women. Read more about{" "}
                <Link href="/blogs/womens-retreat-bali" className="text-amber-900 font-semibold underline underline-offset-2 hover:text-amber-700">female-only shared rooms</Link>{" "}
                and safety in our women&apos;s retreat guide. If you are{" "}
                <Link href="/blogs/couples-retreat-bali" className="text-amber-900 font-semibold underline underline-offset-2 hover:text-amber-700">travelling as a couple</Link>, book a private room together.
              </p>
            )}

            {/* Pricing Cards Grid (Bali Yoga School 3-Option Structure) */}
            {retreat.campusPricing && retreat.campusPricing.length > 0 ? (
              <div className="grid md:grid-cols-3 gap-6">
                {retreat.campusPricing.map((card, idx) => {
                  const cpMsg = isId && pkg?.campusPricing?.[idx] ? pkg.campusPricing[idx] : null;
                  const cardCampus = (cpMsg?.campus && cpMsg.campus !== card.campus)
                    ? cpMsg.campus
                    : ((isId && messages?.campusLabels?.[card.campus]) ? messages.campusLabels[card.campus] : card.campus);
                  const cardRoomType = (cpMsg?.roomType && cpMsg.roomType !== card.roomType)
                    ? cpMsg.roomType
                    : (isEn ? card.roomType : getLocalizedRoomType(card.roomType, currentLocale));
                  return (
                  <div
                    key={idx}
                    className={`relative p-6 sm:p-7 rounded-3xl border flex flex-col justify-between transition-all duration-300 ${
                      card.popular
                        ? "bg-white border-amber-800/60 shadow-xl ring-2 ring-amber-700/20"
                        : "bg-white border-stone-200 shadow-sm hover:shadow-md"
                    }`}
                  >
                    {card.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-800 text-white text-[11px] font-bold px-3.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                        {isEn ? 'Most Popular Choice' : retreatUI.mostPopular}
                      </div>
                    )}

                    <div>
                      <div className="text-xs uppercase font-bold tracking-wider text-amber-800 mb-1">
                        {cardCampus}
                      </div>
                      <h3 className="font-heading text-lg sm:text-xl font-bold text-amber-950 mb-3">
                        {cardRoomType}
                      </h3>

                      {/* Price Display: Strikethrough Regular + Discounted */}
                      <div className="flex items-baseline gap-2.5 mb-5 pb-5 border-b border-stone-200">
                        <span className="text-stone-400 line-through text-sm sm:text-base font-semibold">
                          {card.regularPrice}
                        </span>
                        <span className="text-2xl sm:text-3xl font-extrabold text-[#b40000]">
                          {card.discountedPrice}
                        </span>
                        <span className="text-xs text-stone-500 font-medium">{isEn ? "/ person" : retreatUI.perPerson}</span>
                      </div>

                      {/* Feature Bullet Points */}
                      <ul className="space-y-2.5 text-xs sm:text-sm text-stone-600 mb-8">
                        {card.features.map((feat, fIdx) => {
                          const fMsg = cpMsg?.features?.[fIdx];
                          const featText = (fMsg && fMsg !== feat)
                            ? fMsg
                            : (isEn ? feat : getLocalizedRoomFeature(feat, currentLocale));
                          return (
                            <li key={fIdx} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                              <span>{featText}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="space-y-2 pt-4 border-t border-stone-100">
                      <RetreatActionButton
                        action="enroll"
                        className={`w-full py-5 rounded-xl font-bold text-sm ${
                          card.popular
                            ? "bg-amber-800 hover:bg-amber-900 text-white shadow-md"
                            : "bg-stone-900 hover:bg-stone-800 text-white"
                        }`}
                      >
                        {isEn ? "Enroll in this Room" : (messages?.bookNow || "Enroll in this Room")}
                      </RetreatActionButton>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs font-semibold transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-emerald-600" />
                        {isEn ? "Inquire via WhatsApp" : (messages?.whatsappNow || "Inquire via WhatsApp")}
                      </a>
                    </div>
                  </div>
                  );
                })}
              </div>
            ) : (
              // Fallback pricing cards
              <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                <div className="p-7 rounded-3xl bg-white border border-stone-200 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-xs uppercase font-bold text-amber-800">{isId && messages?.fallbackTwinShare ? messages.fallbackTwinShare : "Twin Share"}</span>
                    <h3 className="font-heading text-xl font-bold text-amber-950 mb-2">{isId && messages?.fallbackSharedRoom ? messages.fallbackSharedRoom : "Shared Room"}</h3>
                    <div className="text-2xl font-bold text-amber-900 mb-4">{retreat.priceShared} {displayCurrency}</div>
                    <p className="text-sm text-stone-600">{isId && messages?.fallbackSharedDesc ? messages.fallbackSharedDesc : "Shared with another retreat participant. Separate beds."}</p>
                  </div>
                  <RetreatActionButton action="enroll" className="mt-6 bg-stone-900 text-white">
                    {isEn ? "Book Shared" : (isId && messages?.fallbackBookShared ? messages.fallbackBookShared : (messages?.reserveMat || "Book Shared"))}
                  </RetreatActionButton>
                </div>
                <div className="p-7 rounded-3xl bg-white border border-amber-800 shadow-md flex flex-col justify-between">
                  <div>
                    <span className="text-xs uppercase font-bold text-amber-800">{isId && messages?.fallbackPrivateVilla ? messages.fallbackPrivateVilla : (rishikeshEn ? rishikeshEn.privateRoom.label : "Private Villa")}</span>
                    <h3 className="font-heading text-xl font-bold text-amber-950 mb-2">{isId && messages?.fallbackPrivateRoom ? messages.fallbackPrivateRoom : "Private Room"}</h3>
                    <div className="text-2xl font-bold text-amber-900 mb-4">{retreat.pricePrivate} {displayCurrency}</div>
                    <p className="text-sm text-stone-600">{isId && messages?.fallbackPrivateDesc ? messages.fallbackPrivateDesc : (rishikeshEn ? rishikeshEn.privateRoom.desc : "Complete privacy with king bed and private terrace.")}</p>
                  </div>
                  <RetreatActionButton action="enroll" className="mt-6 bg-amber-800 text-white">
                    {isEn ? "Book Private" : (isId && messages?.fallbackBookPrivate ? messages.fallbackBookPrivate : (messages?.reserveMat || "Book Private"))}
                  </RetreatActionButton>
                </div>
              </div>
            )}
          </section>

          {rishikeshEn && (
            <section id="compare" className="max-w-4xl">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-amber-950 uppercase tracking-tight mb-4">
                {rishikeshEn.compare.heading}
              </h2>
              <p className="text-stone-700 text-base md:text-lg leading-[1.85] mb-6">{rishikeshEn.compare.intro}</p>
              <div className="overflow-x-auto rounded-2xl border border-stone-200 shadow-sm">
                <table className="w-full text-left text-xs sm:text-base border-collapse bg-white">
                  <thead>
                    <tr className="bg-[#FAF6F0] text-amber-950">
                      <th scope="col" className="p-2.5 sm:p-4 font-bold align-top">Length</th>
                      {rishikeshEn.compare.columns.map((col) => (
                        <th key={col.key} scope="col" className="p-2.5 sm:p-4 font-bold align-top">
                          {col.href ? (
                            <Link href={col.href} prefetch={false} className="text-amber-900 underline underline-offset-2 hover:text-amber-700">{col.length}</Link>
                          ) : col.length}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rishikeshEn.compare.rows.map((row, rowIdx) => (
                      <tr key={row} className="border-t border-stone-200 text-stone-700">
                        <th scope="row" className="p-2.5 sm:p-4 font-semibold text-stone-900 align-top">{row}</th>
                        {rishikeshEn.compare.columns.map((col) => (
                          <td key={col.key} className="p-2.5 sm:p-4 align-top">{col.values[rowIdx]}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* ========================================================
              SECTION 4: WHAT IS INCLUDED / NOT INCLUDED
          ======================================================== */}
          <section id="inclusions" className="grid md:grid-cols-2 gap-8" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 650px" }}>
            {/* Included */}
            <div className="p-7 sm:p-8 rounded-3xl bg-emerald-50/40 border border-emerald-200/80">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
                  <Check className="w-5 h-5" />
                </div>
                <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-amber-950 uppercase tracking-tight">
                  {isEn ? "What is included in the Retreat Fees?" : (messages?.whatIsIncluded || "What is included in the Retreat Fees?")}
                </h2>
              </div>
              <ul className="space-y-3.5 text-stone-700 text-sm sm:text-base">
                {displayIncluded.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Not Included */}
            <div className="p-7 sm:p-8 rounded-3xl bg-rose-50/30 border border-rose-200/70">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-rose-600 text-white flex items-center justify-center font-bold">
                  <X className="w-5 h-5" />
                </div>
                <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-amber-950 uppercase tracking-tight">
                  {isEn ? "What is Not Included" : (messages?.whatIsNotIncluded || "What is Not Included")}
                </h2>
              </div>
              <ul className="space-y-3.5 text-stone-700 text-sm sm:text-base">
                {displayNotIncluded.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-3">
                    <X className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ========================================================
              SECTION 5: YOGAGARHI DINING (Ahimsa & Meal Timings)
          ======================================================== */}
          <section id="dining" className="p-8 sm:p-10 rounded-3xl bg-[#FAF6F0] border border-amber-900/10" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 650px" }}>
            <div className="max-w-4xl">
              <div className="mb-6">
                <span className="text-xs uppercase font-bold tracking-widest text-amber-800">
                  {isEn ? "Nourishment for Body & Mind" : retreatUI.diningSubtitle}
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-amber-950 uppercase tracking-tight mt-1">
                  {isId && messages?.diningHeading ? messages.diningHeading : "YogaGarhi Dining"}
                </h2>
              </div>

              <p className="text-stone-700 text-base sm:text-lg leading-relaxed mb-8">
                {displayMealsDescription}
              </p>

              {/* Meal Timings Table (Bali Yoga School Style) */}
              <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm mb-6">
                <div className="bg-amber-900 text-white py-3.5 px-6 font-heading font-bold uppercase tracking-wider text-sm">
                  {isEn ? "Daily Meal Timings" : retreatUI.diningTableHeading}
                </div>
                <div className="divide-y divide-stone-100">
                  {retreat.mealTimings && retreat.mealTimings.length > 0 && isEn ? (
                    retreat.mealTimings.map((m, idx) => (
                      <div key={idx} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="font-bold text-amber-950 text-base sm:w-1/3">
                          {m.meal}
                        </div>
                        <div className="font-mono text-sm font-semibold text-amber-800 sm:w-1/4">
                          {m.time}
                        </div>
                        <div className="text-xs sm:text-sm text-stone-600 sm:w-5/12">
                          {m.notes}
                        </div>
                      </div>
                    ))
                  ) : (
                    retreatUI.mealsFallback.map((m, idx) => (
                      <div key={idx} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <span className="font-bold text-amber-950 text-base">{m.meal}</span>
                        <span className="font-mono text-sm font-semibold text-amber-800">{rishikeshEn?.mealTimes[m.meal] || m.time}</span>
                        <span className="text-xs sm:text-sm text-stone-600">{m.notes}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Dietary Tags */}
              <div className="flex flex-wrap gap-2.5">
                {displayMealsTypes.map((type: string, idx: number) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-stone-200 text-stone-700 text-xs font-semibold"
                  >
                    ✓ {type}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 6: DAY-BY-DAY SCHEDULE (Interactive Day Tabs)
          ======================================================== */}
          <section id="schedule" className="scroll-mt-20" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 650px" }}>
            <div className="max-w-4xl">
              <div className="mb-6">
                <span className="text-xs uppercase font-bold tracking-widest text-amber-800">
                  {isEn ? "Daily Itinerary" : (currentLocale === 'nl' ? "Dagprogramma" : (isId && messages?.scheduleEyebrow ? messages.scheduleEyebrow : "Daily Itinerary"))}
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-amber-950 uppercase tracking-tight mt-1">
                  {isEn ? (rishikeshEn ? rishikeshEn.schedule.heading : "Day-by-Day Schedule") : (messages?.dailyRhythm || (currentLocale === 'nl' ? "Dagelijks Programma" : "Day-by-Day Schedule"))}
                </h2>
                <p className="text-stone-600 text-sm sm:text-base mt-1">
                  {isEn ? (rishikeshEn ? rishikeshEn.schedule.sub : "Click on each day below to see the precise schedule from morning awakening to evening silence.") : retreatUI.scheduleSub}
                </p>
                {isEn && isBali && (
                  <p className="text-stone-600 text-sm sm:text-base mt-1">
                    Each morning starts with pranayama and meditation. New to meditating? Read our{" "}
                    <Link href="/blogs/meditation-retreat-bali" className="text-amber-900 font-semibold underline underline-offset-2 hover:text-amber-700">meditation retreat in Bali guide</Link>.
                  </p>
                )}
              </div>

              {daySchedules.length > 0 ? (
                <RetreatScheduleTabs
                  daySchedules={daySchedules}
                  durationDays={retreat.durationDays}
                  isEn={isEn}
                  dayTabPrefix={retreatUI.dayTabPrefix}
                  dayTabSuffix={retreatUI.dayTabSuffix}
                  dayOfPrefix={retreatUI.dayOfPrefix}
                  dayOfConnector={retreatUI.dayOfConnector}
                />
              ) : (
                // Fallback standard schedule
                <div className="space-y-3">
                  {retreat.schedule.map((item, idx) => {
                    const sMsg = isId && pkg?.schedule?.[idx] ? pkg.schedule[idx] : null;
                    const sActivity = (sMsg?.activity && sMsg.activity !== item.activity)
                      ? sMsg.activity
                      : (isEn ? item.activity : getLocalizedScheduleActivity(item.activity, currentLocale));
                    const sDesc = (sMsg?.description) ? sMsg.description : item.description;
                    return (
                      <div key={idx} className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex flex-col sm:flex-row gap-3">
                        <span className="font-mono text-xs font-bold text-amber-800 w-32 flex-shrink-0">{sMsg?.time || item.time}</span>
                        <div>
                          <div className="font-bold text-stone-900 text-sm">{sActivity}</div>
                          <div className="text-xs text-stone-600">{sDesc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* ========================================================
              SECTION 7: ACCOMMODATION & CAMPUS (Campus-I & Campus-II)
          ======================================================== */}
          <section id="accommodation" className="max-w-4xl" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 650px" }}>
            <div className="mb-6">
              <span className="text-xs uppercase font-bold tracking-widest text-amber-800">
                {isBali
                  ? (isId && messages?.accommodationEyebrowBali ? messages.accommodationEyebrowBali : "Peaceful Sanctuary")
                  : (isId && messages?.accommodationEyebrowDefault ? messages.accommodationEyebrowDefault : "Accommodation & Campus")}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-amber-950 uppercase tracking-tight mt-1">
                {isBali ? displayAccomTitle : (isId && messages?.accommodationTitleDefault ? messages.accommodationTitleDefault : "Accommodation & Campus Details")}
              </h2>
            </div>

            {rishikeshEn ? (
              <>
                <p className="text-stone-700 text-base sm:text-lg leading-relaxed mb-6">{rishikeshEn.stay.text}</p>
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  {rishikeshEn.stay.rooms.map((room) => (
                    <div key={room.title} className="p-6 rounded-2xl bg-white border border-stone-200 shadow-sm">
                      <h3 className="font-heading font-bold text-lg text-amber-950 mb-2">{room.title}</h3>
                      <p className="text-sm sm:text-base text-stone-600">{room.text}</p>
                    </div>
                  ))}
                </div>
                <p className="flex items-start gap-2 text-sm sm:text-base text-stone-700">
                  <MapPin className="w-4 h-4 text-amber-700 flex-shrink-0 mt-1" />
                  <span>{rishikeshEn.stay.address}</span>
                </p>
              </>
            ) : !isBali ? (
              <div className="p-8 rounded-2xl bg-[#FAF6F0] border border-amber-900/10 text-center">
                <p className="font-heading text-lg sm:text-xl text-stone-700 leading-relaxed">
                  {isEn ? "Accommodation and venue details will be shared soon." : (retreatUI.venueDetailsSoon || "Accommodation and venue details will be shared soon.")}
                </p>
              </div>
            ) : (
              <>
                <p className="text-stone-700 text-base sm:text-lg leading-relaxed mb-8">
                  {displayAccomDescription}
                </p>

                {/* Campus Highlights Grid */}
                <div className="grid sm:grid-cols-2 gap-6 mb-8">
                  <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-sm">
                    <div className="text-xs font-bold uppercase text-amber-800 tracking-wider mb-1">{isId && messages?.campusOneLabel ? messages.campusOneLabel : "Campus-I"}</div>
                    <h3 className="font-heading font-bold text-lg text-amber-950 mb-2">{isEn ? "Deluxe Garden Sanctuary" : retreatUI.campusOneTitle}</h3>
                    <p className="text-xs sm:text-sm text-stone-600 mb-4">
                      {isEn ? "Traditional Balinese stone villas nestled amongst lush tropical frangipani and palm gardens. Features private balconies and serene open-air bamboo shalas." : retreatUI.campusOneDesc}
                    </p>
                    <div className="text-xs font-semibold text-stone-700 space-y-1">
                      {(isEn ? ["✓ King Bed or Twin Bed options", "✓ Semi-open Balinese hot shower bath", "✓ Peaceful jungle view patio"] : retreatUI.campusOneFeatures).map((f, fIdx) => (
                        <div key={fIdx}>{tx("retreat", f)}</div>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-sm">
                    <div className="text-xs font-bold uppercase text-amber-800 tracking-wider mb-1">{isId && messages?.campusTwoLabel ? messages.campusTwoLabel : "Campus-II"}</div>
                    <h3 className="font-heading font-bold text-lg text-amber-950 mb-2">{isEn ? "New Luxury Pool Campus" : retreatUI.campusTwoTitle}</h3>
                    <p className="text-xs sm:text-sm text-stone-600 mb-4">
                      {isEn ? "Brand new boutique rooms situated right along our sparkling swimming pool with contemporary teakwood styling, sun loungers, and high-speed Wi-Fi." : retreatUI.campusTwoDesc}
                    </p>
                    <div className="text-xs font-semibold text-stone-700 space-y-1">
                      {(isEn ? ["✓ Direct swimming pool steps", "✓ Modern rainfall shower suite", "✓ Private sun deck and lounger area"] : retreatUI.campusTwoFeatures).map((f, fIdx) => (
                        <div key={fIdx}>{tx("retreat", f)}</div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Amenities Badges */}
                <div className="p-6 rounded-2xl bg-[#FAF6F0] border border-amber-900/10">
                  <h3 className="font-bold text-sm uppercase text-amber-950 tracking-wider mb-4">
                    {isEn ? "Campus Amenities & Facilities" : retreatUI.campusAmenitiesTitle}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs sm:text-sm font-medium text-stone-700">
                    {(isEn ? [
                      "🏊 Swimming Pool (10 AM - 8 PM)",
                      "❄️ Silent Air Conditioning",
                      "📶 High-Speed Campus Wi-Fi",
                      "🧘 Bamboo Open-Air Yoga Shala",
                      "🚿 Hot Rainfall Showers",
                      "🧹 Daily Housekeeping Service"
                    ] : retreatUI.amenitiesList).map((amenity, aIdx) => (
                      <span key={aIdx} className="flex items-center gap-2">{amenity}</span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </section>

          {/* ========================================================
              SECTION 8: OUR YOGA TEACHERS / GURUS
          ======================================================== */}
          <section id="teachers" className="scroll-mt-20" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 650px" }}>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="text-xs uppercase font-bold tracking-widest text-amber-800">
                {isEn ? "Authentic Mentorship" : (currentLocale === 'nl' ? "Authentieke Begeleiding" : (isId && messages?.teachersEyebrow ? messages.teachersEyebrow : "Authentic Mentorship"))}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-amber-950 uppercase tracking-tight mt-1">
                {isEn ? "Our Yoga Teachers" : (messages?.leadTeachers || (currentLocale === 'nl' ? "Onze Yogadocenten" : "Our Yoga Teachers"))}
              </h2>
              <p className="text-stone-600 text-sm sm:text-base mt-2">
                {isEn
                  ? (retreat.locationKey === 'varkala'
                      ? "Learn under authentic yoga masters and Ayurvedic teachers with decades of dedicated practice."
                      : "Learn under authentic Himalayan-trained yogacharyas and master teachers with decades of dedicated teaching experience.")
                  : (retreatUI.facultySub[retreat.locationKey] || retreatUI.facultySub.bali)}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {RETREAT_TEACHERS.map((teacher, idx) => {
                const tUI = retreatUI.teachers[idx];
                const tMsg = isId && Array.isArray(messages?.teachers) ? messages.teachers[idx] : null;
                const role = (tMsg?.role && tMsg.role !== teacher.role)
                  ? tMsg.role
                  : ((!isEn && tUI?.role) ? tUI.role : teacher.role);
                let bio = teacher.bio;
                if (!isEn && tUI?.bio) {
                  bio = typeof tUI.bio === 'string' ? tUI.bio : (tUI.bio[retreat.locationKey] || tUI.bio.bali);
                } else if (isEn && retreat.locationKey === 'varkala') {
                  if (teacher.name.includes("Sachin")) {
                    bio = "With over 12 years of dedicated yogic sadhana, Sachin Ji bridges ancient Vedic wisdom with modern mindfulness, guiding practitioners to deep somatic restoration.";
                  } else if (teacher.name.includes("Rohit")) {
                    bio = "Trained in classical yoga and breath sciences, Rohit Ji teaches subtle breath mechanics and deep somatic release that melt nervous tension.";
                  }
                }
                if (tMsg) {
                  if (retreat.locationKey === 'varkala' && tMsg.bioVarkala && tMsg.bioVarkala !== "With over 12 years of dedicated yogic sadhana, Sachin Ji bridges ancient Vedic wisdom with modern mindfulness, guiding practitioners to deep somatic restoration." && tMsg.bioVarkala !== "Trained in classical yoga and breath sciences, Rohit Ji teaches subtle breath mechanics and deep somatic release that melt nervous tension.") {
                    bio = tMsg.bioVarkala;
                  } else if (tMsg.bio && tMsg.bio !== teacher.bio) {
                    bio = tMsg.bio;
                  }
                }
                const credentials = (tMsg?.credentials) ? tMsg.credentials : teacher.credentials;
                const specialties = (Array.isArray(tMsg?.specialties) && tMsg.specialties.length > 0) ? tMsg.specialties : teacher.specialties;
                const imageAlt = (tMsg?.imageAlt) ? tMsg.imageAlt : teacher.name;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl overflow-hidden bg-white border border-stone-200/90 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
                  >
                    <div className="relative h-64 w-full bg-stone-100">
                      <Image
                        src={teacher.image}
                        alt={imageAlt}
                        fill sizes="(max-width: 768px) 100vw, 33vw" 
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-heading font-bold text-lg text-amber-950">
                          {teacher.name}
                        </h3>
                        <p className="text-xs font-bold text-amber-800 mb-1">{role}</p>
                        <p className="text-[11px] text-stone-500 font-mono mb-3">{credentials}</p>
                        <p className="text-xs text-stone-600 leading-relaxed line-clamp-3">
                          {bio}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-stone-100 flex flex-wrap gap-1">
                        {specialties.map((spec: string, sIdx: number) => (
                          <span key={sIdx} className="text-[10px] bg-amber-50 text-amber-900 px-2 py-0.5 rounded font-medium">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ========================================================
              SECTION 9: CAMPUS PHOTO GALLERY
          ======================================================== */}
          {!rishikeshEn && (
          <section id="gallery" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 650px" }}>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="text-xs uppercase font-bold tracking-widest text-amber-800">
                {isEn ? "Visual Tour" : (currentLocale === 'nl' ? "Foto-impressie" : currentLocale === 'fr' ? "Visite Virtuelle" : currentLocale === 'de' ? "Bildergalerie" : currentLocale === 'es' ? "Tour Visual" : currentLocale === 'it' ? "Tour Fotografico" : currentLocale === 'ja' ? "写真ツアー" : currentLocale === 'ko' ? "사진 투어" : currentLocale === 'zh' ? "实景导览" : currentLocale === 'ru' ? "Фотогалерея" : currentLocale === 'id' ? "Tur Visual" : "Visual Tour")}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-amber-950 uppercase tracking-tight mt-1">
                {isEn ? `YogaGarhi ${retreat.locationName} Gallery` : extraUI.galleryTitle.replace('{loc}', displayName)}
              </h2>
              <p className="text-stone-600 text-sm sm:text-base mt-2">
                {isEn
                  ? `Glimpses of life inside our peaceful ${retreat.locationName} sanctuary, lush tropical pools, and spiritual workshops.`
                  : extraUI.galleryDesc.replace('{loc}', displayName)}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {CAMPUS_GALLERY.map((item, idx) => {
                const gUI = (!isEn && retreatUI.gallery && retreatUI.gallery[idx]) ? retreatUI.gallery[idx] : null;
                const gMsg = isId && Array.isArray(messages?.galleryItems) ? messages.galleryItems[idx] : null;
                const gTitle = (gMsg?.title && gMsg.title !== item.title) ? gMsg.title : (gUI ? gUI.title : item.title);
                const gDesc = (gMsg?.desc && gMsg.desc !== item.desc) ? gMsg.desc : (gUI ? gUI.desc : item.desc);
                const gAlt = (gMsg?.imageAlt && gMsg.imageAlt !== item.title) ? gMsg.imageAlt : gTitle;
                return (
                  <div
                    key={idx}
                    className="group relative h-48 sm:h-64 rounded-2xl overflow-hidden shadow-sm border border-stone-200"
                  >
                    <Image
                      src={item.url}
                      alt={gAlt}
                      fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                      <h3 className="font-bold text-xs sm:text-sm font-heading">{gTitle}</h3>
                      <p className="text-[11px] text-stone-200 hidden sm:block">{gDesc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
          )}

          {/* ========================================================
              SECTION 10: COURSE RESCHEDULE POLICY & ARRIVAL GUIDE
          ======================================================== */}
          <section id="policy" className="grid md:grid-cols-2 gap-8" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 650px" }}>
            {/* Policy */}
            <div className="p-7 sm:p-8 rounded-3xl bg-[#FAF6F0] border border-amber-900/10">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="w-6 h-6 text-amber-800 flex-shrink-0" />
                <h2 className="font-heading text-lg sm:text-xl font-bold text-amber-950 uppercase">
                  {isEn ? "Cancellation & Deposit Terms" : (messages?.reschedulePolicyTitle || (currentLocale === 'nl' ? "Herboekingsvoorwaarden" : "Cancellation & Deposit Terms"))}
                </h2>
              </div>
              <p className="text-stone-700 text-sm sm:text-base leading-relaxed mb-4">
                {isEn
                  ? (retreat.policy?.reschedule || DEFAULT_RESCHEDULE_POLICY)
                  : (currentLocale === 'nl'
                      ? "Elke deelnemer heeft recht op één kosteloze herboeking van de cursusdata bij melding tot 15 dagen voor aanvang."
                      : (messages?.reschedulePolicyText || retreat.policy?.reschedule || DEFAULT_RESCHEDULE_POLICY))}
              </p>
              <div className="text-xs text-stone-600 bg-white p-4 rounded-xl border border-stone-200">
                🔒 <strong>{isEn ? "Emergency Deposit Protection:" : retreatUI.studentGuaranteeTitle}</strong> {isEn ? "If you must cancel due to a flight or medical emergency, your deposit (20% of the total fee) can be moved to any future retreat date within 12 months." : retreatUI.studentGuaranteeText}
              </div>
            </div>

            {/* Arrival Guide */}
            <div className="p-7 sm:p-8 rounded-3xl bg-[#FAF6F0] border border-amber-900/10">
              <div className="flex items-center gap-3 mb-4">
                <Compass className="w-6 h-6 text-amber-800 flex-shrink-0" />
                <h2 className="font-heading text-lg sm:text-xl font-bold text-amber-950 uppercase">
                  {isEn ? `How to Arrive at YogaGarhi ${retreat.locationName}` : extraUI.howToArriveTitle.replace('{loc}', displayName)}
                </h2>
              </div>
              <p className="text-stone-700 text-sm sm:text-base leading-relaxed mb-4">
                {isEn
                  ? (retreat.policy?.airportGuide || "The best and most convenient way to travel to YogaGarhi is to take a flight to the nearest airport. We arrange comfortable transfers.")
                  : extraUI.howToArriveDesc.replace('{loc}', displayName)}
              </p>
              <div className="text-xs text-stone-600 bg-white p-4 rounded-xl border border-stone-200">
                🚕 <strong>{isEn ? "Private Airport Pickup:" : retreatUI.airportPickupTitle}</strong> {isEn ? "We arrange reliable, air-conditioned private taxi transfers directly from airport arrivals to our campus reception." : retreatUI.airportPickupText}
              </div>
            </div>
          </section>

          {/* ========================================================
              SECTION 11: FREQUENTLY ASKED QUESTIONS
          ======================================================== */}
          <section id="faqs" className="max-w-4xl" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 650px" }}>
            <div className="mb-8">
              <span className="text-xs uppercase font-bold tracking-widest text-amber-800">
                {isId && messages?.faqEyebrow ? messages.faqEyebrow : "Got Questions?"}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-amber-950 uppercase tracking-tight mt-1">
                {isEn ? "Frequently Asked Questions" : (messages?.faqTitle || "Frequently Asked Questions")}
              </h2>
            </div>

            {isEn && (
              <p className="mb-6 text-sm sm:text-base text-stone-700 leading-relaxed">
                First time on a retreat? Read our guide to{" "}
                <Link
                  href="/blogs/yoga-retreats-for-beginners"
                  className="text-amber-900 font-semibold underline underline-offset-2 hover:text-amber-700"
                >
                  yoga retreats for beginners
                </Link>
                .
              </p>
            )}
            <RetreatFAQAccordion displayFaqs={displayFaqs} keepClosedInHtml={!!rishikeshEn} />
          </section>

          {/* ========================================================
              SECTION 12: EXPLORE OTHER DURATIONS
          ======================================================== */}
          <section className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-amber-900 to-amber-950 text-white shadow-xl" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 650px" }}>
            <div className="max-w-3xl">
              <span className="text-amber-300 text-xs uppercase font-bold tracking-widest">
                {isEn ? "Flexible Durations" : (currentLocale === 'nl' ? "Flexibele Verblijfsduur" : currentLocale === 'de' ? "Flexible Reisedauer" : currentLocale === 'fr' ? "Durées Flexibles" : currentLocale === 'es' ? "Duraciones Flexibles" : currentLocale === 'it' ? "Durate Flessibili" : currentLocale === 'ja' ? "選べる滞在期間" : currentLocale === 'ko' ? "유연한 일정 선택" : currentLocale === 'zh' ? "灵活行程选择" : currentLocale === 'ru' ? "Гибкие сроки" : currentLocale === 'id' ? "Durasi Fleksibel" : "Flexible Durations")}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold uppercase mt-1 mb-3">
                {isEn ? `Explore Other ${retreat.locationName} Retreat Options` : extraUI.exploreOtherTitle.replace('{loc}', displayName)}
              </h2>
              <p className="text-amber-100 text-sm sm:text-base mb-6">
                {isEn
                  ? "Choose the timeframe that matches your life. Whether a quick 3-day weekend reset, our signature 7-day rejuvenation, or an immersive 14-day transformation."
                  : (currentLocale === 'nl'
                      ? "Kies de duur die past bij jouw plannen: een 3-daagse weekend reset, onze 7-daagse verjongingsretraite, of een 14-daagse diepe transformatie."
                      : currentLocale === 'de'
                      ? "Wählen Sie den Zeitraum, der zu Ihnen passt: Ein 3-Tage-Wochenend-Reset, unser 7-Tage-Regenerations-Retreat oder eine 14-Tage-Transformation."
                      : currentLocale === 'fr'
                      ? "Choisissez la formule idéale : un week-end ressourçant de 3 jours, notre retraite phare de 7 jours ou une transformation profonde de 14 jours."
                      : currentLocale === 'es'
                      ? "Elige la duración que mejor se adapte a ti: una escapada de 3 días, nuestro retiro insignia de 7 días o una transformación de 14 días."
                      : currentLocale === 'it'
                      ? "Scegli la durata ideale: un reset di 3 giorni, il nostro ritiro rigenerante di 7 giorni o una trasformazione profonda di 14 giorni."
                      : currentLocale === 'ja'
                      ? "3日間の週末リセット、7日間のリフレッシュ、14日間の深い変容プログラムからお選びいただけます。"
                      : currentLocale === 'ko'
                      ? "3일 주말 리셋, 7일 시그니처 힐링, 14일 딥 트랜스포메이션 중 나에게 맞는 일정을 선택하세요."
                      : currentLocale === 'zh'
                      ? "无论是3天周末焕活、7天招牌身心疗愈，还是14天深度蜕变，均可随心选择。"
                      : currentLocale === 'ru'
                      ? "Выберите подходящую продолжительность: 3-дневная перезагрузка, фирменный 7-дневный ретрит или глубокая 14-дневная трансформация."
                      : currentLocale === 'id'
                      ? tx("retreat", "Pilih durasi yang sesuai: reset akhir pekan 3 hari, peremajaan 7 hari, atau transformasi mendalam 14 hari.")
                      : "Choose the timeframe that matches your life. Whether a quick 3-day weekend reset, our signature 7-day rejuvenation, or an immersive 14-day transformation.")}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={`${linkPrefix}/retreat/${retreat.locationKey}/3-days`}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    retreat.durationKey === "3-days"
                      ? "bg-amber-400 text-stone-950 shadow-md"
                      : "bg-white/10 hover:bg-white/20 text-white"
                  }`}
                >
                  {isEn ? "3 Days Weekend Reset" : retreatUI.durationButtons["3-days"]}
                </Link>
                <Link
                  href={`${linkPrefix}/retreat/${retreat.locationKey}/7-days`}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    retreat.durationKey === "7-days"
                      ? "bg-amber-400 text-stone-950 shadow-md"
                      : "bg-white/10 hover:bg-white/20 text-white"
                  }`}
                >
                  {isEn ? "7 Days Signature Renewal" : retreatUI.durationButtons["7-days"]}
                </Link>
                <Link
                  href={`${linkPrefix}/retreat/${retreat.locationKey}/14-days`}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    retreat.durationKey === "14-days"
                      ? "bg-amber-400 text-stone-950 shadow-md"
                      : "bg-white/10 hover:bg-white/20 text-white"
                  }`}
                >
                  {isEn ? "14 Days Deep Transformation" : retreatUI.durationButtons["14-days"]}
                </Link>
              </div>
            </div>
          </section>

          {/* ========================================================
              CROSS-LINK: YOGA TEACHER TRAINING IN THIS LOCATION
          ======================================================== */}
          <section className="py-16 bg-stone-100 dark:bg-stone-900 border-t border-border" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 650px" }}>
            <div className="container mx-auto px-4 max-w-5xl text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-primary block mb-2">
                {isEn ? "Yoga Alliance Registered Programs" : (currentLocale === 'nl' ? "Yoga Alliance Geregistreerde Opleidingen" : (isId && messages?.yogaAlliancePrograms ? messages.yogaAlliancePrograms : "Yoga Alliance Registered Programs"))}
              </span>
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                {isEn
                  ? (retreat.locationKey === 'varkala'
                      ? 'Looking to Become a Certified Yoga Teacher in Varkala?'
                      : `Looking to Become a Certified Yoga Teacher in ${retreat.locationName}?`)
                  : extraUI.teacherTrainingTitle.replace('{loc}', displayName)}
              </h3>
              <p className="text-muted-foreground text-sm max-w-2xl mx-auto mb-8">
                {isEn
                  ? (retreat.locationKey === 'varkala'
                      ? 'Deepen your personal practice with our 100-Hour, 200-Hour, and 300-Hour Yoga Alliance registered residential teacher training courses in Varkala, Kerala.'
                      : `Explore our Yoga Alliance registered teacher training immersions in ${retreat.locationName}.`)
                  : extraUI.teacherTrainingDesc.replace('{loc}', displayName)}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                {(() => {
                  const cl = retreatUI.crossLinks;
                  const ct = (isId && messages?.crossLinkTitles) ? messages.crossLinkTitles : null;
                  const v100 = ct?.varkala100 || "100-Hour YTT Varkala";
                  const v200 = ct?.varkala200 || "200-Hour YTT Varkala";
                  const v300 = ct?.varkala300 || "300-Hour YTT Varkala";
                  const d100 = ct?.default100 || "100-Hour YTT";
                  const d200 = ct?.default200 || "200-Hour YTT";
                  const d300 = ct?.default300 || "300-Hour YTT";
                  const srTpl = (isId && messages?.crossLinkSrOnly) ? messages.crossLinkSrOnly : " about {course} in {loc}";
                  return retreat.locationKey === 'varkala' ? (
                    <>
                      <div className="p-5 rounded-2xl bg-card border border-border/80 shadow-sm flex flex-col justify-between">
                        <div>
                          <span className="text-xs font-bold text-primary">{isEn ? "12 Days" : cl.days12}</span>
                          <h4 className="font-heading font-bold text-base text-foreground mt-1 mb-2">{v100}</h4>
                          <p className="text-xs text-muted-foreground mb-4">{isEn ? "Beachside beginner immersion with foundational Kerala Ayurveda." : cl.desc100Varkala}</p>
                        </div>
                        <Link href={`${linkPrefix}/100-hour-yoga-teacher-training-in-varkala`} className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                          <span>{isEn ? "From $599 • Learn More" : cl.fromLearnMore.replace('{price}', '$599')}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      <div className="p-5 rounded-2xl bg-card border-2 border-primary shadow-md flex flex-col justify-between relative">
                        <span className="absolute -top-2.5 right-4 px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold">{isEn ? "Most Popular" : cl.mostPopular}</span>
                        <div>
                          <span className="text-xs font-bold text-primary">{isEn ? "24 Days" : cl.days24}</span>
                          <h4 className="font-heading font-bold text-base text-foreground mt-1 mb-2">{v200}</h4>
                          <p className="text-xs text-muted-foreground mb-4">{isEn ? "Yoga Alliance RYT 200 certification with Ayurvedic immersion." : cl.desc200Varkala}</p>
                        </div>
                        <Link href={`${linkPrefix}/200-hour-yoga-teacher-training-in-varkala`} className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                          <span>{isEn ? "From $999 • Learn More" : cl.fromLearnMore.replace('{price}', '$999')}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      <div className="p-5 rounded-2xl bg-card border border-border/80 shadow-sm flex flex-col justify-between">
                        <div>
                          <span className="text-xs font-bold text-primary">{isEn ? "28 Days" : cl.days28}</span>
                          <h4 className="font-heading font-bold text-base text-foreground mt-1 mb-2">{v300}</h4>
                          <p className="text-xs text-muted-foreground mb-4">{isEn ? "300-Hour Certificate of Completion from YogaGarhi." : cl.desc300Varkala}</p>
                        </div>
                        <Link href={`${linkPrefix}/300-hour-yoga-teacher-training-in-varkala`} className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                          <span>{isEn ? "From $1,099 • Learn More" : cl.fromLearnMore.replace('{price}', '$1,099')}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="p-5 rounded-2xl bg-card border border-border/80 shadow-sm flex flex-col justify-between">
                        <div>
                          <span className="text-xs font-bold text-primary">{isEn ? "12 Days" : cl.days12}</span>
                          <h4 className="font-heading font-bold text-base text-foreground mt-1 mb-2">{d100}</h4>
                          <p className="text-xs text-muted-foreground mb-4">{isEn ? "Comprehensive foundation training for dedicated practitioners." : cl.desc100}</p>
                        </div>
                        <Link href={`${linkPrefix}/100-hour-yoga-teacher-training-in-${retreat.locationKey}`} className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                          <span>{isEn ? "Learn More" : cl.learnMore}<span className="sr-only">{srTpl.replace('{course}', d100).replace('{loc}', isEn ? retreat.locationName : displayName)}</span></span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      <div className="p-5 rounded-2xl bg-card border-2 border-primary shadow-md flex flex-col justify-between">
                        <div>
                          <span className="text-xs font-bold text-primary">{retreat.locationKey === 'bali' ? (isEn ? "24 Days" : cl.days24) : (isEn ? "22 Days" : cl.days22)}</span>
                          <h4 className="font-heading font-bold text-base text-foreground mt-1 mb-2">{d200}</h4>
                          <p className="text-xs text-muted-foreground mb-4">{isEn ? "Our flagship Yoga Alliance registered teacher training." : cl.desc200}</p>
                        </div>
                        <Link href={`${linkPrefix}/200-hour-yoga-teacher-training-in-${retreat.locationKey}`} className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                          <span>{isEn ? "Learn More" : cl.learnMore}<span className="sr-only">{srTpl.replace('{course}', d200).replace('{loc}', isEn ? retreat.locationName : displayName)}</span></span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      <div className="p-5 rounded-2xl bg-card border border-border/80 shadow-sm flex flex-col justify-between">
                        <div>
                          <span className="text-xs font-bold text-primary">{isEn ? "28 Days" : cl.days28}</span>
                          <h4 className="font-heading font-bold text-base text-foreground mt-1 mb-2">{d300}</h4>
                          <p className="text-xs text-muted-foreground mb-4">{isEn ? "Advanced teacher training pathway to RYT 500 credential." : cl.desc300}</p>
                        </div>
                        <Link href={`${linkPrefix}/300-hour-yoga-teacher-training-in-${retreat.locationKey}`} className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
                          <span>{isEn ? "Learn More" : cl.learnMore}<span className="sr-only">{srTpl.replace('{course}', d300).replace('{loc}', isEn ? retreat.locationName : displayName)}</span></span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
          </section>

        </article>
      </main>

      {/* ========================================================
          FLOATING WHATSAPP CHAT BUTTON (Bali Yoga School Style)
      ======================================================== */}
      <aside aria-label={isId && messages?.whatsappAsideAria ? messages.whatsappAsideAria : "WhatsApp Contact"} className="fixed bottom-6 right-6 z-50">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 bg-[#25d366] hover:bg-[#1ebe5d] text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105"
          aria-label={isId && messages?.whatsappChatAria ? messages.whatsappChatAria : "Chat with YogaGarhi on WhatsApp"}
        >
          <div className="relative">
            <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
            </span>
          </div>
          <span className="font-bold text-sm hidden sm:inline-block">
            {isEn ? "Chat on WhatsApp" : (messages?.whatsappNow || "Chat on WhatsApp")}
          </span>
        </a>
      </aside>
    </Layout>
  );
}
