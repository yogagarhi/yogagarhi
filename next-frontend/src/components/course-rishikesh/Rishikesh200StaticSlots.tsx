import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Award, Users, Leaf, MapPin, BookOpen, Heart,
  Check, ChevronDown, Play,
  Calendar, Clock, Star, Instagram, Sparkles,
  GraduationCap, Mountain, RefreshCw, Globe, UsersRound,
  Activity, ShieldCheck,
} from "lucide-react";
import { getCloudinaryImage } from "@/utils/cloudinary";
import { googleReviews } from "@/constants/googleReviews";
import CourseGoogleReviewCard from "@/components/common/CourseGoogleReviewCard";
import WhyChooseUs from "@/components/home/WhyChooseUsServer";
import FounderSection from "@/components/home/FounderSection";
import StudentStoriesSection from "@/components/home/StudentStoriesSection";
import HomeGallerySection from "@/components/home/HomeGallerySectionServer";
import TrustBadgesRow from "@/components/course-rishikesh/TrustBadgesRow";
import WhyRishikeshSection from "@/components/course-rishikesh/WhyRishikeshSection";
import YogaGarhiDifferenceSection from "@/components/course-rishikesh/YogaGarhiDifferenceSection";
import HowToReachRishikeshSection from "@/components/course-rishikesh/HowToReachRishikeshSection";
import BestTimeToVisitRishikeshSection from "@/components/course-rishikesh/BestTimeToVisitRishikeshSection";
import RishikeshFAQSection from "@/components/course-rishikesh/RishikeshFAQSection";
import CompareCoursesTable from "@/components/course-rishikesh/CompareCoursesTable";
import ExploreMoreCoursesSection from "@/components/course-rishikesh/ExploreMoreCoursesSection";
import AlsoAvailableInVarkalaSection from "@/components/course-varkala/AlsoAvailableInVarkalaSection";
import { RishikeshQuickFacts, RishikeshWhoFor, RishikeshRelatedGuides } from "@/components/course-rishikesh/RishikeshSeoBlocks";
import { RISHIKESH_FAQS_200_HOUR_EN } from "@/constants/rishikeshCourseData";

const apartCeremony = getCloudinaryImage("ceremony.png");
const apartChildPose = getCloudinaryImage("child-pose.png");
const apartMountainPose = getCloudinaryImage("mountain-pose.png");
const apartYogaAllianceGraduates = getCloudinaryImage("yoga-alliance-graduates.png");
const apartMeditationPractice = getCloudinaryImage("meditation-practice.jpg");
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
];

const excursions = [
  { title: "Ganga Aarti at Parmarth Niketan", description: "Witness the sacred evening Ganga Aarti on the holy banks of the Ganges — a mesmerizing ceremony of light, Vedic chanting, and deep spiritual devotion.", image: apartCeremony, icon: Sparkles },
  { title: "Kunjapuri Himalayan Sunrise Trek", description: "Experience breathtaking sunrise views of snow-capped Himalayan peaks at Kunjapuri Temple (1,676m). Meditate in the serene mountain air overlooking the sacred valley.", image: apartMountainPose, icon: Mountain },
  { title: "Vashistha Cave Meditation", description: "Meditate in the ancient subterranean cave of Sage Vashistha along the sacred white-sand banks of the Ganges, renowned for profound stillness.", image: apartMeditationPractice, icon: Sparkles },
];

