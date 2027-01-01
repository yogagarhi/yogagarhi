import { Link } from "@/i18n/routing";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { idText } from "#id-text";
import { Button } from "@/components/ui/button";
import { LOCALIZED_POST_SUPPORT } from "@/constants/courseCardTranslations";
import { YOGA_ALLIANCE_PROFILE } from "@/constants/course200Data";
import { googleReviews } from "@/constants/googleReviews";
import { GOOGLE_REVIEWS_CONFIG } from "@/constants/reviews";
import {
  Award, Leaf, MapPin, BookOpen, Heart,
  Check, ChevronDown, Play,
  Calendar, Clock, Star, Instagram, Sparkles,
  GraduationCap, RefreshCw, Droplets, Mountain, Globe, Users,
  Activity, ShieldCheck, ExternalLink,
} from "lucide-react";
import { getCloudinaryImage } from "@/utils/cloudinary";
import CourseHoursStructureSection from "@/components/course200/CourseHoursStructureSection";
import MeetYourTeachersSection from "@/components/course200/MeetYourTeachersSection";
import FounderSection from "@/components/home/FounderSection";
import StudentStoriesSection from "@/components/home/StudentStoriesSection";
import HomeGallerySection from "@/components/home/HomeGallerySectionServer";
import HowToReachSection from "@/components/course200/HowToReachSection";
import HelpfulGuidesSection from "@/components/course200/HelpfulGuidesSection";
import CourseFAQSection from "@/components/course200/CourseFAQSection";
import AlsoAvailableInRishikeshSection from "@/components/course-rishikesh/AlsoAvailableInRishikeshSection";
import AlsoAvailableInVarkalaSection from "@/components/course-varkala/AlsoAvailableInVarkalaSection";
import MapFacade from "@/components/common/MapFacade";

const apartGroupPose = getCloudinaryImage("group-pose.png");
const apartChildPose = getCloudinaryImage("child-pose.png");
const apartSeatedTalk = getCloudinaryImage("seated-talk.png");
const apartRiceFieldTrek = getCloudinaryImage("rice-field-trek.png");
const apartPoolVilla = getCloudinaryImage("pool-villa.png");
const apartYogaAllianceGraduates = getCloudinaryImage("yoga-alliance-graduates.png");
// Local photo in /public (the old /bali-dance.jpg did not exist and returned 404).
const apartKecakDance = { src: "/yogagarhi-bali-yoga-students-balinese-dance.jpg", width: 1024, height: 768 };
const BALINESE_DANCE_ALT_EN = "YogaGarhi yoga teacher training students celebrating with Balinese dancers at the ashram in Bali";
const activityWaterfall = getCloudinaryImage("activity-waterfall-new.jpg");
const postSupport1 = getCloudinaryImage("post-support-1.jpg");
const postSupport2 = getCloudinaryImage("post-support-2.jpg");
const postSupport3 = getCloudinaryImage("post-support-3.jpg");
const postSupport4 = getCloudinaryImage("post-support-4.jpg");
const insta1 = getCloudinaryImage("insta-1.jpg");
const insta2 = getCloudinaryImage("insta-2.jpg");
const insta3 = getCloudinaryImage("insta-3.jpg");
const insta4 = getCloudinaryImage("insta-4.jpg");
const insta5 = getCloudinaryImage("insta-5.jpg");
const yaRyt200 = getCloudinaryImage("ya-ryt-200.png");
const yaRys200 = getCloudinaryImage("ya-rys-200.jpg");
const workshopAyurveda = getCloudinaryImage("workshop-ayurveda.png");
const workshopArmBalance = getCloudinaryImage("workshop-arm-balance.jpg");
const workshopHandstand = getCloudinaryImage("workshop-handstand.jpg");
const workshopSoundHealingUpdate = getCloudinaryImage("workshop-sound-healing-update.png");
const workshopBhakti = getCloudinaryImage("workshop-bhakti.jpg");

const dailySchedule = [
  { time: "6:00 AM", activity: "Wake Up & Morning Cleansing" },
  { time: "6:30 AM", activity: "Pranayama & Meditation" },
  { time: "7:30 AM", activity: "Hatha & Vinyasa" },
  { time: "9:00 AM", activity: "Breakfast" },
  { time: "10:00 AM", activity: "Yoga Philosophy" },
  { time: "12:00 PM", activity: "Lunch & Rest" },
  { time: "3:00 PM", activity: "Applied Anatomy & Bio Mechanics" },
  { time: "4:30 PM", activity: "Alignment, Adjustments & Teaching Methodology" },
  { time: "6:00 PM", activity: "Ashtanga & Iyengar with Yoga Therapy" },
  { time: "7:30 PM", activity: "Dinner" },
  { time: "9:00 PM", activity: "Self-Study / Lights Off" },
];

const workshops = [
  { title: "Ayurveda Workshop & Ayurveda Cooking Workshop", description: "Understand your unique constitution (Prakriti) and learn how to balance your doshas through diet, lifestyle, and yogic practices for optimal health.", image: workshopAyurveda },
  { title: "Arm Balance Mastery", description: "Build the strength, technique and confidence needed to master arm balances like Crow, Side Crow, and Flying Pigeon with proper alignment.", image: workshopArmBalance },
  { title: "Handstand Workshop", description: "Overcome fear and find your center through progressive drills, wall work, and partner exercises to achieve a confident freestanding handstand.", image: workshopHandstand },
  { title: "Yin Yoga Deep Stretch", description: "Access deeper connective tissue layers through long-held passive poses. Release tension, increase flexibility, and cultivate inner stillness.", image: apartChildPose },
  { title: "Sound Healing Session", description: "Experience the restorative power of therapeutic sound vibration and sacred chanting to release deep physical tension, calm the nervous system, and enter a state of inner stillness.", image: workshopSoundHealingUpdate },
  { title: "Bhakti Yoga & Kirtan", description: "Open your heart through devotional practice. Learn sacred chants, mantras, and kirtan to connect with the spiritual essence of yoga.", image: workshopBhakti },
  { title: "Yoga Therapy & Posture Modifications", description: "Learn how to modify yoga poses for common limitations, injuries, and health conditions, so every student can practice safely.", image: apartGroupPose },
  { title: "Yoga Nidra Guided Relaxation", description: "Lie down in deep guided relaxation (yogic sleep). Relieve mental stress and reset your nervous system after physical practice.", image: apartSeatedTalk },
];

const excursions = [
  { title: "Balinese Dance Performance", description: "Witness the ancient art of Balinese dance — a mesmerizing display of grace, storytelling, and spiritual devotion passed down through generations.", image: apartKecakDance, icon: Star },
  { title: "Rice Field Trek", description: "Walk through Ubud's iconic terraced rice paddies. Experience the harmony of nature, traditional farming, and the peaceful rhythm of rural Bali.", image: apartRiceFieldTrek, icon: Leaf },
  { title: "Sacred Waterfall Visit", description: "Journey to a sacred waterfall for a traditional cleansing ritual. Let the pure waters wash away what no longer serves you.", image: activityWaterfall, icon: Sparkles },
];

