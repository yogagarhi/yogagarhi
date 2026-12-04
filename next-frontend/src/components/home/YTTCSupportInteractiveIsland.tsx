"use client";
import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";
import {
  GraduationCap, RefreshCw, Users, BookOpen, Heart,
  CheckCircle2, Star,
  ChevronRight, Play, X, Mail, Send, Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/lazy-dialog";
import { Input } from "@/components/ui/input";
import SacredGeometryLazy from "@/components/3d/SacredGeometryLazy";
import { getCloudinaryImage } from "@/utils/cloudinary";
import { getYttcSupportUI } from "@/constants/homeUiTranslations";

const postSupport1 = getCloudinaryImage("post-support-1.jpg");
const postSupport2 = getCloudinaryImage("post-support-2.jpg");
const postSupport3 = getCloudinaryImage("post-support-3.jpg");
const postSupport4 = getCloudinaryImage("post-support-4.jpg");

// Pre-YTTC Support Items
const preYTTCItems = [
  { icon: "📖", title: "Prepare Your Body", desc: "Start with gentle practices to prepare physically" },
  { icon: "🎯", title: "Get Familiar with Curriculum", desc: "Preview subjects and teaching methodology" },
  { icon: "🧘", title: "Understand Basic Concepts", desc: "Learn foundational yogic principles" },
  { icon: "💪", title: "Feel Confident & Clear", desc: "Arrive grounded, not overwhelmed" },
];

// Post-YTTC Support Items
const postYTTCItems = [
  {
    image: postSupport1,
    icon: RefreshCw,
    title: "Bi-annual Upgrade Programs",
    description: "Programs to deepen your experience of the practices and upgrade your teaching skills"
  },
  {
    image: postSupport2,
    icon: Users,
    title: "Extensive Alumni Support",
    description: "A dedicated alumni platform for queries, clarifications, and continuous learning"
  },
  {
    image: postSupport3,
    icon: Heart,
    title: "Community Connection",
    description: "Integration into a vibrant and supportive global community of YogaGarhi alumni"
  },
  {
    image: postSupport4,
    icon: BookOpen,
    title: "Teaching Resources",
    description: "Access to a repository of articles, videos, and teaching materials"
  }
];

export default function YTTCSupportInteractiveIsland() {
  const t = useTranslations("home.support");
  const tCommon = useTranslations("common");
  const locale = useLocale();
  const yttcUI = getYttcSupportUI(locale);
  const preTitles = [t("b1Title"), t("b2Title"), t("b3Title"), t("tabBefore")];
  const preDescs = [t("b1Desc"), t("b2Desc"), t("b3Desc"), t("subtitle")];
  const postTitles = [t("a1Title"), t("alumniTitle"), t("a3Title"), t("asstTitle")];
  const postDescs = [t("a1Desc"), t("alumniDesc"), t("a3Desc"), t("asstDesc")];

  const [activeTab, setActiveTab] = useState<'pre' | 'post'>('pre');
  const [showPreYTTCDialog, setShowPreYTTCDialog] = useState(false);
  const [showThankYouDialog, setShowThankYouDialog] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isValidEmail = email.trim().length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          language: locale,
          email: email,
          _subject: "New \"Before You Join\" Guide Request",
          _autoresponder: "Namaste! Thank you for requesting our \"Before You Join\" preparation guide. It's being sent to your email right now. We hope it helps you prepare for your life-changing journey with YogaGarhi!"
        }),
      });

      if (response.ok) {
        setShowPreYTTCDialog(false);
        setShowThankYouDialog(true);
        setEmail("");
      } else {
        throw new Error('Failed to send request');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Interactive Tab Navigation */}
      <div className="max-w-3xl mx-auto mb-16">
        <div className="relative bg-secondary/50 rounded-full p-1 sm:p-2 flex">
          {/* Sliding Background */}
          <div
            className={`absolute top-1 bottom-1 sm:top-2 sm:bottom-2 w-1/2 bg-background rounded-full shadow-card transition-all duration-500 ease-out ${activeTab === 'post' ? 'left-[calc(50%-0.125rem)]' : 'left-1 sm:left-2'
              }`}
          />

          {/* Pre YTTC Tab */}
          <button
            onClick={() => setActiveTab('pre')}
            className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 sm:gap-3 py-2 sm:py-4 px-2 sm:px-6 rounded-full transition-all duration-300 min-w-0 ${activeTab === 'pre'
              ? 'text-foreground'
              : 'text-muted-foreground hover:text-foreground/80'
              }`}
          >
            <div className={`w-7 h-7 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${activeTab === 'pre' ? 'bg-primary/20' : 'bg-transparent'
              }`}>
              <GraduationCap className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-300 ${activeTab === 'pre' ? 'text-primary' : ''}`} />
            </div>
            <div className="text-left min-w-0">
              <p className="font-heading font-bold text-xs sm:text-base md:text-lg break-words">{t("tabPre")}</p>
            </div>
          </button>

          {/* Post YTTC Tab */}
          <button
            onClick={() => setActiveTab('post')}
            className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 sm:gap-3 py-2 sm:py-4 px-2 sm:px-6 rounded-full transition-all duration-300 min-w-0 ${activeTab === 'post'
              ? 'text-foreground'
              : 'text-muted-foreground hover:text-foreground/80'
              }`}
          >
            <div className={`w-7 h-7 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${activeTab === 'post' ? 'bg-primary/20' : 'bg-transparent'
              }`}>
              <RefreshCw className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-300 ${activeTab === 'post' ? 'text-primary' : ''}`} />
            </div>
            <div className="text-left min-w-0">
              <p className="font-heading font-bold text-xs sm:text-base md:text-lg break-words">{t("tabPost")}</p>
            </div>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="relative min-h-[500px]">
        {/* Pre-YTTC Content */}
        <div className={`transition-all duration-500 ${activeTab === 'pre'
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8 absolute inset-0 pointer-events-none'
          }`}>
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: Visual Card with 3D Background */}
              <div className="relative">
                {/* Main Card */}
                <div className="relative bg-gradient-to-br from-amber-50/90 via-orange-50/80 to-yellow-50/70 dark:from-amber-950/40 dark:via-orange-950/30 dark:to-yellow-950/20 rounded-3xl p-8 border border-amber-200/50 dark:border-amber-800/30 overflow-hidden min-h-[500px] flex flex-col">
                  {/* 3D Background with SVG Fallback */}
                  <SacredGeometryLazy />

                  {/* Content with z-index for readability */}
                  <div className="relative z-10">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-semibold mb-6 shadow-lg">
                      <Star className="w-4 h-4 fill-white" />
                      {tCommon("worldsFirst")} {tCommon("preYttcAcademy")}
                    </div>

                    <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                      {t("b1Title")}
                    </h3>

                    <p className="text-muted-foreground mb-8 leading-relaxed">
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 rounded-full text-sm font-semibold border border-amber-200 dark:border-amber-700">{t("optOnline")}</span>
                      {" "}
                      {t("b1Desc")}
                    </p>

                    {/* Feature List */}
                    <div className="space-y-4">
                      {preYTTCItems.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-4 p-4 bg-white/90 dark:bg-background/90 rounded-xl border border-amber-200/50 dark:border-amber-800/30 hover:border-amber-400/50 dark:hover:border-amber-600/50 transition-all duration-300 group backdrop-blur-sm shadow-sm hover:shadow-md"
                        >
                          <div className="text-2xl">{item.icon}</div>
                          <div>
                            <h4 className="font-heading font-semibold text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                              {preTitles[index] || item.title}
                            </h4>
                            <p className="text-sm text-muted-foreground">{preDescs[index] || item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating Accent */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-xl" />
              </div>

              {/* Right: Message */}
              <div className="lg:pl-8">
                <div className="inline-flex items-center gap-2 text-amber-900 dark:text-amber-200 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="text-sm font-semibold uppercase tracking-wider">{t("compOpt")}</span>
                </div>

                <h3 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                  {t("title")}
                </h3>

                <div className="space-y-4 text-muted-foreground mb-8">
                  <p>
                    {t("desc")}
                  </p>
                  <p>
                    <span className="text-foreground font-medium">{t("noPanic")}</span>.
                    {" "}
                    <span className="text-foreground font-medium">{t("grounded")}</span>.
                    {" "}
                    <span className="text-amber-900 dark:text-amber-300 font-bold">{t("gentlyPrep")}</span>.
                  </p>
                </div>

                {/* CTA Button with Premium Styling */}
                <Button
                  onClick={() => setShowPreYTTCDialog(true)}
                  className="group relative overflow-hidden rounded-full px-8 py-6 bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-600 hover:via-amber-700 hover:to-orange-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 border-0"
                >
                  {/* Shimmer Effect */}
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

                  <span className="relative flex items-center gap-2">
                    <GraduationCap className="w-5 h-5" />
                    {t("tabBefore")}
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Post-YTTC Content */}
        <div className={`transition-all duration-500 ${activeTab === 'post'
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8 absolute inset-0 pointer-events-none'
          }`}>
          <div className="max-w-6xl mx-auto">
            {/* Top Message */}
            <div className="text-center mb-12">
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
                {t("title")}
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t("subtitle")}
              </p>
            </div>

            {/* Support Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {postYTTCItems.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={index}
                    className="group text-center"
                  >
                    {/* Hexagonal Image Container */}
                    <div className="relative mx-auto mb-6 w-40 h-40">
                      {/* Animated Ring */}
                      <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20 group-hover:border-primary/40 group-hover:rotate-180 transition-all duration-1000" />

                      {/* Image */}
                      <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-background shadow-card group-hover:shadow-elevated transition-all duration-300">
                        <Image
                          src={item.image}
                          alt={yttcUI.postCards[index]?.title || postTitles[index] || item.title}
                          fill
                          sizes="160px"
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        {/* Overlay on Hover */}
                        <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                      </div>

                      {/* Icon Badge */}
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-md">
                        <IconComponent className="w-5 h-5 text-primary-foreground" />
                      </div>
                    </div>

                    {/* Title */}
                    <h4 className="font-heading text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {yttcUI.postCards[index]?.title || postTitles[index] || item.title}
                    </h4>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm leading-relaxed px-2">
                      {yttcUI.postCards[index]?.description || postDescs[index] || item.description}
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
                  <h4 className="font-heading font-bold text-foreground mb-2">{t("a2Title")}</h4>
                  <p className="text-xs text-muted-foreground">{t("a2Desc")}</p>
                </div>

                {/* Assistant Teaching Opportunities */}
                <div className="group relative p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 hover:border-primary/40 hover:shadow-xl transition-all duration-500 text-center overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rounded-bl-full opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading font-bold text-foreground mb-2 break-words hyphens-auto min-w-0">{t("asstTitle")}</h4>
                  <p className="text-xs text-muted-foreground break-words">{t("asstDesc")}</p>
                </div>

                {/* Global Alumni Network */}
                <div className="group relative p-6 rounded-2xl bg-white dark:bg-card border border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-500 text-center">
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <Users className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading font-bold text-foreground mb-2">{t("alumniTitle")}</h4>
                  <p className="text-xs text-muted-foreground">{t("alumniDesc")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Visual at Bottom */}
      <div className="mt-20 max-w-4xl mx-auto px-2 md:px-0">
        <div className="relative flex items-center justify-between">
          {/* Line */}
          <div className="absolute inset-x-0 top-1/2 h-0.5 bg-gradient-to-r from-primary/50 via-primary to-primary/50 -translate-y-1/2" />

          {/* Before You Join Point */}
          <div
            className="relative z-10 flex flex-col items-center cursor-pointer group transition-all duration-300"
            onClick={() => setActiveTab('pre')}
          >
            <div className={`w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center transition-all duration-500 z-20 ${activeTab === 'pre'
              ? 'bg-primary text-primary-foreground shadow-[0_0_20px_rgba(var(--primary),0.3)] ring-4 ring-primary/20 scale-110'
              : 'bg-background/80 backdrop-blur-sm border-2 border-primary/40 text-primary group-hover:scale-110 shadow-sm'
              }`}>
              <GraduationCap className="w-5 h-5 md:w-7 md:h-7" />
            </div>

            <div className={`mt-4 px-2 md:px-6 py-2 md:py-2.5 rounded-full transition-all duration-500 border flex flex-col items-center md:min-w-[150px] backdrop-blur-md ${activeTab === 'pre'
              ? 'bg-primary/90 text-primary-foreground border-primary/50 shadow-[0_8px_32px_rgba(var(--primary),0.25)] -translate-y-1'
              : 'bg-white/40 dark:bg-white/5 border-white/20 dark:border-white/10 text-foreground shadow-[0_4px_16px_rgba(0,0,0,0.08)] group-hover:bg-white/60 group-hover:shadow-lg group-hover:-translate-y-0.5'
              }`}>
              <p className="font-heading font-bold text-[10px] md:text-sm leading-tight text-center whitespace-nowrap md:whitespace-normal">{t("tabBefore")}</p>
              <p className={`text-[9px] md:text-[10px] mt-0.5 font-bold uppercase tracking-widest ${activeTab === 'pre' ? 'text-primary-foreground/90' : 'text-muted-foreground'}`}>{yttcUI.timelinePrep}</p>
            </div>
          </div>

          {/* Training Point */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground shadow-[0_10px_30px_rgba(var(--primary),0.3)] ring-4 ring-primary/10">
              <Play className="w-5 h-5 md:w-8 md:h-8 ml-1" />
            </div>
            <div className="mt-4 px-2 md:px-6 py-2 md:py-2.5 flex flex-col items-center">
              <p className="font-heading font-bold text-[10px] md:text-sm text-foreground text-center whitespace-nowrap md:whitespace-normal">{t("tabDuring")}</p>
              <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{yttcUI.timelineDays}</p>
            </div>
          </div>

          {/* Life After Graduation Point */}
          <div
            className="relative z-10 flex flex-col items-center cursor-pointer group transition-all duration-300"
            onClick={() => setActiveTab('post')}
          >
            <div className={`w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center transition-all duration-500 z-20 ${activeTab === 'post'
              ? 'bg-primary text-primary-foreground shadow-[0_0_20px_rgba(var(--primary),0.3)] ring-4 ring-primary/20 scale-110'
              : 'bg-background/80 backdrop-blur-sm border-2 border-primary/40 text-primary group-hover:scale-110 shadow-sm'
              }`}>
              <RefreshCw className="w-5 h-5 md:w-7 md:h-7" />
            </div>

            <div className={`mt-4 px-2 md:px-6 py-2 md:py-2.5 rounded-full transition-all duration-500 border flex flex-col items-center md:min-w-[150px] backdrop-blur-md ${activeTab === 'post'
              ? 'bg-primary/90 text-primary-foreground border-primary/50 shadow-[0_8px_32px_rgba(var(--primary),0.25)] -translate-y-1'
              : 'bg-white/40 dark:bg-white/5 border-white/20 dark:border-white/10 text-foreground shadow-[0_4px_16px_rgba(0,0,0,0.08)] group-hover:bg-white/60 group-hover:shadow-lg group-hover:-translate-y-0.5'
              }`}>
              <p className="font-heading font-bold text-[10px] md:text-sm leading-tight text-center whitespace-nowrap md:whitespace-normal">{t("tabAfter")}</p>
              <p className={`text-[9px] md:text-[10px] mt-0.5 font-bold uppercase tracking-widest ${activeTab === 'post' ? 'text-primary-foreground/90' : 'text-muted-foreground'}`}>{yttcUI.timelineLifelong}</p>
            </div>
          </div>
        </div>

        {/* Hint Text */}
        <p className="text-center mt-8 text-sm text-muted-foreground italic">
          {yttcUI.timelineHintPart1} <span className="font-bold text-amber-900 dark:text-amber-300 cursor-pointer hover:underline underline-offset-4" onClick={() => setActiveTab('pre')}>{t("tabBefore")}</span> {yttcUI.timelineHintPart2} <span className="font-bold text-amber-900 dark:text-amber-300 cursor-pointer hover:underline underline-offset-4" onClick={() => setActiveTab('post')}>{t("tabAfter")}</span> {yttcUI.timelineHintPart3}
        </p>
      </div>

      {/* Pre-YTTC Email Form Dialog */}
      <Dialog open={showPreYTTCDialog} onOpenChange={setShowPreYTTCDialog}>
        <DialogContent className="sm:max-w-md border-0 shadow-2xl">
          {/* Decorative Header Background */}
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-amber-500 via-amber-600 to-orange-500 rounded-t-lg" />

          {/* Close Button */}
          <button
            onClick={() => setShowPreYTTCDialog(false)}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors z-10"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4 text-white" />
          </button>

          <div className="relative pt-8 pb-4">
            {/* Icon */}
            <div className="mx-auto w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center mb-6 -mt-16">
              <GraduationCap className="w-10 h-10 text-amber-600" />
            </div>

            <DialogHeader className="text-center space-y-2">
              <DialogTitle className="font-heading text-2xl font-bold text-foreground">
                {yttcUI.dialogTitle}
              </DialogTitle>
              <DialogDescription className="text-muted-foreground text-sm">
                {yttcUI.dialogDesc}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Email Input */}
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder={yttcUI.dialogPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 py-6 rounded-xl border-2 border-border focus:border-amber-500 transition-colors"
                  required
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={!isValidEmail || isSubmitting}
                className={`w-full py-6 rounded-xl font-semibold text-base transition-all duration-300 ${isValidEmail
                  ? 'bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-600 hover:via-amber-700 hover:to-orange-600 text-white shadow-lg hover:shadow-xl'
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
                  }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-5 h-5" />
                    {yttcUI.dialogBtn}
                  </span>
                )}
              </Button>

              {/* Privacy Note */}
              <p className="text-center text-xs text-muted-foreground">
                {yttcUI.dialogPrivacy}
              </p>
            </form>
          </div>
        </DialogContent>
      </Dialog>

      {/* Thank You Dialog */}
      <Dialog open={showThankYouDialog} onOpenChange={setShowThankYouDialog}>
        <DialogContent className="sm:max-w-md text-center border-0 shadow-2xl">
          <div className="py-8 space-y-6">
            {/* Success Animation */}
            <div className="relative mx-auto w-24 h-24">
              {/* Animated Rings */}
              <div className="absolute inset-0 rounded-full border-4 border-green-200 animate-ping" />
              <div className="absolute inset-2 rounded-full border-2 border-green-300 animate-pulse" />

              {/* Check Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg">
                  <Check className="w-10 h-10 text-white" strokeWidth={3} />
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <DialogTitle className="font-heading text-2xl font-bold text-foreground">
                Thank You! 🙏
              </DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Your "Before You Join" preparation guide is on its way to your inbox.
              </DialogDescription>
            </div>

            {/* Info Box */}
            <div className="bg-secondary/50 rounded-xl p-4 text-sm text-muted-foreground space-y-2">
              <p className="flex items-center justify-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                Check your email within the next few minutes
              </p>
              <p className="text-xs">
                Don't forget to check your spam folder just in case!
              </p>
            </div>

            {/* Close Button */}
            <Button
              onClick={() => setShowThankYouDialog(false)}
              className="bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full px-8 hover:shadow-lg transition-all"
            >
              Continue Exploring
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
