import { withIdText, idText } from "#id-text";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";
import type { Metadata } from "next";
import MainLayout from "@/components/MainLayout";
import Footer from "@/components/layout/Footer";
import PartnershipsSection from "@/components/home/PartnershipsSection";
import { Providers } from "@/components/Providers";
import UtmTracker from "@/components/UtmTracker";
import WhatsAppButton from "@/components/WhatsAppButton";
import SvgSprite from "@/components/SvgSprite";
import ChatBranding from "@/components/ChatBranding";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { isLocaleReviewed } from "@/config/i18nConfig";
import { applyQualityGate, getReviewedHreflang } from "@/utils/seoQualityGate";
import { DEFER_CHUNKS_FALLBACK, FALLBACK_SCRIPT_ID } from "@/lib/defer-chunks";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal"],
  variable: "--font-heading",
  display: "swap",
  preload: true,
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isReviewed = isLocaleReviewed(locale);
  const tx = idText(locale);

  const baseMetadata: Metadata = {
    metadataBase: new URL("https://www.yogagarhi.com"),
    title: {
      default: tx("meta", "YogaGarhi - Yoga Teacher Training Bali"),
      template: "%s | YogaGarhi",
    },
    alternates: {
      canonical: locale === "en" ? "https://www.yogagarhi.com" : `https://www.yogagarhi.com/${locale}`,
      languages: isReviewed ? getReviewedHreflang("") : undefined,
    },
    description:
      tx("meta", "Transform your life with authentic yoga teacher training in Bali. 100, 200 & 300 hour Yoga Alliance registered programs at YogaGarhi."),
    keywords: [
      tx("meta", "yoga teacher training Bali"),
      tx("meta", "YTTC Ubud"),
      tx("meta", "200 hour yoga certification"),
      tx("meta", "yoga alliance registered"),
      tx("meta", "yoga retreat Bali"),
      tx("meta", "yoga school Indonesia"),
      "RYT 200",
      tx("meta", "yoga ashram Bali"),
      tx("meta", "meditation training"),
      tx("meta", "pranayama course"),
      "YogaGarhi",
      tx("meta", "100 hour YTTC"),
      tx("meta", "300 hour YTTC"),
      tx("meta", "yoga teacher training Gianyar"),
    ],
    authors: [{ name: "YogaGarhi" }],
    creator: "YogaGarhi",
    publisher: "YogaGarhi",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon.png", sizes: "192x192", type: "image/png" },
        { url: "/icon.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/icon.png", sizes: "512x512", type: "image/png" }],
    },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : locale,
      url: locale === "en" ? "https://www.yogagarhi.com" : `https://www.yogagarhi.com/${locale}`,
      siteName: "YogaGarhi",
      title: tx("meta", "YogaGarhi - Yoga Teacher Training in Bali, Ubud"),
      description:
        tx("meta", "Transform your life with authentic yoga teacher training in Bali. 100, 200 & 300 hour Yoga Alliance registered programs at YogaGarhi."),
      images: [
        {
          url: "https://www.yogagarhi.com/og-image.jpg",
          width: 1200,
          height: 630,
          alt: tx("meta", "YogaGarhi - Yoga Teacher Training Bali"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: tx("meta", "YogaGarhi - Yoga Teacher Training in Bali, Ubud"),
      description:
        tx("meta", "Transform your life with authentic yoga teacher training in Bali. 100, 200 & 300 hour Yoga Alliance registered programs."),
      images: ["https://www.yogagarhi.com/og-image.jpg"],
      creator: "@YogaGarhi",
      site: "@YogaGarhi",
    },
    robots: isReviewed
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        }
      : {
          index: false,
          follow: true,
          googleBot: {
            index: false,
            follow: true,
          },
        },
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION &&
    !process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION.includes("your-google-verification")
      ? {
          verification: {
            google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
          },
        }
      : {}),
  };

  return baseMetadata;
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const tx = idText(locale);
  const messages: any = await getMessages();
  const docLang = locale;

  // Pick only layout messages for root client provider to keep First Load JS & HTML payload tiny
  const layoutMessages = {
    nav: messages.nav,
    navDropdown: messages.navDropdown,
    promo: messages.promo,
    switcher: messages.switcher,
    common: messages.common,
    dialogs: messages.dialogs,
    stickyContact: messages.stickyContact,
    home: {
      ready: messages.home?.ready,
    },
  };

  return (
    <html lang={docLang} className={`${cormorant.variable} ${plusJakarta.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#0f766e" />
        <meta name="naver-site-verification" content="818943e1707585bd047312aadb3877ff0cd37f1f" />
        <meta name="msvalidate.01" content="47840B6346918D9747CDDB62C18CD5CD" />
        <script
          id="init-datalayer"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];`,
          }}
        />
        {/* Safety net for the deferred chunk loader (src/lib/defer-chunks.ts) */}
        <script
          id={FALLBACK_SCRIPT_ID}
          dangerouslySetInnerHTML={{
            __html: DEFER_CHUNKS_FALLBACK,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "EducationalOrganization",
                  "@id": "https://www.yogagarhi.com/#organization",
                  "name": "YogaGarhi",
                  "url": "https://www.yogagarhi.com",
                  "logo": "https://www.yogagarhi.com/yogagarhi-logo-hd-preview.png",
                  "image": "https://www.yogagarhi.com/og-image.jpg",
                  "description": tx("jsonld", "Yoga Alliance registered 100, 200 & 300 Hour Yoga Teacher Training school and spiritual ashram in Gianyar Bali, Rishikesh & Varkala Kerala India."),
                  "telephone": "+91-7895350563",
                  "email": "yogagarhi@gmail.com",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Gianyar",
                    "addressLocality": "Gianyar",
                    "addressRegion": "Bali",
                    "postalCode": "80515",
                    "addressCountry": "ID"
                  },
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": "+91-7895350563",
                    "contactType": "customer service",
                    "areaServed": "Worldwide",
                    "availableLanguage": ["English", "Hindi", "Indonesian"]
                  },
                  "sameAs": [
                    "https://www.instagram.com/yogagarhi",
                    "https://www.facebook.com/yogagarhi",
                    "https://www.youtube.com/@yogagarhi",
                    "https://in.pinterest.com/yogagarhi"
                  ],
                  "knowsAbout": [
                    "https://en.wikipedia.org/wiki/Hatha_yoga",
                    "https://en.wikipedia.org/wiki/Ashtanga_vinyasa_yoga",
                    "https://en.wikipedia.org/wiki/Pranayama",
                    "https://en.wikipedia.org/wiki/Yoga_Sutras_of_Patanjali",
                    "https://en.wikipedia.org/wiki/Yoga_Alliance"
                  ],
                  "slogan": tx("jsonld", "Authentic Himalayan Yoga Teacher Training in Bali & Rishikesh")
                },
                {
                  "@type": "LocalBusiness",
                  "@id": "https://www.yogagarhi.com/#localbusiness-bali",
                  "name": tx("jsonld", "YogaGarhi Ashram & Yoga School - Bali"),
                  "image": "https://www.yogagarhi.com/hero-yoga-group.jpg",
                  "url": "https://www.yogagarhi.com/100-hour-yoga-teacher-training-in-bali",
                  "telephone": "+91-7895350563",
                  "priceRange": "$$",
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
                  },
                  "openingHoursSpecification": {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": [
                      "Monday",
                      "Tuesday",
                      "Wednesday",
                      "Thursday",
                      "Friday",
                      "Saturday",
                      "Sunday"
                    ],
                    "opens": "00:00",
                    "closes": "23:59"
                  },
                  "sameAs": [
                    "https://www.youtube.com/@yogagarhi",
                    "https://in.pinterest.com/yogagarhi",
                    "https://www.instagram.com/yogagarhi",
                    "https://www.facebook.com/yogagarhi"
                  ]
                },
                {
                  "@type": "LocalBusiness",
                  "@id": "https://www.yogagarhi.com/#localbusiness-rishikesh",
                  "name": tx("jsonld", "YogaGarhi Yoga School - Rishikesh"),
                  "image": "https://res.cloudinary.com/dngsqdwbb/image/upload/f_auto,q_auto/yogagarhi/assets/rishikesh-surroundings.png",
                  "url": "https://www.yogagarhi.com/200-hour-yoga-teacher-training-in-rishikesh",
                  "telephone": "+91-7895350563",
                  "priceRange": "$$",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Tapovan",
                    "addressLocality": "Rishikesh",
                    "addressRegion": "Uttarakhand",
                    "postalCode": "249192",
                    "addressCountry": "IN"
                  },
                  "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": 30.1312,
                    "longitude": 78.3245
                  },
                  "openingHoursSpecification": {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": [
                      "Monday",
                      "Tuesday",
                      "Wednesday",
                      "Thursday",
                      "Friday",
                      "Saturday",
                      "Sunday"
                    ],
                    "opens": "00:00",
                    "closes": "23:59"
                  },
                  "sameAs": [
                    "https://www.youtube.com/@yogagarhi",
                    "https://in.pinterest.com/yogagarhi",
                    "https://www.instagram.com/yogagarhi",
                    "https://www.facebook.com/yogagarhi"
                  ]
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.yogagarhi.com/#website",
                  "url": "https://www.yogagarhi.com",
                  "name": "YogaGarhi",
                  "description": tx("jsonld", "Authentic Yoga Teacher Training & Yoga Retreats in Bali & Rishikesh"),
                  "publisher": {
                    "@id": "https://www.yogagarhi.com/#organization"
                  },
                  "inLanguage": locale === 'en' ? 'en-US' : locale
                }
              ]
            })
          }}
        />
      </head>
      <body className="font-body bg-background text-foreground antialiased scroll-smooth" suppressHydrationWarning>
        <SvgSprite />
        <UtmTracker />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-T9PKFR8P"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          id="delayed-gtm"
          dangerouslySetInnerHTML={{
            __html: `(function(){
  var gtmLoaded = false;
  var timerId = null;
  var events = ['scroll','click','touchstart','keydown','wheel'];

  function triggerGTM(e){
    if (e && !e.isTrusted) return;
    loadGTM();
  }

  function loadGTM(){
    if (gtmLoaded) return;
    gtmLoaded = true;
    events.forEach(function(ev){
      window.removeEventListener(ev, triggerGTM, { passive: true });
    });
    if (timerId) clearTimeout(timerId);
    (function(w,d,s,l,i){
      w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
      var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
      j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
      f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-T9PKFR8P');
  }

  function initGTM(){
    timerId = setTimeout(loadGTM, 5000);
    events.forEach(function(ev){
      window.addEventListener(ev, triggerGTM, { once: true, passive: true });
    });
  }

  if (document.readyState === 'complete') {
    initGTM();
  } else {
    window.addEventListener('load', function(){
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(initGTM, { timeout: 2000 });
      } else {
        setTimeout(initGTM, 500);
      }
    }, { once: true, passive: true });
  }
})();`
          }}
        />
        <NextIntlClientProvider locale={docLang} messages={withIdText(layoutMessages, docLang)}>
          <Providers>
            <MainLayout footerSlot={<><PartnershipsSection /><Footer /></>}>
              {children}
            </MainLayout>
            <WhatsAppButton />
          </Providers>
        </NextIntlClientProvider>
        {/* Website chat assistant (site-wide, loaded once). It costs main-thread time on phones,
            so it is only fetched on the visitor's first scroll, tap, click or key press.
            ChatBranding listens for "yg:chat-loading" to start styling it. */}
        <script
          id="yg-chat-widget-loader"
          dangerouslySetInnerHTML={{
            __html: `(function(){
  var events = ['scroll','touchstart','pointerdown','keydown','wheel'];
  var done = false;
  function load(e){
    if (done || (e && !e.isTrusted)) return;
    done = true;
    events.forEach(function(ev){ window.removeEventListener(ev, load, { passive: true }); });
    var s = document.createElement('script');
    s.id = 'yg-chat-widget';
    s.src = 'https://api.20-207-206-183.sslip.io/widget.js';
    s.async = true;
    s.setAttribute('data-bot', 'b_VlkGju8QPD6XMlos');
    s.setAttribute('data-bottom', '90');
    s.setAttribute('data-mobile-bottom', '20');
    window.__ygChatLoading = true;
    document.body.appendChild(s);
    try { window.dispatchEvent(new Event('yg:chat-loading')); } catch (err) {}
  }
  events.forEach(function(ev){ window.addEventListener(ev, load, { passive: true }); });
})();`
          }}
        />
        <ChatBranding />
      </body>
    </html>
  );
}