export function RishikeshTopStaticSlot() {
  return (
    <>
        {/* ===== QUICK FACTS + BEGINNERS (SEO, server-rendered text) ===== */}
        <RishikeshQuickFacts hours="200" />
        <RishikeshWhoFor hours="200" />

        {/* ===== TRUST BADGES ROW ===== */}
        <TrustBadgesRow locale="en" />

        {/* ===== WHY CHOOSE RISHIKESH ===== */}
        <WhyRishikeshSection locale="en" />

        {/* ===== THE YOGAGARHI DIFFERENCE ===== */}
        <YogaGarhiDifferenceSection locale="en" />

        <WhyChooseUs />

        {/* ===== STUDENT TESTIMONIALS SECTION ===== */}
        <section className="py-20 bg-secondary/20 overflow-hidden relative" style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 950px' }}>
          {/* Subtle background decorative shapes */}
          <div className="absolute top-1/2 left-10 w-72 h-72 rounded-full bg-primary/5 blur-3xl -translate-y-1/2 pointer-events-none" />
          <div className="absolute top-1/2 right-10 w-72 h-72 rounded-full bg-accent/5 blur-3xl -translate-y-1/2 pointer-events-none" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-extrabold uppercase tracking-widest mb-3">
                Student Stories
              </span>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-foreground mb-4">
                Hearts Transformed at Yogagarhi
              </h2>
              <p className="max-w-2xl mx-auto text-sm md:text-base text-muted-foreground italic">
                "Don't take our word for it. Hear from the practitioners who lived the journey."
              </p>
            </div>

            {/* Horizontal Scrollable Testimonial Cards */}
            <div className="relative">
              {/* Gradient fade edges for scroll visual */}
              <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background/10 to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background/10 to-transparent z-10 pointer-events-none" />

              <div tabIndex={0} role="region" aria-label="Course highlights" className="overflow-x-auto scrollbar-hide pb-6 -mx-4 px-4 flex gap-6 snap-x snap-mandatory focus:outline-none">
                {[
                  {
                    name: "Gurpreet Kaur Dhou",
                    country: "Canada",
                    quote: "YogaGhari is truly authentic and deeply rooted in the real essence of yoga. From the very beginning, I felt seen and supported as a person, not treated as just another number. The teachers genuinely care about your growth and help you build confidence in your own voice.",
                    avatarLetter: "G"
                  },
                  {
                    name: "Ilksen Doğan",
                    country: "Turkey",
                    quote: "Sachin is hands down one of the most knowledgeable yoga teachers I have been taught by. Despite me being an absolute beginner, he was patient and encouraging. I was able to confidently understand the foundations of asana alignment.",
                    avatarLetter: "I"
                  },
                  {
                    name: "Aleksandra Dyachenko",
                    country: "Russia",
                    quote: "I completed my yoga teacher training with YogaGarhi, and it was truly magical. 🌺 The knowledge I gained was deep and authentic. The teachers are real mentors who teach from the heart with kindness and wisdom. Felt like being part of a big, warm family.",
                    avatarLetter: "A"
                  },
                  {
                    name: "Amy Letourneau",
                    country: "Canada",
                    quote: "Sachin is such an amazing teacher and human. The training I did here was the start of a beautiful yoga journey, which has now led me to be confident enough to teach in multiple countries around the world.",
                    avatarLetter: "A"
                  },
                  {
                    name: "Lisa Beltman",
                    country: "Germany",
                    quote: "I really appreciate Sachin Ji’s calm, friendly, and welcoming energy. He is knowledgeable and takes the time to guide each student with care. His classes are structured in such a way that you find yourself doing more than you thought you could.",
                    avatarLetter: "L"
                  },
                  {
                    name: "Nicole Drake",
                    country: "Australia",
                    quote: "Sachin’s instruction helped my practice and asana skills develop beyond what I believed I could achieve. I learned the traditional way to practice yoga, with extensive knowledge in anatomy, traditional practice, and alignment.",
                    avatarLetter: "N"
                  }
                ].map((story, idx) => (
                  <div
                    key={idx}
                    className="w-[300px] md:w-[380px] bg-card rounded-2xl border border-border/80 p-8 shadow-sm flex flex-col justify-between flex-shrink-0 snap-align-start hover:shadow-md hover:border-primary/30 transition-all duration-300 relative group"
                  >
                    {/* Quotation icon overlay */}
                    <span className="absolute right-6 top-6 text-primary/10 text-6xl font-serif pointer-events-none group-hover:text-primary/20 transition-colors select-none">
                      “
                    </span>

                    <div className="space-y-4">
                      {/* Rating stars */}
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                        ))}
                      </div>

                      {/* Quote text */}
                      <p className="text-muted-foreground text-sm md:text-base leading-relaxed italic relative z-10">
                        "{story.quote}"
                      </p>
                    </div>

                    {/* Student Info */}
                    <div className="flex items-center gap-4 mt-8 pt-6 border-t border-border/60">
                      <div className="w-12 h-12 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center font-heading text-lg flex-shrink-0 border border-primary/20">
                        {story.avatarLetter}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-heading text-sm font-bold text-foreground group-hover:text-primary transition-colors break-words">
                          {story.name}
                        </h3>
                        <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">
                          {story.country}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>


    </>
  );
}