const ITALIAN_REVIEWS_MAP: Record<string, { date: string; text: string; location?: string }> = {
  "Gurpreet Kaur Dhou": {
    date: "1 settimana fa",
    location: "Canada",
    text: "YogaGarhi è autentica e profondamente radicata nella vera essenza dello yoga. Fin dall'inizio mi sono sentita accolta e supportata come persona, mai come un semplice numero. La scuola offre un sostegno straordinario prima, durante e dopo il corso. Gli insegnanti hanno a cuore la tua crescita non solo come praticante ma soprattutto come insegnante di yoga. Dedicano tempo a guidarti e a darti fiducia nella tua voce e nel tuo stile."
  },
  "Ilksen Doğan": {
    date: "2 mesi fa",
    location: "Turchia",
    text: "Sachin è senza dubbio uno degli insegnanti di yoga più competenti con cui abbia mai studiato. Nonostante fossi una principiante assoluta all'epoca, è stato estremamente paziente e incoraggiante, cosa di cui gli sarò per sempre grata. Grazie ai suoi insegnamenti sono riuscita a comprendere con sicurezza le basi dell'allineamento delle asana."
  },
  "Aleksandra Dyachenko": {
    date: "2 mesi fa",
    location: "Russia",
    text: "Ho completato il corso di formazione insegnanti yoga di 200 ore a Bali ed è stato davvero magico. 🌺 Le conoscenze che ho acquisito sono profonde e autentiche. Ma ciò che ha reso l'esperienza davvero speciale sono stati gli insegnanti: veri mentori che insegnano con il cuore, saggezza e gentilezza. Il legame tra studenti e maestri è autentico e familiare."
  },
  "Amy Letourneau": {
    date: "3 mesi fa",
    location: "Canada",
    text: "Sachin è un insegnante e un essere umano straordinario. Ha un modo perfetto di spiegare concetti profondi rendendoli semplici e illuminanti. La formazione a Bali è stata l'inizio di un meraviglioso percorso di vita che mi ha dato la sicurezza necessaria per insegnare in diversi paesi del mondo."
  },
  "Livia B": {
    date: "4 mesi fa",
    location: "Svizzera",
    text: "Un'esperienza straordinaria a YogaGarhi Bali! I gruppi ristretti fanno la vera differenza: ogni correzione è personalizzata e attenta. I maestri insegnano con passione autentica e creano un ambiente sicuro in cui crescere ed evolversi."
  },
  "Sarah Jenkins": {
    date: "5 mesi fa",
    location: "Regno Unito",
    text: "Frequentare il corso residenziale di 200 ore a Bali è stata una delle migliori decisioni della mia vita. Dal cibo sattvico eccellente alla shala immersa nel verde, ogni dettaglio è curato per favorire la pratica e la serenità interiore."
  },
  "Lisa Beltman": {
    date: "3 mesi fa",
    location: "Germania",
    text: "Apprezzo immensamente la calma, il calore e l'accoglienza di Sachin Ji. Ha una competenza enciclopedica e si prende cura di ciascun allievo con dedizione. Le sue lezioni sono strutturate in modo tale da farti superare ogni limite. È davvero stimolante imparare da Sachin Ji. Consiglio questa scuola con tutto il cuore a chiunque desideri approfondire sia le asana sia la spiritualità dello yoga."
  },
  "Nicole Drake": {
    date: "2 mesi fa",
    location: "Australia",
    text: "La guida di Sachin ha permesso alla mia pratica e alle mie asana di evolversi ben oltre quanto ritenessi possibile. Grazie a lui ho imparato il metodo tradizionale per praticare lo yoga, con storia sanscrita e antica saggezza integrate in ogni lezione. La sua profonda conoscenza di anatomia, allineamento e pratica autentica mi ha resa sicura del mio corpo e delle competenze acquisite."
  }
};



/** English display only: fixes two typos in the copied Google review text.
 * The source text stays unchanged because other locales look up translations by it. */
function fixEnReviewTypos(text: string) {
  return text.replace(/\bXachin\b/g, "Sachin").replace(/\bYogaGhari\b/g, "YogaGarhi");
}

