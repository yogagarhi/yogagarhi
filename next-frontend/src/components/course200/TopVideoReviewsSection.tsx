import React from "react";
import { Video, Calendar, Star } from "lucide-react";
import CourseVideoFacade from "@/components/common/CourseVideoFacade";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { useIdText } from "#id-text";

interface TopVideoReviewsSectionProps {
  onBookCall: () => void;
}

export default function TopVideoReviewsSection({ onBookCall }: TopVideoReviewsSectionProps) {
  const t = useTranslations("course200");
  const tx = useIdText();
  const reviews = [
    {
      id: "OGmWr_aC4WA",
      name: "Fernanda",
      country: "Australia",
      role: "200-Hour YTTC Graduate",
      quote: "Life-changing experience — the authentic Himalayan wisdom gave me real confidence to teach worldwide."
    },
    {
      id: "2pLe6NHa5WU",
      name: "Gana",
      country: "India",
      role: "200-Hour YTTC Graduate",
      quote: "Found my true calling. The small batch size meant the teachers corrected my postures personally every single day."
    }
  ];

  let localizedReviews = reviews;
  try {
    if (typeof (t as any).has === "function" && (t as any).has("topVideoReviews")) {
      const raw = t.raw("topVideoReviews");
      if (Array.isArray(raw) && raw.length > 0) {
        localizedReviews = reviews.map((r, i) => ({
          ...r,
          role: raw[i]?.role || r.role,
          quote: raw[i]?.quote || r.quote
        }));
      }
    }
  } catch {}

  return (
    <section className="py-14 bg-background relative overflow-hidden border-b border-border/50">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-wider mb-2">
              <Video className="w-3.5 h-3.5" />
              <span>{t("videoStoriesBadge")}</span>
            </span>
            <h2 className="font-heading text-[28px] md:text-[36px] font-bold text-foreground">
              {t("videoStoriesHeading")}
            </h2>
            <p className="text-base md:text-[17px] leading-[1.65] text-muted-foreground mt-2 max-w-[70ch] mx-auto">
              {t("videoStoriesSub")}
            </p>
          </div>

          {/* Video Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {localizedReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-card rounded-2xl overflow-hidden border border-border/80 shadow-sm hover:shadow-md hover:border-primary/40 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Click-to-Play Video Facade */}
                <div className="relative aspect-video w-full bg-black">
                  <CourseVideoFacade
                    youtubeVideoId={rev.id}
                    title={tx("reviews", "{name} - YogaGarhi 200 Hour Graduate Review", { name: rev.name })}
                  />
                </div>

                {/* Review Text */}
                <div className="p-5 md:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                      ))}
                    </div>
                    <p className="text-base md:text-[17px] text-muted-foreground italic leading-[1.65] max-w-[70ch]">
                      &ldquo;{tx("reviews", rev.quote)}&rdquo;
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between">
                    <div>
                      <h3 className="font-heading font-bold text-[20px] md:text-[22px] text-foreground">
                        {rev.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {tx("reviews", rev.country)} • {tx("reviews", rev.role)}
                      </p>
                    </div>
                    <span className="text-sm uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-green-500/10 text-green-800 border border-green-600/20">
                      {t("verifiedGraduate")}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Book a Free Video Call Banner */}
          <div className="rounded-2xl bg-secondary/50 border border-primary/20 p-6 text-center max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <h3 className="font-heading text-[20px] md:text-[22px] font-bold text-foreground">
                {t("speakTeacherTitle")}
              </h3>
              <p className="text-base md:text-[17px] leading-[1.65] text-muted-foreground mt-0.5 max-w-[70ch]">
                {t("speakTeacherDesc")}
              </p>
            </div>
            <Button
              size="lg"
              onClick={onBookCall}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm flex-shrink-0 shadow-md"
            >
              <Calendar className="w-4 h-4 mr-2" />
              {t("whyYogaGarhiBox.bookFreeCall")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
