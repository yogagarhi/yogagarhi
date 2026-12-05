import { Metadata } from "next";
import YogaAnatomyMasterclass from "@/components/pages/YogaAnatomyMasterclass";
import { getUpcomingSunday } from "@/lib/upcoming-sunday";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.yogagarhi.com"),
  title: {
    absolute: "Yoga Anatomy & Biomechanics Masterclass | YogaGarhi",
  },
  description: "Live 2-Hour intensive on Applied Yoga Anatomy & Joint Biomechanics by Ex-Army Yoga Specialist Acharya Sachin Kotiyal. Book seat for ₹99.",
  keywords: "yoga anatomy masterclass, yoga biomechanics, injury prevention yoga, sachin kotiyal, functional yoga anatomy, yogagarhi",
  alternates: {
    canonical: "https://www.yogagarhi.com/yoga-anatomy-masterclass",
  },
  openGraph: {
    title: "Applied Functional Yoga Anatomy Masterclass | ₹99 Special",
    description: "Master Applied Yoga Anatomy & Biomechanics with Ex-Army Yoga Therapy Specialist Acharya Sachin Kotiyal. Live this Sunday on Zoom. Book your seat for ₹99.",
    url: "https://www.yogagarhi.com/yoga-anatomy-masterclass",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Applied Functional Yoga Anatomy Masterclass | ₹99 Special",
    description: "Master Applied Yoga Anatomy & Biomechanics with Ex-Army Yoga Therapy Specialist Acharya Sachin Kotiyal. Live this Sunday on Zoom. Book your seat for ₹99.",
  },
};

export default function Page() {
  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": "Applied Functional Yoga Anatomy & Biomechanics Masterclass",
    "description": "2-Hour intensive live masterclass on joint biomechanics, pelvic mechanics, spinal protection, and hands-on adjustments in asana practice.",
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
      <YogaAnatomyMasterclass
        initialSunday={getUpcomingSunday()}
        initialYear={new Date().getFullYear()}
      />
    </>
  );
}