export function RishikeshMidWorkshopsSupportScheduleSlot() {
  return (
    <>
        {/* ===== SPECIAL WORKSHOPS ===== */}
        <section className="py-20 bg-secondary/30" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
              Special Workshops Included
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
              Enhance your training with these exclusive bonus workshops — all included free
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {workshops.map((workshop, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-2xl bg-card shadow-card hover:shadow-elevated transition-all duration-500"
                >
                  {/* Image Container with Overlay */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={workshop.image}
                      alt={`${workshop.title} workshop at YogaGarhi`}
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
                    <h3 className="absolute bottom-4 left-4 right-4 font-heading text-xl font-bold text-white leading-tight">
                      {workshop.title}
                    </h3>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <p className="text-sm text-muted-foreground leading-relaxed">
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
        < section className="py-24 bg-background" >
          <div className="container mx-auto px-4">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">
                Post-Program Support
              </h2>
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
              {[
                {
                  image: postSupport1,
                  title: "Bi-annual Upgrade Programs",
                  description: "Programs to deepen your experience of the practices and upgrade your teaching skills"
                },
                {
                  image: postSupport2,
                  title: "Extensive Alumni Support",
                  description: "A dedicated alumni platform for queries, clarifications, and continuous learning"
                },
                {
                  image: postSupport3,
                  title: "Community Connection",
                  description: "Integration into a vibrant and supportive global community of YogaGarhi alumni"
                },
                {
                  image: postSupport4,
                  title: "Teaching Resources",
                  description: "Access to a repository of articles, videos, and teaching materials"
                }
              ].map((item, index) => (
                <div key={index} className="text-center group">
                  {/* Circular Image */}
                  <div className="relative mx-auto mb-6 w-48 h-48 rounded-full overflow-hidden border-4 border-secondary group-hover:border-primary/30 transition-all duration-300 shadow-card group-hover:shadow-elevated">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-lg font-bold text-foreground mb-3">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed px-2">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Highlights - Important Support Pillars */}
            <div className="mt-20">
              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {/* Lifetime Course Repetition */}
                <div className="group relative p-6 rounded-2xl bg-white dark:bg-card border border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-500 text-center">
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <RefreshCw className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading font-bold text-foreground mb-2">Lifetime Free Course Repetation</h4>
                  <p className="text-xs text-muted-foreground">Repeat same course forever at no extra tuition cost.</p>
                </div>

                {/* Assistant Teaching Opportunities */}
                <div className="group relative p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 hover:border-primary/40 hover:shadow-xl transition-all duration-500 text-center overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rounded-bl-full translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500" />
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading font-bold text-foreground mb-2">Assistant Teaching Mentorship</h4>
                  <p className="text-xs text-muted-foreground">Apply to become an assistant teacher in future batches.</p>
                </div>

                {/* Global Alumni Network */}
                <div className="group relative p-6 rounded-2xl bg-white dark:bg-card border border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-500 text-center">
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <Users className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading font-bold text-foreground mb-2">Alumni Family</h4>
                  <p className="text-xs text-muted-foreground">Stay connected with a global community of practitioners.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FounderSection />

        <StudentStoriesSection />

        {/* ===== DAILY SCHEDULE ===== */}
        <section className="py-20 bg-secondary/30" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 1444px" }}>
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-primary mb-4">
              Daily Schedule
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
              A typical day at YogaGarhi is designed to balance intensive learning with rest and integration.
            </p>

            <div className="max-w-3xl mx-auto">
              <div className="relative space-y-4">
                {/* Vertical connecting line */}
                <div className="absolute left-[calc(6rem+1.5rem+0.5rem-1px)] md:left-[calc(7rem+1.5rem+0.5rem-1px)] top-2 bottom-2 w-0.5 bg-primary/30" />

                {dailySchedule.map((item, index) => (
                  <div
                    key={index}
                    className="relative flex items-center gap-2 sm:gap-6 min-w-0"
                  >
                    {/* Time */}
                    <div className="w-16 min-[375px]:w-20 sm:w-24 md:w-28 flex-shrink-0 text-right min-w-0">
                      <span className="font-heading text-xs min-[375px]:text-sm sm:text-lg md:text-xl font-semibold text-primary break-words leading-tight block">{item.time}</span>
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
                      <span className="text-foreground font-medium text-xs sm:text-base break-words">{item.activity}</span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-12 text-center text-sm text-muted-foreground">
                Sunday is a full day off for rest, self-study, or optional excursions.
              </p>

              <p className="mt-3 text-center text-sm text-muted-foreground">
                Wondering how the rhythm unfolds across days and weeks? Explore our complete breakdown of{" "}
                <Link
                  href="/blogs/yoga-teacher-training-schedule"
                  className="text-primary hover:underline font-medium"
                >
                  what a typical training day looks like
                </Link>
                .
              </p>

              {/* Sunday Schedule CTA Button */}
              <div className="flex flex-col items-center gap-6 mt-8">
                <Button
                  variant="default"
                  size="lg"
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold shadow-lg"
                  asChild
                >
                  <Link href="/sunday-schedule">
                    Explore Sunday in Rishikesh
                  </Link>
                </Button>

                {/* Special Offer Box */}
                </div>
            </div>
          </div>
        </section >





    </>
  );
}

export function RishikeshCarryTimelineAccomSlot() {
  return (
    <>
        {/* ===== WHAT YOU’LL CARRY HOME - UNIQUE COMPACT DESIGN ===== */}
        <section className="py-16 bg-muted/30 relative overflow-hidden" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
              {/* Left Column: Heading */}
              <div className="lg:w-1/3 lg:sticky lg:top-24">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
                  <Heart className="w-3 h-3 text-primary" fill="currentColor" />
                  <span className="text-[10px] font-bold tracking-widest uppercase text-primary">The Takeaway</span>
                </div>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
                  What You’ll <br />
                  <span className="text-primary italic">Carry Home</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Beyond the physical certificate, you walk away with a transformed perspective, a deeper connection to yourself, and the authentic skills to lead others.
                </p>
                <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/20 relative overflow-hidden group/box">
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                  <p className="text-xs md:text-sm text-foreground font-medium leading-relaxed relative z-10">
                    <span className="text-primary font-bold">Career Impact:</span> After completing the 200-Hour Yoga Teacher Training, you can start teaching yoga <strong className="text-foreground">anywhere in the world</strong> in studios, online live classes, yoga retreats, or through your own independent practice.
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
                    title: "Global Certification",
                    desc: "Yoga Alliance RYT-200 to start your career anywhere.",
                    icon: Award
                  },
                  {
                    title: "Master the Practice",
                    desc: "Expert guidance in Hatha, Vinyasa, Ashtanga & Iyengar.",
                    icon: Activity
                  },
                  {
                    title: "Safety & Anatomy",
                    desc: "Learn to teach and practice safely without injuries.",
                    icon: ShieldCheck
                  },
                  {
                    title: "Spiritual Depth",
                    desc: "Deep dive into Mantras, Meditation, and Philosophy.",
                    icon: Sparkles
                  },
                  {
                    title: "Teaching Skills",
                    desc: "Practical skills to lead, cue, and inspire students.",
                    icon: GraduationCap
                  },
                  {
                    title: "Deep Bonds",
                    desc: "Lifelong connections with a global yoga community.",
                    icon: Users
                  }
                ].map((item, index) => (
                  <div key={index} className="group flex flex-col items-start">
                    <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center mb-4 group-hover:border-primary/50 group-hover:bg-primary/5 transition-all duration-300">
                      <item.icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                    </div>
                    <h3 className="font-heading text-sm sm:text-base font-bold text-foreground mb-1.5 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.desc}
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
                  <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                    Preparation begins on signup
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Start your journey with pre-course materials and guidance
                  </p>
                </div>

                {/* Training Dates */}
                <div className="text-center group">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Calendar className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                    Training: 1st – 22nd of each month
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Immersive 22-day program every month IN RISHIKESH
                  </p>
                </div>

                {/* Lifetime Support */}
                <div className="text-center group">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                    Lifetime Yogagarhi community support
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Forever connected to our global yoga family
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SPECIAL_WORKSHOPS_REMOVED_FROM_HERE */}


        {/* ===== ACCOMMODATION ===== */}
        <section className="py-20 bg-secondary/30 border-t border-border/50" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">
              Accommodation & Campus
            </h2>
            <p className="font-heading text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Accommodation and venue details will be shared soon.
            </p>
          </div>
        </section>


    </>
  );
}

export function RishikeshLowerStaticSlot() {
  return (
    <>
        {/* ===== INSTAGRAM FOLLOW ===== */}
        <section className="py-20 bg-background overflow-hidden" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
          <div className="container mx-auto px-4">
            {/* Header */}
            <div className="text-center mb-12">
              <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">
                Behind the Scenes
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                Follow Our Journey
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Daily moments of transformation, wisdom, and community from Rishikesh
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
                    alt={`YogaGarhi student life on Instagram, photo ${index + 1}`}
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
                    Follow us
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
              <p className="text-primary uppercase tracking-[0.2em] text-sm mb-3">Beyond The Mat</p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
                Sacred Excursions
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
                Immerse yourself IN RISHIKESH's spiritual heritage through transformative experiences
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
              {excursions.map((excursion, index) => {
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
                          alt={excursion.title}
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
                        {excursion.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed px-2">
                        {excursion.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section >

        {/* ===== YOGA ALLIANCE CERTIFICATION ===== */}

        {/* ===== YOGA ALLIANCE CERTIFICATION ===== */}
        <section
          className="py-24 relative overflow-hidden"
         style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}>
          <Image
            src={apartYogaAllianceGraduates}
            alt="Yoga Alliance USA Registered School (RYS 200)"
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
                "YOGAGARHI – 200 Hour YTTC"
              </p>

              {/* Main Title */}
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-amber-500 mb-6">
                Yoga Alliance USA Registered School (RYS 200)
              </h2>

              {/* Description */}
              <p className="text-white/90 text-base md:text-lg max-w-3xl mx-auto mb-10 leading-relaxed">
                Our school, YogaGarhi, is registered with Yoga Alliance USA. Upon completing this course,
                you will receive an internationally recognized certification, allowing you to become a
                <span className="text-white font-medium"> Registered Yoga Teacher (RYT)</span>.
                This certification opens doors for you to teach yoga anywhere in the world.
              </p>

              {/* Certification Badges - Real Images */}
              <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
                                <Image src={yaRys200} alt="RYS 200" width={96} height={96} className="w-auto object-contain hover:scale-110 transition-transform duration-300" />
                <Image src={yaRyt200} alt="RYT 200" width={96} height={96} className="w-auto object-contain hover:scale-110 transition-transform duration-300" />
              </div>

              <div className="mt-8 pt-2">
                <p className="text-white/80 text-sm">
                  Want to know how school certificates differ from registration? Read our complete guide with{" "}
                  <Link
                    href="/blogs/what-is-ryt-200"
                    className="text-amber-400 hover:text-amber-300 font-semibold underline underline-offset-4 transition-colors"
                  >
                    RYT 200 explained
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COURSE_SYLLABUS_REMOVED_FROM_HERE */}









        <HomeGallerySection descOverride="Moments from daily ashram life at YogaGarhi: practice, study, meals and community. Book a video call to see our Tapovan, Rishikesh campus before you join." />

        {/* COURSE_SYLLABUS_MOVED_UP */}





        {/* ===== GOOGLE REVIEWS ===== */}
        <section className="py-20 bg-secondary/30 relative overflow-hidden" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 958px" }}>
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
                <span className="font-heading text-xl font-semibold text-foreground">Google Reviews</span>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
                What Our Bali Graduates Say
              </h2>
              <p className="text-base text-muted-foreground max-w-2xl mx-auto mb-6">
                Our Rishikesh campus opens in March 2027. These reviews are from students who trained with the same founder, Yogacharya Sachin, and the same teaching method at our Bali school.
              </p>

              {/* Overall Rating */}
              <div className="flex items-center justify-center gap-4 mb-2">
                <span className="font-heading text-5xl font-bold text-foreground">5.0</span>
                <div className="text-left">
                  <div className="flex gap-0.5 mb-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">Based on 127 reviews</p>
                </div>
              </div>
            </div>

            {/* Reviews Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {googleReviews.map((review, index) => (
                <CourseGoogleReviewCard key={index} review={review} />
              ))}
            </div>

            {/* View All Reviews Link */}
            <div className="text-center mt-10">
              <a
                href="https://maps.app.goo.gl/VSRyCTgeJJBCBPrU7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
              >
                View all reviews on Google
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
                  <h3 className="font-heading text-2xl font-bold text-foreground">Code of Conduct</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {[
                    "Punctual attendance", "No alcohol/smoking", "Vegetarian only",
                    "Silence in class", "Modest clothing", "Respect all",
                    "No phones in class", "Full attendance required"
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
                  <h3 className="font-heading text-2xl font-bold text-foreground">Refund & Cancellation</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {[
                    "20% deposit (€310 shared room / €400 private room) is non-refundable",
                    "Deposit transferable within 12 months (emergencies)",
                    "Balance refundable 30+ days before start",
                    "No refund after the course begins",
                    "Full refund if school cancels"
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

export function RishikeshBottomStaticSlot() {
  return (
    <>
        {/* ===== HOW TO REACH & TRAVEL ===== */}
        <HowToReachRishikeshSection />

        {/* ===== BEST TIME TO VISIT ===== */}
        <BestTimeToVisitRishikeshSection locale="en" showBlogLink />

        {/* ===== FREQUENTLY ASKED QUESTIONS ===== */}
        <RishikeshFAQSection courseHours="200" faqsOverride={RISHIKESH_FAQS_200_HOUR_EN} ssrAllAnswers />

        {/* ===== RELATED GUIDES ===== */}
        <RishikeshRelatedGuides />

        {/* ===== PROGRAM COMPARISON TABLE ===== */}
        <CompareCoursesTable locale="en" rishikeshEnPrices />

        {/* ===== EXPLORE MORE COURSES ===== */}
        <ExploreMoreCoursesSection currentCourse="200-rishikesh" locale="en" rishikeshEnPrices />
        <AlsoAvailableInVarkalaSection locale="en" />


    </>
  );
}
