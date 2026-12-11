"use client";
import Image from "next/image";
import { BookOpen, Leaf, Zap, Award, Users, GraduationCap, RefreshCw, Globe, MessageCircle } from "lucide-react";
import { getCloudinaryImage } from "@/utils/cloudinary";

// Cloudinary image paths
const imgPreTtc = getCloudinaryImage("pre-yttc-online.png");
const imgAyurveda = getCloudinaryImage("yoga-lifestyle.jpg");
const imgShivShakti = getCloudinaryImage("himalayan-lineage.jpg");
const imgPhilosophy = getCloudinaryImage("living-philosophy.jpg");
const imgSmallGroup = getCloudinaryImage("small-group-work.jpg");
const imgSequencing = getCloudinaryImage("yoga-sequences.png");
const imgAssistant = getCloudinaryImage("warrior-sequence.png");
const imgRepeat = getCloudinaryImage("group-class.png");
const imgFamily = getCloudinaryImage("yoga-alliance-graduates.png");
const imgTradition = getCloudinaryImage("himalayan-lineage.jpg");

// Lotus SVG for decorative purposes
const LotusDecor = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="1">
    <path d="M50 55 C50 40, 30 30, 20 40 C10 50, 30 55, 50 55" />
    <path d="M50 55 C50 40, 70 30, 80 40 C90 50, 70 55, 50 55" />
    <path d="M50 55 C50 35, 35 20, 30 30 C25 40, 40 50, 50 55" />
    <path d="M50 55 C50 35, 65 20, 70 30 C75 40, 60 50, 50 55" />
    <path d="M50 55 C50 30, 50 15, 50 25 C50 35, 50 45, 50 55" />
  </svg>
);

import { useTranslations } from "next-intl";
import { useIdText } from "#id-text";

/** Renders text with "\n\n" breaks as separate blocks; plain text renders unchanged. */
function withBreaks(text: string) {
  const parts = text.split("\n\n");
  if (parts.length === 1) return text;
  return parts.map((part, i) => (i === 0 ? part : <span key={i} className="block mt-3">{part}</span>));
}

