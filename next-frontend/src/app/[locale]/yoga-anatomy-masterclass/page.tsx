import { Metadata } from "next";
import YogaAnatomyMasterclass from "@/components/pages/YogaAnatomyMasterclass";
import { getUpcomingSunday } from "@/lib/upcoming-sunday";
import { NextIntlClientProvider } from "next-intl";
import { idText, withIdText } from "#id-text";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const tx = idText(locale);
  return {
    metadataBase: new URL("https://www.yogagarhi.com"),
    title: {
      absolute: tx("meta", "Yoga Anatomy & Biomechanics Masterclass | YogaGarhi"),
    },
    description: tx("meta", "Live 2-Hour intensive on Applied Yoga Anatomy & Joint Biomechanics by Ex-Army Yoga Specialist Acharya Sachin Kotiyal. Book seat for ₹99."),
    keywords: "yoga anatomy masterclass, yoga biomechanics, injury prevention yoga, sachin kotiyal, functional yoga anatomy, yogagarhi",
    alternates: {
      canonical: "https://www.yogagarhi.com/yoga-anatomy-masterclass",
    },
    openGraph: {
      title: tx("meta", "Applied Functional Yoga Anatomy Masterclass | ₹99 Special"),
      description: tx("meta", "Master Applied Yoga Anatomy & Biomechanics with Ex-Army Yoga Therapy Specialist Acharya Sachin Kotiyal. Live this Sunday on Zoom. Book your seat for ₹99."),
      url: "https://www.yogagarhi.com/yoga-anatomy-masterclass",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: tx("meta", "Applied Functional Yoga Anatomy Masterclass | ₹99 Special"),
      description: tx("meta", "Master Applied Yoga Anatomy & Biomechanics with Ex-Army Yoga Therapy Specialist Acharya Sachin Kotiyal. Live this Sunday on Zoom. Book your seat for ₹99."),
    },
  };
}

// The next Sunday is part of the HTML and of the Event schema: render again every hour.
export const revalidate = 3600;

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const tx = idText(locale);
  const sunday = getUpcomingSunday();
  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": tx("jsonld", "Applied Functional Yoga Anatomy & Biomechanics Masterclass"),
    "description": tx("jsonld", "2-Hour intensive live masterclass on joint biomechanics, pelvic mechanics, spinal protection, and hands-on adjustments in asana practice."),
    // Google requires startDate. Live every Sunday, 11:00 AM - 1:00 PM IST.
    "startDate": `${sunday.isoDate}T11:00:00+05:30`,
    "endDate": `${sunday.isoDate}T13:00:00+05:30`,
    "eventStatus": "https://schema.org/EventScheduled",
    "eventAttendanceMode": "https://schema.org/OnlineEventAttendanceMode",
    "location": {
      "@type": "VirtualLocation",
      "url": "https://www.yogagarhi.com/yoga-anatomy-masterclass"
    },
    "image": "https://www.yogagarhi.com/og-image.jpg",
    "offers": {
      "@type": "Offer",
      "price": "99",
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock",
      "url": "https://www.yogagarhi.com/yoga-anatomy-masterclass",
      "validFrom": "2026-01-01"
    },
    "performer": {
      "@type": "Person",
      "name": "Acharya Sachin Kotiyal",
      "jobTitle": "Lead Yoga Master & Ex-Armed Forces Yoga Therapy Specialist",
      "sameAs": "https://www.yogagarhi.com/teachers"
    },
    "organizer": {
      "@type": "EducationalOrganization",
      "name": "YogaGarhi",
      "url": "https://www.yogagarhi.com"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventSchema),
        }}
      />
      {/* Date and year are computed here and handed down, so the browser's first
          render shows the same text as this HTML (see the component's props). */}
      <NextIntlClientProvider locale={locale} messages={withIdText({}, locale, ["masterclass"])}>
        <YogaAnatomyMasterclass
          initialSunday={sunday}
          initialYear={new Date().getFullYear()}
        />
      </NextIntlClientProvider>
    </>
  );
}
