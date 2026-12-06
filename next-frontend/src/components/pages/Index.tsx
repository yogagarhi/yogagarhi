import dynamic from "next/dynamic";
import { useLocale } from "next-intl";
import Hero from "@/components/home/Hero";
import WelcomeSection from "@/components/home/WelcomeSection";
import CoursesSection from "@/components/home/CoursesSection";
import WhyChooseUs from "@/components/home/WhyChooseUsServer";
const YTTCSupportSection = dynamic(() => import("@/components/home/YTTCSupportSection"));
const FounderSection = dynamic(() => import("@/components/home/FounderSection"));
const WhyOneStyleSection = dynamic(() => import("@/components/home/WhyOneStyleSection"));
const ReadyToBeginSection = dynamic(() => import("@/components/home/ReadyToBeginSectionServer"));
const GoogleReviewsSection = dynamic(() => import("@/components/home/GoogleReviewsSection"));
const StudentStoriesSection = dynamic(() => import("@/components/home/StudentStoriesSection"));
const HomeVideoGallerySection = dynamic(() => import("@/components/home/HomeVideoGallerySectionServer"));
const WebinarSection = dynamic(() => import("@/components/home/WebinarSection"));
const HomeGallerySection = dynamic(() => import("@/components/home/HomeGallerySectionServer"));
const FAQSection = dynamic(() => import("@/components/home/FAQSection"));



const Index = () => {
  const locale = useLocale();
  // id only: these server sections default to "en"; other locales keep that default.
  const idLocale = locale === "id" ? "id" : undefined;
  return (
    <>
      <Hero />
      <WelcomeSection />
      <CoursesSection />
      <WhyChooseUs />
      <YTTCSupportSection />
      <GoogleReviewsSection />
      <StudentStoriesSection />
      <FounderSection />
      <WhyOneStyleSection />
      <HomeVideoGallerySection locale={idLocale} />
      <WebinarSection />
      <HomeGallerySection locale={idLocale} />
      <ReadyToBeginSection />
      <FAQSection />
    </>
  );
};

export default Index;