export default function WhyChooseUs({ intro }: { intro?: string } = {}) {
  const t = useTranslations("home.whyChoose");
  const tx = useIdText();
  return (
    <section
      className="py-24 bg-gradient-to-b from-background via-muted/30 to-background relative overflow-hidden"
      style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 7600px' }}
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full border border-primary" />
        <div className="absolute bottom-20 right-10 w-48 h-48 rounded-full border border-primary" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-primary" />
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="font-heading text-[28px] md:text-[36px] font-black text-foreground mb-6 tracking-widest uppercase">
            {t("heading")}
          </h2>
          {intro && (
            <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65] max-w-2xl mx-auto mb-6">
              {intro}
            </p>
          )}
          <LotusDecor className="w-16 h-10 mx-auto text-primary/40" />
        </div>

        <div className="max-w-6xl mx-auto space-y-20">
          
          {/* ================= STAGE 1: BEFORE & AFTER THE COURSE ================= */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-extrabold uppercase tracking-wider">
                {t("stage1")}
              </span>
              <h3 className="text-[20px] md:text-[22px] font-bold text-foreground uppercase tracking-widest">
                {t("stage1Title")}
              </h3>
              <div className="h-px bg-border flex-1" />
            </div>

            <div className="grid md:grid-cols-3 gap-8 items-stretch">
              {/* Pre-TTC Mentorship */}
              <div className="md:col-span-3 group relative rounded-2xl overflow-hidden border border-border bg-card shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col lg:flex-row items-stretch">
                {/* Left content */}
                <div className="flex-1 p-8 lg:p-12 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                      {t("preTtcBadge")}
                    </div>
                    <h4 className="font-heading text-[18px] font-bold text-foreground group-hover:text-primary transition-colors">
                      {t("preTtcTitle")}
                    </h4>
                    {/* Desktop full text */}
                    <p className="hidden md:block text-muted-foreground text-base md:text-[17px] leading-[1.65] max-w-[70ch]">
                      {withBreaks(t("preTtcDesc"))}
                    </p>
                    {/* Mobile accordion */}
                    <div className="md:hidden text-muted-foreground text-base leading-[1.65]">
                      <p>{withBreaks(t("preTtcDesc"))}</p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-sm font-bold text-foreground uppercase tracking-wider">{t("preTtcTag")}</span>
                    </div>

                    <a
                      href={"https://wa.me/917895350563?text=" + encodeURIComponent(tx("prefill", "Hello Yogagarhi, I would like to join the free Preparation for YTTC Program. Please guide me."))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 h-10 px-6 rounded-xl bg-[#25D366] text-white hover:bg-[#20ba5a] text-sm font-bold shadow-md transition-all duration-300 w-fit self-start sm:self-auto"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {t("joinUs")}
                    </a>
                  </div>
                </div>
                {/* Right image */}
                <div className="lg:w-2/5 min-h-[250px] relative overflow-hidden">
                  <Image
                    src={imgPreTtc}
                    alt={t("preTtcTitle")}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ objectPosition: "center -45px" }}
                  />
                </div>
              </div>

              {/* 1-Year Post-TTC Support */}
              <div className="md:col-span-3 group relative rounded-2xl overflow-hidden border border-border bg-card shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col lg:flex-row-reverse items-stretch">
                {/* Right content */}
                <div className="flex-1 p-8 lg:p-12 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                      {t("postTtcBadge")}
                    </div>
                    <h4 className="font-heading text-[18px] font-bold text-foreground group-hover:text-primary transition-colors">
                      {t("postTtcTitle")}
                    </h4>
                    {/* Full text on both desktop and mobile */}
                    <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65] max-w-[70ch] break-words">
                      {withBreaks(t("postTtcDesc"))}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <RefreshCw className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-sm font-bold text-foreground uppercase tracking-wider">{t("postTtcTag")}</span>
                  </div>
                </div>
                {/* Left image */}
                <div className="lg:w-2/5 min-h-[250px] relative overflow-hidden">
                  <Image
                    src={imgFamily}
                    alt={t("postTtcBadge")}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ objectPosition: "center" }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ================= STAGE 2: GOING DEEP ================= */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-extrabold uppercase tracking-wider">
                {t("stage2")}
              </span>
              <h3 className="text-[20px] md:text-[22px] font-bold text-foreground uppercase tracking-widest">
                {t("stage2Title")}
              </h3>
              <div className="h-px bg-border flex-1" />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Multi-Style & Ayurveda */}
              <div className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:shadow-lg transition-all duration-500 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={imgAyurveda}
                      alt={t("multiStyleTitle")}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-primary/95 text-primary-foreground text-sm font-bold z-10 shadow-sm">
                      {t("multiStyleBadge")}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Leaf className="w-4 h-4 text-primary" />
                      <span className="text-sm font-bold text-primary uppercase tracking-wider">{t("multiStyleCategory")}</span>
                    </div>
                    <h4 className="font-heading text-[18px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {t("multiStyleTitle")}
                    </h4>
                    <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65]">
                      {t("multiStyleDesc")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Shiv-Shakti Method */}
              <div className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:shadow-lg transition-all duration-500 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={imgShivShakti}
                      alt={t("methodTitle")}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-primary/95 text-primary-foreground text-sm font-bold z-10 shadow-sm">
                      {t("methodBadge")}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Zap className="w-4 h-4 text-primary" />
                      <span className="text-sm font-bold text-primary uppercase tracking-wider">{t("methodCategory")}</span>
                    </div>
                    <h4 className="font-heading text-[18px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {t("methodTitle")}
                    </h4>
                    <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65]">
                      {t("methodDesc")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Philosophy-Driven */}
              <div className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:shadow-lg transition-all duration-500 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={imgPhilosophy}
                      alt={t("philosophyTitle")}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-primary/95 text-primary-foreground text-sm font-bold z-10 shadow-sm">
                      {t("philosophyBadge")}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Award className="w-4 h-4 text-primary" />
                      <span className="text-sm font-bold text-primary uppercase tracking-wider">{t("philosophyCategory")}</span>
                    </div>
                    <h4 className="font-heading text-[18px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {t("philosophyTitle")}
                    </h4>
                    <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65]">
                      {t("philosophyDesc")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Real tradition, taught clearly */}
              <div className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:shadow-lg transition-all duration-500 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={imgTradition}
                      alt={t("traditionTitle")}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-primary/95 text-primary-foreground text-sm font-bold z-10 shadow-sm">
                      {t("traditionBadge")}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="w-4 h-4 text-primary" />
                      <span className="text-sm font-bold text-primary uppercase tracking-wider">{t("traditionCategory")}</span>
                    </div>
                    <h4 className="font-heading text-[18px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {t("traditionTitle")}
                    </h4>
                    <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65]">
                      {t("traditionDesc")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Intimate learning */}
              <div className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:shadow-lg transition-all duration-500 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={imgSmallGroup}
                      alt={t("smallGroupCardTitle")}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-primary/95 text-primary-foreground text-sm font-bold z-10 shadow-sm">
                      {t("smallGroupBadge")}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Users className="w-4 h-4 text-primary" />
                      <span className="text-sm font-bold text-primary uppercase tracking-wider">{t("smallGroupCategory")}</span>
                    </div>
                    <h4 className="font-heading text-[18px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {t("smallGroupCardTitle")}
                    </h4>
                    <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65]">
                      {t("smallGroupCardDesc")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Learn how to actually work as a teacher */}
              <div className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:shadow-lg transition-all duration-500 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={imgAssistant}
                      alt={t("careerTitle")}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-primary/95 text-primary-foreground text-sm font-bold z-10 shadow-sm">
                      {t("careerBadge")}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <GraduationCap className="w-4 h-4 text-primary" />
                      <span className="text-sm font-bold text-primary uppercase tracking-wider">{t("careerCategory")}</span>
                    </div>
                    <h4 className="font-heading text-[18px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {t("careerTitle")}
                    </h4>
                    <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65]">
                      {t("careerDesc")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= STAGE 3: TEACHING & AFTER ================= */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-extrabold uppercase tracking-wider">
                {t("stage3")}
              </span>
              <h3 className="text-[20px] md:text-[22px] font-bold text-foreground uppercase tracking-widest">
                {t("stage3Title")}
              </h3>
              <div className="h-px bg-border flex-1" />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* 35+ Sequencing Book */}
              <div className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:shadow-lg transition-all duration-500 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={imgSequencing}
                      alt={t("seqBookTitle")}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-primary/95 text-primary-foreground text-sm font-bold z-10 shadow-sm">
                      {t("seqBookBadge")}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="w-4 h-4 text-primary" />
                      <span className="text-sm font-bold text-primary uppercase tracking-wider">{t("seqBookCategory")}</span>
                    </div>
                    <h4 className="font-heading text-[18px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {t("seqBookTitle")}
                    </h4>
                    <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65]">
                      {t("seqBookDesc")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Assistant Teacher */}
              <div className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:shadow-lg transition-all duration-500 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={imgAssistant}
                      alt={t("assistantTitle")}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-primary/95 text-primary-foreground text-sm font-bold z-10 shadow-sm">
                      {t("assistantBadge")}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <GraduationCap className="w-4 h-4 text-primary" />
                      <span className="text-sm font-bold text-primary uppercase tracking-wider">{t("assistantCategory")}</span>
                    </div>
                    <h4 className="font-heading text-[18px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {t("assistantTitle")}
                    </h4>
                    <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65]">
                      {t("assistantDesc")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Free Course Repeat */}
              <div className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:shadow-lg transition-all duration-500 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={imgRepeat}
                      alt={t("repeatCardTitle")}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-primary/95 text-primary-foreground text-sm font-bold z-10 shadow-sm">
                      {t("repeatBadge")}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <RefreshCw className="w-4 h-4 text-primary" />
                      <span className="text-sm font-bold text-primary uppercase tracking-wider">{t("repeatCategory")}</span>
                    </div>
                    <h4 className="font-heading text-[18px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {t("repeatCardTitle")}
                    </h4>
                    <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65]">
                      {t("repeatCardDesc")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Global Family */}
              <div className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:shadow-lg transition-all duration-500 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={imgFamily}
                      alt={t("communityTitle")}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-primary/95 text-primary-foreground text-sm font-bold z-10 shadow-sm">
                      {t("communityBadge")}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Globe className="w-4 h-4 text-primary" />
                      <span className="text-sm font-bold text-primary uppercase tracking-wider">{t("communityBadge")}</span>
                    </div>
                    <h4 className="font-heading text-[18px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {t("communityTitle")}
                    </h4>
                    <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65]">
                      {t("communityDesc")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom decoration */}
        <div className="flex items-center justify-center gap-3 mt-20">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/30" />
          <div className="w-2 h-2 rounded-full bg-primary/30" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/30" />
        </div>
      </div>
    </section>
  );
}