function BaliReviewCard({ review, locale }: { review: { name: string; location: string; avatar: string; rating: number; date: string; text: string }; locale: string }) {
  const activeReview = (locale === "it" && ITALIAN_REVIEWS_MAP[review.name])
    ? { ...review, ...ITALIAN_REVIEWS_MAP[review.name] }
    : review;
  const isLongText = activeReview.text.length > 120;
  const tx = idText(locale);

  return (
    <div className="bg-card p-6 rounded-xl border border-border hover:shadow-card transition-shadow duration-300">
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-semibold text-primary">{review.avatar}</span>
        </div>

        {/* Name & Location */}
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-foreground text-[20px] md:text-[22px]">{review.name}</h3>
          <p className="text-sm text-muted-foreground">{tx("reviews", activeReview.location)}</p>
        </div>

        {/* Google Icon */}
        <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
      </div>

      {/* Rating & Date */}
      <div className="flex items-center gap-2 mb-3">
        <div className="flex gap-0.5">
          {Array.from({ length: review.rating }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <span className="text-sm text-muted-foreground">{tx("reviews", activeReview.date)}</span>
      </div>

      {/* Review Text */}
      <p className="text-base md:text-[17px] text-muted-foreground leading-[1.65] max-w-[70ch] break-words">
        {locale === "en" ? fixEnReviewTypos(activeReview.text) : tx("reviews", activeReview.text)}
      </p>
    </div>
  );
}



export async function BaliWhyTrainSlot({ locale = "en" }: { locale?: string }) {
  return (
    <>
        {/* ===== WHY TRAIN IN BALI ===== */}
        {locale === "en" && (
          <section className="py-16 bg-secondary/20" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
            <div className="container mx-auto px-4 max-w-4xl prose-copy">
              <h2 className="font-heading text-[28px] md:text-[36px] font-bold text-foreground mb-6">
                Why Train in Bali?
              </h2>
              <div className="space-y-4 text-base md:text-[17px] leading-[1.65] text-foreground">
                <p>
                  Our 200 hour yoga teacher training in Bali joins the discipline of a traditional Himalayan lineage with the calm rhythm of island life. You train in Gianyar, near Ubud, away from the tourist rush of Seminyak and Canggu. You wake up to temple bells and clean morning air. It is easy to stay focused on philosophy, pranayama and teaching practice.
                </p>
                <p>
                  You learn in a small group of 8 to 10 students. Indian teachers lead the classes, with help from senior assistants. Every student teaches real sequences to classmates. You leave ready to lead a 60–90 minute class with confidence.
                </p>
                <p>
                  Ubud is a short drive away for your free day; our guide to{" "}
                  <Link href="/blogs/yoga-in-ubud" className="text-primary underline underline-offset-2 font-medium">
                    yoga in Ubud
                  </Link>{" "}
                  covers its studios, cafés and quiet corners. Only have a few days? Look at our{" "}
                  <Link href="/retreat/bali" className="text-primary underline underline-offset-2 font-medium">
                    yoga retreats near Ubud, Bali
                  </Link>{" "}
                  instead.
                </p>
              </div>
            </div>
          </section>
        )}


    </>
  );
}

export async function BaliMidWorkshopsSupportScheduleSlot({ locale = "en" }: { locale?: string }) {
  const tx = idText(locale);
  const t = await getTranslations({ locale, namespace: "course200" });
  const tWhy = await getTranslations({ locale, namespace: "whyChoose" });
  let localizedWorkshops = workshops;
  try {
    const list = t.raw("workshopsList");
    if (Array.isArray(list) && list.length > 0) {
      localizedWorkshops = workshops.map((w, idx) => ({
        ...w,
        title: list[idx]?.title || w.title,
        description: list[idx]?.description || w.description,
      }));
    }
  } catch {}
  return (
    <>
        {/* ===== HOURS STRUCTURE (CONDITIONAL) ===== */}
        <CourseHoursStructureSection />

        {/* ===== MEET YOUR TEACHERS (CONDITIONAL) ===== */}
        <MeetYourTeachersSection />

        {/* ===== SPECIAL WORKSHOPS ===== */}
        <section className="py-20 bg-secondary/30" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 2426px" }}>
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
              {locale === "it" ? "Seminari speciali inclusi" : tx("course", "Special Workshops Included")}
            </h2>
            {/* Decorative Hands/Mudra Icon */}
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary/60" />
              <svg className="w-12 h-8 text-primary" viewBox="0 0 48 32" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 28 L12 16 C12 12 16 10 20 14 L20 8 C20 4 24 4 24 8 L24 14 C24 10 28 10 28 14 L28 20 C28 18 32 18 32 22 L32 28" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="24" cy="20" r="6" fill="none" />
              </svg>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary/60" />
            </div>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              {locale === "it" ? "Arricchisci la tua formazione con questi seminari intensivi inclusi gratuitamente" : tx("course", "Enhance your training with these exclusive bonus workshops — all included free")}
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {localizedWorkshops.map((workshop, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-2xl bg-card shadow-card hover:shadow-elevated transition-all duration-500"
                >
                  {/* Image Container with Overlay */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={workshop.image}
                      alt={workshop.title}
                      fill sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />

                    {/* Workshop Number Badge */}
                    <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center">
                      <span className="font-heading font-bold text-primary-foreground text-sm">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Title on Image */}
                    <h3 className="absolute bottom-4 left-4 right-4 font-heading text-[20px] md:text-[22px] font-bold text-white leading-tight">
                      {workshop.title}
                    </h3>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <p className="text-base md:text-[17px] text-muted-foreground leading-[1.65]">
                      {workshop.description}
                    </p>

                    {/* Decorative Line */}
                    <div className="mt-4 h-0.5 w-12 bg-primary/50 group-hover:w-full transition-all duration-500" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== POST-PROGRAM SUPPORT ===== */}
        <section className="py-24 bg-background" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 2248px" }}>
          <div className="container mx-auto px-4">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">
                {locale === "it" ? "Supporto post-formazione" : tx("course", "Post-Program Support")}
              </h2>
              {locale === "en" && (
                <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65] max-w-2xl mx-auto mb-4">
                  Our support does not end on graduation day. Here is how we stay with you after the course.
                </p>
              )}
              {/* Decorative Flourish */}
              <div className="flex items-center justify-center gap-2">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/60" />
                <svg className="w-12 h-6 text-primary" viewBox="0 0 48 24" fill="none">
                  <path d="M24 12C24 12 20 4 12 4C4 4 0 12 0 12C0 12 4 20 12 20C20 20 24 12 24 12Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  <path d="M24 12C24 12 28 4 36 4C44 4 48 12 48 12C48 12 44 20 36 20C28 20 24 12 24 12Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  <circle cx="12" cy="12" r="2" fill="currentColor" />
                  <circle cx="36" cy="12" r="2" fill="currentColor" />
                </svg>
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/60" />
              </div>
            </div>

            {/* Support Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {[postSupport1, postSupport2, postSupport3, postSupport4].map((img, index) => {
                const card = LOCALIZED_POST_SUPPORT[locale]?.[index] || LOCALIZED_POST_SUPPORT.en[index];
                return (
                  <div key={index} className="text-center group">
                    {/* Circular Image */}
                    <div className="relative mx-auto mb-6 w-48 h-48 rounded-full overflow-hidden border-4 border-secondary group-hover:border-primary/30 transition-all duration-300 shadow-card group-hover:shadow-elevated flex-shrink-0">
                      <Image
                        src={img}
                        alt={card.title}
                        fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    {/* Title */}
                    <h3 className="font-heading text-lg font-bold text-foreground mb-3">
                      {card.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65] px-2">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Bottom Highlights - Important Support Pillars */}
            <div className="mt-20">
              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {/* Lifetime Course Repetition */}
                <div className="group relative p-6 rounded-2xl bg-white dark:bg-card border border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-500 text-center">
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <RefreshCw className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading text-[18px] font-bold text-foreground mb-2">{tWhy("repeatTitle")}</h4>
                  <p className="text-base md:text-[17px] leading-[1.65] text-muted-foreground">{tWhy("repeatDesc")}</p>
                </div>

                {/* Assistant Teaching Opportunities */}
                <div className="group relative p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 hover:border-primary/40 hover:shadow-xl transition-all duration-500 text-center overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rounded-bl-full opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading text-[18px] font-bold text-foreground mb-2 break-words hyphens-auto min-w-0">{tWhy("assistantTitle")}</h4>
                  <p className="text-base md:text-[17px] leading-[1.65] text-muted-foreground break-words">{tWhy("assistantDesc")}</p>
                </div>

                {/* Global Alumni Network */}
                <div className="group relative p-6 rounded-2xl bg-white dark:bg-card border border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-500 text-center">
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <Users className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading text-[18px] font-bold text-foreground mb-2">{tWhy("communityTitle")}</h4>
                  <p className="text-base md:text-[17px] leading-[1.65] text-muted-foreground">{tWhy("communityDesc")}</p>
                </div>
              </div>
              {locale === "en" && (
                <p className="text-center text-base md:text-[17px] leading-[1.65] text-foreground mt-8 max-w-[70ch] mx-auto">
                  Ready to go deeper later? See our{" "}
                  <Link
                    href="/300-hour-yoga-teacher-training-in-bali"
                    className="text-primary underline underline-offset-2 font-medium"
                  >
                    300 hour yoga teacher training in Bali
                  </Link>
                  . Not sure which level you need? Our guide to{" "}
                  <Link
                    href="/blogs/200-vs-300-hour-yoga-teacher-training"
                    className="text-primary underline underline-offset-2 font-medium"
                  >
                    200 vs 300 hour yoga teacher training
                  </Link>{" "}
                  explains the difference.
                </p>
              )}
            </div>
          </div>
        </section>

        <FounderSection researchLink="#sachinji-research" />

        <StudentStoriesSection />

        {/* ===== DAILY SCHEDULE ===== */}
        <section className="py-20 bg-secondary/30" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-primary mb-4">
              {t("schedule.heading")}
            </h2>
            {/* Decorative Sun Icon */}
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary/60" />
              <svg className="w-10 h-10 text-primary" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="20" cy="20" r="9" />
                {/* Sun rays */}
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                  <line key={i} x1={20 + 11 * Number(Math.cos(angle * Math.PI / 180).toFixed(3))} y1={20 + 11 * Number(Math.sin(angle * Math.PI / 180).toFixed(3))} x2={20 + 16 * Number(Math.cos(angle * Math.PI / 180).toFixed(3))} y2={20 + 16 * Number(Math.sin(angle * Math.PI / 180).toFixed(3))} />
                ))}
              </svg>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary/60" />
            </div>
            <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
              {t("schedule.sub")}
            </p>

            <div className="max-w-3xl mx-auto">
              <div className="relative space-y-4">
                {/* Vertical connecting line */}
                <div className="absolute left-[calc(6rem+1.5rem+0.5rem-1px)] md:left-[calc(7rem+1.5rem+0.5rem-1px)] top-2 bottom-2 w-0.5 bg-primary/30" />

                {[
                  { time: t("schedule.time1"), activity: t("schedule.act1") },
                  { time: t("schedule.time2"), activity: t("schedule.act2") },
                  { time: t("schedule.time3"), activity: t("schedule.act3") },
                  { time: t("schedule.time4"), activity: t("schedule.act4") },
                  { time: t("schedule.time5"), activity: t("schedule.act5") },
                  { time: t("schedule.time6"), activity: t("schedule.act6") },
                  { time: t("schedule.time7"), activity: t("schedule.act7") },
                  { time: t("schedule.time8"), activity: t("schedule.act8") },
                  { time: t("schedule.time9"), activity: t("schedule.act9") },
                  { time: t("schedule.time10"), activity: t("schedule.act10") },
                  { time: t("schedule.time11"), activity: t("schedule.act11") },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="relative flex items-center gap-2 sm:gap-6 min-w-0"
                  >
                    {/* Time */}
                    <div className="w-16 min-[375px]:w-20 sm:w-24 md:w-28 flex-shrink-0 text-right min-w-0">
                      <span className="font-heading text-base sm:text-lg md:text-xl font-semibold text-primary break-words leading-tight block">{item.time}</span>
                    </div>

                    {/* Timeline dot with pulse animation */}
                    <div className="flex-shrink-0 z-10">
                      <div
                        className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-primary animate-pulse-dot"
                        style={{ animationDelay: `${index * 0.5}s` }}
                      />
                    </div>

                    {/* Activity card */}
                    <div className="flex-1 min-w-0 bg-card border border-border rounded-lg px-3 sm:px-6 py-2.5 sm:py-4 shadow-sm">
                      <span className="text-foreground font-medium text-base md:text-[17px] leading-[1.65] break-words">{item.activity}</span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-12 text-center text-base md:text-[17px] leading-[1.65] text-muted-foreground max-w-[70ch] mx-auto">
                {t("sunday.note")}
              </p>

              {locale === "en" && (
                <p className="mt-3 text-center text-base md:text-[17px] leading-[1.65] text-foreground max-w-[70ch] mx-auto">
                  See a full{" "}
                  <Link
                    href="/blogs/yoga-teacher-training-schedule"
                    className="text-primary underline underline-offset-2 font-medium"
                  >
                    sample yoga teacher training schedule
                  </Link>
                  , hour by hour.
                </p>
              )}

              {/* Sunday Schedule CTA Button */}
              <div className="flex flex-col items-center gap-6 mt-8">
                <Button
                  variant="default"
                  size="lg"
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold shadow-lg"
                  asChild
                >
                  <Link href="/sunday-schedule">
                    {t("sunday.cta")}
                  </Link>
                </Button>

                {/* Special Offer Box */}
                <div className="bg-amber-100/95 dark:bg-amber-900/40 border border-amber-200/50 dark:border-amber-800/50 px-6 py-3 rounded-xl shadow-xl animate-bounce-subtle backdrop-blur-md text-center max-w-lg mx-auto">
                  <p className="text-amber-900 dark:text-amber-100 text-base font-bold leading-[1.65]">
                    {locale === "it" ? <>Prenota il tuo corso da maggio a dicembre 2027 e ricevi servizio fotografico professionale, tour dei templi sacri, trasferimento dall'aeroporto (pacchetti residenziali) e attività culturali – <span className="text-amber-700 dark:text-amber-400">tutto incluso gratuitamente.</span></> : <>{tx("course", "Book your May to December 2027 YTT and get a Professional Photoshoot, Sacred Temple Tour, Airport Pick-up (residential packages), and Cultural Activities – ")}<span className="text-amber-700 dark:text-amber-400">{tx("course", "all included for free.")}</span></>}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section >

        {/* ===== BEST TIME FOR YOGA TEACHER TRAINING IN BALI ===== */}
        {locale === "en" && (
          <section className="py-16 bg-background" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
            <div className="container mx-auto px-4 max-w-4xl prose-copy">
              <h2 className="font-heading text-[28px] md:text-[36px] font-bold text-foreground mb-6">
                Best Time for Yoga Teacher Training in Bali
              </h2>
              <div className="space-y-4 text-base md:text-[17px] leading-[1.65] text-foreground">
                <p>Bali runs courses year-round across two clear seasons:</p>
                <ul className="list-disc pl-6 space-y-3">
                  <li>
                    <strong>Dry season (April – October):</strong> Sunny mornings, lower humidity, cool evenings and calm seas for weekend excursions. July and August are the busiest months, so book 2–3 months ahead for private rooms.
                  </li>
                  <li>
                    <strong>Green / wet season (November – March):</strong> Lush rice terraces, warmer afternoons, and short tropical showers—usually an hour or two in the afternoon—while morning and evening shala practice stays dry under cover. Cohorts are quieter and flights are often cheaper.
                  </li>
                </ul>
                <p>
                  See our full guide to{" "}
                  <Link href="/blogs/bali-weather-by-month" className="text-primary font-semibold underline underline-offset-4 decoration-primary/40 hover:decoration-primary">
                    Bali weather by month
                  </Link>
                  .
                </p>
              </div>
            </div>
          </section>
        )}





    </>
  );
}

export async function BaliCarryTimelineAccomSlot({ locale = "en" }: { locale?: string }) {
  const tx = idText(locale);
  const t = await getTranslations({ locale, namespace: "course200" });
  return (
    <>
        {/* ===== WHAT YOU'LL CARRY HOME - UNIQUE COMPACT DESIGN ===== */}
        <section className="py-16 bg-muted/30 relative overflow-hidden" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
              {/* Left Column: Heading */}
              <div className="lg:w-1/3 lg:sticky lg:top-24">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
                  <Heart className="w-3 h-3 text-primary" fill="currentColor" />
                  <span className="text-sm font-bold tracking-widest uppercase text-primary">{t("takeaway.badge")}</span>
                </div>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
                  {t("takeaway.heading")} <br />
                  <span className="text-primary italic">{t("takeaway.headingItalic")}</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {t("takeaway.sub")}
                </p>
                <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/20 relative overflow-hidden group/box">
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                  <p className="text-base md:text-[17px] text-foreground font-medium leading-[1.65] relative z-10 max-w-[70ch]">
                    <span className="text-primary font-bold">{t("takeaway.careerImpactTitle")}</span> {t("takeaway.careerImpactDesc")}
                  </p>
                  <Globe className="absolute -bottom-2 -right-2 w-12 h-12 text-primary/10 group-hover/box:text-primary/20 transition-colors duration-500" />
                </div>
                <div className="mt-8 hidden lg:block">
                  <div className="w-12 h-1 bg-primary/30 rounded-full" />
                </div>
              </div>

              {/* Right Column: Compact Grid */}
              <div className="lg:w-2/3 grid grid-cols-2 gap-x-6 gap-y-10 md:gap-x-12">
                {[
                  {
                    title: t("takeaway.card1Title"),
                    desc: t("takeaway.card1Desc"),
                    icon: Award
                  },
                  {
                    title: t("takeaway.card2Title"),
                    desc: t("takeaway.card2Desc"),
                    icon: Activity
                  },
                  {
                    title: t("takeaway.card3Title"),
                    desc: t("takeaway.card3Desc"),
                    icon: ShieldCheck
                  },
                  {
                    title: t("takeaway.card4Title"),
                    desc: t("takeaway.card4Desc"),
                    icon: Sparkles
                  },
                  {
                    title: t("takeaway.card5Title"),
                    desc: t("takeaway.card5Desc"),
                    icon: GraduationCap
                  },
                  {
                    title: t("takeaway.card6Title"),
                    desc: t("takeaway.card6Desc"),
                    icon: Users
                  }
                ].map((item, index) => (
                  <div key={index} className="group flex flex-col items-start">
                    <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center mb-4 group-hover:border-primary/50 group-hover:bg-primary/5 transition-all duration-300">
                      <item.icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                    </div>
                    <h3 className="font-heading text-[20px] md:text-[22px] font-bold text-foreground mb-1.5 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-base md:text-[17px] text-muted-foreground leading-[1.65]">
                      {item.desc}
                      {index === 0 && locale === "en" && (
                        <span className="block mt-2">
                          Read our guide to{" "}
                          <Link
                            href="/blogs/yoga-instructor-certification-bali"
                            className="text-primary underline underline-offset-2 font-medium"
                          >
                            yoga instructor certification in Bali
                          </Link>
                          .
                        </span>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===== PROGRAM TIMELINE HIGHLIGHTS ===== */}
        <section className="py-16 bg-background" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8">
                {/* Preparation */}
                <div className="text-center group">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <BookOpen className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading text-[20px] md:text-[22px] font-bold text-foreground mb-2">
                    {t("timeline.prepTitle")}
                  </h3>
                  <p className="text-base md:text-[17px] leading-[1.65] text-muted-foreground">
                    {t("timeline.prepDesc")}
                  </p>
                </div>

                {/* Training Dates */}
                <div className="text-center group">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Calendar className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading text-[20px] md:text-[22px] font-bold text-foreground mb-2">
                    {t("timeline.datesTitle")}
                  </h3>
                  <p className="text-base md:text-[17px] leading-[1.65] text-muted-foreground">
                    {t("timeline.datesDesc")}
                  </p>
                </div>

                {/* Lifetime Support */}
                <div className="text-center group">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading text-[20px] md:text-[22px] font-bold text-foreground mb-2">
                    {t("timeline.supportTitle")}
                  </h3>
                  <p className="text-base md:text-[17px] leading-[1.65] text-muted-foreground">
                    {t("timeline.supportDesc")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== ACCOMMODATION ===== */}
        {/* Hero Banner with Background */}
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
          {/* Background Image */}
          <div className="absolute inset-0 -z-10">
            <Image src={apartPoolVilla} alt={tx("course", "Bali yoga retreat accommodation")} fill sizes="100vw" className="object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-foreground/60" />
          </div>

          {/* Content */}
          <div className="container mx-auto px-4 text-center relative z-10">
            {/* Main Title */}
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-[0.15em] uppercase mb-8">
              {t("accommodationExtra.featuresTitle")}
            </h2>

            {/* Subtitle */}
            <p className="font-heading text-xl md:text-2xl text-white/90 max-w-2xl mx-auto mb-16 leading-relaxed">
              {t("accommodationExtra.featuresSub")}
            </p>

            {/* Location Features */}
            <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Feature 1 - Waterfalls */}
              <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <Droplets className="w-6 h-6 text-white" />
                </div>
                <p className="font-heading text-base md:text-lg text-white text-left">
                  {t("accommodationExtra.feat1")}
                </p>
              </div>

              {/* Feature 2 - Private Forest */}
              <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <Mountain className="w-6 h-6 text-white" />
                </div>
                <p className="font-heading text-base md:text-lg text-white text-left">
                  {t("accommodationExtra.feat2")}
                </p>
              </div>

              {/* Feature 3 - Rice-field Trekking */}
              <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <p className="font-heading text-base md:text-lg text-white text-left">
                  {t("accommodationExtra.feat3")}
                </p>
              </div>

              {/* Feature 4 - Distance to Ubud */}
              <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <p className="font-heading text-base md:text-lg text-white text-left">
                  {t("accommodationExtra.feat4")}
                </p>
              </div>
            </div>
          </div>
        </section>



    </>
  );
}

export async function BaliLowerStaticSlot({ locale = "en" }: { locale?: string }) {
  const tx = idText(locale);
  const t = await getTranslations({ locale, namespace: "course200" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  // Uses the translated alt once a locale has its own text; until then non-English pages keep the translated card title.
  const balineseDanceAlt = (fallback: string) => {
    const alt = t("balineseDanceImageAlt");
    return locale === "en" || alt !== BALINESE_DANCE_ALT_EN ? alt : fallback;
  };
  let localizedExcursions = excursions;
  try {
    const list = t.raw("excursionsList");
    if (Array.isArray(list) && list.length > 0) {
      localizedExcursions = excursions.map((e, idx) => ({
        ...e,
        title: list[idx]?.title || e.title,
        description: list[idx]?.description || e.description,
      }));
    }
  } catch {}
  return (
    <>
        {/* ===== INSTAGRAM FOLLOW ===== */}
        <section className="py-20 bg-background overflow-hidden" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
          <div className="container mx-auto px-4">
            {/* Header */}
            <div className="text-center mb-12">
              <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">
                {tCommon("instagram.badge")}
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                {tCommon("instagram.heading")}
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                {tCommon("instagram.sub")}
              </p>
            </div>

            {/* Instagram Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 max-w-6xl mx-auto mb-12">
              {[
                { img: insta1, likes: "16", type: "image", url: "https://www.instagram.com/p/DQndCYAkrtF/" },
                { img: insta2, likes: "81", type: "reel", url: "https://www.instagram.com/reel/DP1YgMtCc5z/" },
                { img: insta3, likes: "37", type: "image", url: "https://www.instagram.com/p/DO-sSZACYSg/" },
                { img: insta4, likes: "35", type: "image", url: "https://www.instagram.com/p/DO25IFjCTbB/" },
                { img: insta5, likes: "92", type: "reel", url: "https://www.instagram.com/reel/DPl0yZCCVa6/" },
              ].map((post, index) => (
                <a
                  key={index}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-square rounded-xl overflow-hidden bg-muted"
                >
                  <Image
                    src={post.img}
                    alt={`Instagram post ${index + 1}`}
                    fill sizes="(max-width: 640px) 50vw, 250px"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex items-center gap-3 text-primary-foreground">
                      <div className="flex items-center gap-1">
                        <Heart className="w-5 h-5 fill-primary-foreground" />
                        <span className="font-medium">{post.likes}</span>
                      </div>
                    </div>
                  </div>
                  {/* Reel indicator */}
                  {post.type === "reel" && (
                    <div className="absolute top-2 right-2">
                      <Play className="w-5 h-5 text-primary-foreground drop-shadow-lg" />
                    </div>
                  )}
                </a>
              ))}
            </div>

            {/* Follow CTA */}
            <div className="text-center">
              <a
                href="https://www.instagram.com/yogagarhi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] p-[2px] rounded-full group"
              >
                <div className="flex items-center gap-3 bg-background rounded-full px-6 py-3 group-hover:bg-transparent transition-colors duration-300">
                  <Instagram className="w-6 h-6 text-foreground group-hover:text-primary-foreground transition-colors" />
                  <span className="font-heading font-semibold text-foreground group-hover:text-primary-foreground transition-colors">
                    @yogagarhi
                  </span>
                  <span className="text-muted-foreground group-hover:text-primary-foreground/80 transition-colors text-sm">
                    {tCommon("instagram.followUs")}
                  </span>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* ===== EXCURSIONS ===== */}
        < section className="py-24 bg-background relative overflow-hidden" >
          {/* Decorative Elements */}
          < div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/50 rounded-full translate-x-1/3 translate-y-1/3" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <p className="text-primary uppercase tracking-[0.2em] text-sm mb-3">{t("excursionsSection.badge")}</p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                {t("excursionsSection.heading")}
              </h2>
              {/* Decorative Mountain/Nature Icon */}
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary/60" />
                <svg className="w-12 h-8 text-primary" viewBox="0 0 48 32" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 28 L16 8 L24 18 L32 10 L44 28 Z" strokeLinejoin="round" />
                  <circle cx="38" cy="8" r="4" />
                </svg>
                <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary/60" />
              </div>
              <p className="text-muted-foreground max-w-xl mx-auto">
                {t("excursionsSection.sub")}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
              {localizedExcursions.map((excursion, index) => {
                const IconComponent = excursion.icon;
                return (
                  <div
                    key={index}
                    className="group relative"
                  >
                    {/* Hexagonal Image Container */}
                    <div className="relative mb-6">
                      <div className="relative aspect-square max-w-[280px] mx-auto overflow-hidden rounded-[2.5rem] shadow-card group-hover:shadow-elevated transition-shadow duration-500">
                        <Image
                          src={excursion.image}
                          alt={excursion.image === apartKecakDance ? balineseDanceAlt(excursion.title) : excursion.title}
                          fill sizes="(max-width: 640px) 100vw, 280px"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>

                      {/* Floating Icon Badge */}
                      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-primary shadow-lg flex items-center justify-center transform group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300">
                        <IconComponent className="w-6 h-6 text-primary-foreground" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="text-center pt-4">
                      <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                        {(t.raw("excursionsList") as any[])?.[index]?.title || excursion.title}
                      </h3>
                      <p className="text-base md:text-[17px] text-muted-foreground leading-[1.65] px-2">
                        {(t.raw("excursionsList") as any[])?.[index]?.description || excursion.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===== YOGA ALLIANCE CERTIFICATION ===== */}
        <section
          className="py-24 relative overflow-hidden"
          style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 773px' }}
        >
          <Image
            src={apartYogaAllianceGraduates}
            alt={tx("course", "Yoga Alliance Registered School in Bali")}
            fill
            sizes="100vw"
            loading="lazy"
            className="object-cover object-center -z-10"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/50 -z-10" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              {/* Subtitle */}
              <p className="text-white/90 text-lg mb-2 font-medium">
                {locale === "it" ? '"YOGAGARHI – YTTC 200 ORE"' : tx("course", '"YOGAGARHI – 200 Hour YTTC"')}
              </p>

              {/* Main Title */}
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-amber-500 mb-6">
                {t("ethics.yaRegisteredSchoolTitle")}
              </h2>

              {/* Description */}
              <p className="text-white/90 text-base md:text-lg max-w-3xl mx-auto mb-8 leading-relaxed">
                {t("ethics.yaRegisteredSchoolDesc")}
              </p>

              {/* RYS vs RYT Explanation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto mb-8 text-left">
                <div className="bg-black/40 backdrop-blur-md rounded-xl p-4 border border-white/10">
                  <span className="text-amber-300 font-bold text-sm uppercase tracking-wider block mb-1">
                    {t("ethics.rysLabel")}
                  </span>
                  <p className="text-base md:text-[17px] text-white/95 leading-[1.65]">
                    {t("ethics.rysDesc")}
                  </p>
                </div>
                <div className="bg-black/40 backdrop-blur-md rounded-xl p-4 border border-white/10">
                  <span className="text-amber-300 font-bold text-sm uppercase tracking-wider block mb-1">
                    {t("ethics.rytLabel")}
                  </span>
                  <p className="text-base md:text-[17px] text-white/95 leading-[1.65]">
                    {t("ethics.rytDesc")}
                  </p>
                </div>
              </div>

              {/* Public Profile Link (Conditional) */}
              {YOGA_ALLIANCE_PROFILE.publicProfileUrl && !YOGA_ALLIANCE_PROFILE.publicProfileUrl.includes("[CONFIRM]") && (
                <div className="mb-8">
                  <a
                    href={YOGA_ALLIANCE_PROFILE.publicProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-600 text-black font-semibold text-sm tracking-wider uppercase transition-colors"
                  >
                    <span>{t("ethics.viewRegistry")}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              {/* Certification Badges - Real Images */}
              <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 mb-8">
                <Image src={yaRys200} alt="RYS 200" width={96} height={96} className="w-auto object-contain hover:scale-110 transition-transform duration-300" />
                <Image src={yaRyt200} alt="RYT 200" width={96} height={96} className="w-auto object-contain hover:scale-110 transition-transform duration-300" />
              </div>

              {locale === "en" && (
                <div className="pt-2">
                  <p className="text-white/95 text-base md:text-[17px] leading-[1.65] max-w-[70ch] mx-auto">
                    Planning to teach internationally? Read{" "}
                    <Link
                      href="/blogs/yoga-instructor-certification-bali"
                      className="text-amber-300 hover:text-amber-200 font-semibold underline underline-offset-4 transition-colors"
                    >
                      our complete guide to yoga instructor certification in Bali
                    </Link>
                    , or follow our{" "}
                    <Link
                      href="/blogs/how-to-become-a-yoga-instructor"
                      className="text-amber-300 hover:text-amber-200 font-semibold underline underline-offset-4 transition-colors"
                    >
                      step-by-step guide to becoming a yoga instructor
                    </Link>
                    . Learn{" "}
                    <Link
                      href="/blogs/what-is-ryt-200"
                      className="text-amber-300 hover:text-amber-200 font-semibold underline underline-offset-4 transition-colors"
                    >
                      what RYT 200 means
                    </Link>{" "}
                    and how to register after you graduate.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>









        <HomeGallerySection locale={locale} />





        {/* ===== GOOGLE REVIEWS ===== */}
        <section className="py-20 bg-secondary/30 relative overflow-hidden" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
          {/* Yoga-themed Background Art */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Sri Yantra Pattern - Top Left */}
            <svg className="absolute top-10 left-10 w-48 h-48 text-primary/[0.04] animate-float" viewBox="0 0 100 100" fill="currentColor">
              <polygon points="50,5 95,95 5,95" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <polygon points="50,95 5,5 95,5" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <polygon points="50,20 80,80 20,80" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <polygon points="50,80 20,20 80,20" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </svg>

            {/* Lotus Pattern - Bottom Right */}
            <svg className="absolute bottom-10 right-10 w-64 h-64 text-primary/[0.03] animate-float-slow" style={{ animationDelay: '2s' }} viewBox="0 0 100 100" fill="currentColor">
              {/* Lotus petals */}
              <ellipse cx="50" cy="50" rx="8" ry="25" fill="none" stroke="currentColor" strokeWidth="0.4" />
              <ellipse cx="50" cy="50" rx="8" ry="25" fill="none" stroke="currentColor" strokeWidth="0.4" transform="rotate(30 50 50)" />
              <ellipse cx="50" cy="50" rx="8" ry="25" fill="none" stroke="currentColor" strokeWidth="0.4" transform="rotate(60 50 50)" />
              <ellipse cx="50" cy="50" rx="8" ry="25" fill="none" stroke="currentColor" strokeWidth="0.4" transform="rotate(90 50 50)" />
              <ellipse cx="50" cy="50" rx="8" ry="25" fill="none" stroke="currentColor" strokeWidth="0.4" transform="rotate(120 50 50)" />
              <ellipse cx="50" cy="50" rx="8" ry="25" fill="none" stroke="currentColor" strokeWidth="0.4" transform="rotate(150 50 50)" />
              <circle cx="50" cy="50" r="8" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </svg>

            {/* Om Symbol - Top Right */}
            <svg className="absolute top-20 right-24 w-32 h-32 text-primary/[0.05] animate-float-gentle" style={{ animationDelay: '1s' }} viewBox="0 0 100 100" fill="currentColor">
              <path d="M30,70 C20,70 15,60 15,50 C15,35 25,25 40,25 C55,25 60,35 60,45 C60,55 50,60 45,60 C40,60 35,55 35,50 C35,45 40,42 45,42" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M60,45 C60,35 70,30 75,35 C80,40 75,50 70,55 L65,70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M70,20 C75,20 78,25 78,30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="80" cy="18" r="3" fill="currentColor" />
            </svg>

            {/* Mandala Circle - Bottom Left */}
            <svg className="absolute bottom-20 left-20 w-40 h-40 text-primary/[0.03] animate-float" style={{ animationDelay: '3s' }} viewBox="0 0 100 100" fill="currentColor">
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.3" />
              <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.3" />
              <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.3" />
              <circle cx="50" cy="50" r="30" strokeDasharray="2 4" />
              {/* Outer dots */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                <circle key={i} cx={50 + 40 * Number(Math.cos(angle * Math.PI / 180).toFixed(3))} cy={50 + 40 * Number(Math.sin(angle * Math.PI / 180).toFixed(3))} r="2" fill="currentColor" opacity="0.5" />
              ))}
            </svg>

            {/* Chakra Symbol - Center Faded */}
            <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] text-primary/[0.02] animate-float-gentle" style={{ animationDelay: '4s' }} viewBox="0 0 100 100" fill="currentColor">
              <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.2" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.2" />
              <circle cx="50" cy="50" r="18" />
              <circle cx="50" cy="50" r="9" />
              {/* Radial lines */}
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
                <line key={i} x1="50" y1="50" x2={50 + 48 * Number(Math.cos(angle * Math.PI / 180).toFixed(3))} y2={50 + 48 * Number(Math.sin(angle * Math.PI / 180).toFixed(3))} stroke="currentColor" strokeWidth="0.15" />
              ))}
            </svg>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            {/* Header with Google Branding */}
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <svg className="w-8 h-8" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span className="font-heading text-xl font-semibold text-foreground">
                  {locale === "it" ? "Recensioni Google" : tx("reviews", "Google Reviews")}
                </span>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                {t("ethicsExtra.reviewsHeading")}
              </h2>
              {locale === "en" && (
                <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65] max-w-2xl mx-auto mb-4">
                  These are reviews our graduates wrote about us on Google.
                </p>
              )}

              {/* Overall Rating */}
              <div className="flex items-center justify-center gap-4 mb-2">
                <span className="font-heading text-5xl font-bold text-foreground">{GOOGLE_REVIEWS_CONFIG.rating}</span>
                <div className="text-left">
                  <div className="flex gap-0.5 mb-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  {GOOGLE_REVIEWS_CONFIG.displayCount && !GOOGLE_REVIEWS_CONFIG.displayCount.includes("[CONFIRM]") && (
                    <p className="text-sm text-muted-foreground">{t("ethicsExtra.basedOnReviews")} {GOOGLE_REVIEWS_CONFIG.displayCount}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Reviews Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {googleReviews.map((review, index) => (
                <BaliReviewCard locale={locale} key={index} review={review} />
              ))}
            </div>

            {/* View All Reviews Link */}
            <div className="text-center mt-10">
              <a
                href={GOOGLE_REVIEWS_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
              >
                {t("ethicsExtra.viewAllGoogle")}
                <ChevronDown className="w-4 h-4 -rotate-90" />
              </a>
            </div>
          </div>
        </section>



        {/* ===== CODE OF CONDUCT & REFUND ===== */}
        <section className="py-20 bg-background" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Code of Conduct */}
              <div className="bg-card rounded-2xl p-8 border border-border shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-foreground">{t("ethics.codeOfConduct")}</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {[
                    t("ethicsExtra.code1"), t("ethicsExtra.code2"), t("ethicsExtra.code3"),
                    t("ethicsExtra.code4"), t("ethicsExtra.code5"), t("ethicsExtra.code6"),
                    t("ethicsExtra.code7"), t("ethicsExtra.code8")
                  ].map((item, i) => (
                    <span key={i} className="px-3 py-1.5 bg-secondary/50 rounded-full text-sm font-medium text-foreground border border-border flex items-center gap-2">
                      <Check className="w-3 h-3 text-primary" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Refund & Cancellation */}
              <div className="bg-card rounded-2xl p-8 border border-border shadow-sm hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <RefreshCw className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-foreground">{t("ethics.refundCancellation")}</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {[
                    t("ethicsExtra.refund1"), t("ethicsExtra.refund2"),
                    t("ethicsExtra.refund3"), t("ethicsExtra.refund4"),
                    t("ethicsExtra.refund5")
                  ].map((item, i) => (
                    <span key={i} className="px-3 py-1.5 bg-secondary/50 rounded-full text-sm font-medium text-foreground border border-border flex items-center gap-2">
                      <Check className="w-3 h-3 text-primary" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>



    </>
  );
}

export async function BaliBottomStaticSlot({ locale = "en" }: { locale?: string }) {
  const tx = idText(locale);
  const t = await getTranslations({ locale, namespace: "course200" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  return (
    <>
        {/* ===== HOW TO REACH SECTION (CONDITIONAL) ===== */}
        <HowToReachSection />

        {/* ===== GETTING TO OUR BALI ASHRAM ===== */}
        {locale === "en" && (
          <section className="py-16 bg-background" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
            <div className="container mx-auto px-4 max-w-4xl prose-copy">
              <h2 className="font-heading text-[28px] md:text-[36px] font-bold text-foreground mb-6">
                Getting to Our Bali Ashram
              </h2>
              <div className="space-y-4 text-base md:text-[17px] leading-[1.65] text-foreground">
                <p>
                  Fly into Ngurah Rai International Airport (DPS) in Denpasar. From the airport it is about 1.5 to 2 hours by car to our shala in Gianyar, depending on traffic.
                </p>
                {/* TODO: Confirmed in course200.faqs[6] & inclusionsList that airport pickup from DPS is included for residential packages; please confirm if any special arrival conditions apply. */}
                <p>
                  <strong>Airport pickup:</strong> Complimentary airport pickup from DPS is included with residential packages; tuition-only students can arrange a transfer or book an airport taxi directly.
                </p>
                <p>
                  <strong>Visas:</strong> Most nationalities can enter on an Indonesian Visa on Arrival / e-VOA (30 days, extendable once to 60 days), which covers the 24-day course. Check your passport&apos;s current entry rules before booking flights.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ===== LOCATION & MAP ===== */}
        <section className="py-20 bg-secondary/30" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
              {tCommon("location") || "Location"}
            </h2>
            <p className="text-center text-muted-foreground mb-12">
              YogaGarhi, Gianyar, Bali 80515, Indonesia
            </p>

            <div className="max-w-4xl mx-auto">
              <div className="aspect-video rounded-lg overflow-hidden bg-muted shadow-elevated">
                <MapFacade
                  src="https://maps.google.com/maps?q=-8.4982,115.3051&hl=en&z=15&output=embed"
                  heightClass="h-full"
                  addressLabel="YogaGarhi, Gianyar, Bali 80515, Indonesia"
                  title={locale === "it" ? "Sede Yogagarhi - Gianyar, Bali" : tx("course", "Yogagarhi Location - Gianyar, Bali")}
                />
              </div>

              {/* Location Details */}
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button variant="outline" asChild>
                  <a
                    href="https://maps.app.goo.gl/VSRyCTgeJJBCBPrU7"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    {t("ethicsExtra.openGoogleMaps")}
                  </a>
                </Button>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{t("ethicsExtra.open24Hours")}</span> • Gianyar, Bali
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== HELPFUL GUIDES SECTION ===== */}
        <HelpfulGuidesSection />

        {/* ===== IS THIS TRAINING RIGHT FOR YOU? ===== */}
        {locale === "en" && (
          <section className="py-16 bg-secondary/20" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
            <div className="container mx-auto px-4 max-w-4xl prose-copy">
              <h2 className="font-heading text-[28px] md:text-[36px] font-bold text-foreground mb-6">
                Is This Training Right for You?
              </h2>
              <div className="space-y-4 text-base md:text-[17px] leading-[1.65] text-foreground">
                <p>
                  Our 200-hour YTTC is built for serious beginners and steady practitioners who want to understand yoga deeply, not just tick a box for a certificate. Join us if you:
                </p>
                <ul className="list-disc pl-6 space-y-3">
                  <li>Can commit to a 6 AM start, two daily asana classes and study sessions six days a week</li>
                  <li>Want small-group posture feedback (max 8–10 students) rather than a 40-person hall</li>
                  <li>Value traditional Indian philosophy and breathwork as much as physical flow</li>
                  <li>Want to graduate ready to teach safely, whether you plan to teach full-time or deepen your own practice</li>
                </ul>
                <p>
                  Still comparing schools or countries? Read our honest guide on{" "}
                  <Link
                    href="/blogs/yoga-teacher-training-retreat-abroad"
                    className="text-primary underline underline-offset-2 font-medium"
                  >
                    how to choose a teacher training retreat abroad
                  </Link>
                  .
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ===== FREQUENTLY ASKED QUESTIONS ===== */}
        <CourseFAQSection
          intro={locale === "en" ? "Short, direct answers to the questions students ask us most about this course." : undefined}
        />

        {/* ===== ALSO AVAILABLE IN RISHIKESH & VARKALA ===== */}
        <AlsoAvailableInRishikeshSection locale={locale} showBaliVsRishikeshLink />
        <AlsoAvailableInVarkalaSection locale={locale} />


    </>
  );
}
