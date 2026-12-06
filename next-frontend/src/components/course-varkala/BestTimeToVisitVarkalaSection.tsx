"use client";
import React from "react";
import { Calendar, Sun, CloudRain, Sparkles, Thermometer } from "lucide-react";
import { VARKALA_SEASONS } from "@/constants/varkalaCourseData";
import { useLocale } from "next-intl";
import { useLocaleRecords } from "#locale-records";
import { useIdText } from "#id-text";

interface BestTimeToVisitVarkalaSectionProps {
  locale?: string;
}

export default function BestTimeToVisitVarkalaSection({ locale }: BestTimeToVisitVarkalaSectionProps = {}) {
  const tx = useIdText();
  let activeLocale = locale;
  try {
    const intlLoc = useLocale();
    if (!activeLocale) activeLocale = intlLoc;
  } catch (e) {}

  const isEn = !activeLocale || activeLocale === "en";
  const { BEST_TIME_TO_VISIT_UI } = useLocaleRecords();
  const ui = (isEn ? null : BEST_TIME_TO_VISIT_UI[activeLocale || "en"]) || BEST_TIME_TO_VISIT_UI.en;
  const seasons = (!isEn && ui.seasonsVarkala && ui.seasonsVarkala.length > 0)
    ? ui.seasonsVarkala.map((s, idx) => ({ ...VARKALA_SEASONS[idx], ...s }))
    : VARKALA_SEASONS;

  return (
    <section className="py-20 bg-background relative overflow-hidden" id="best-time-to-visit" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 600px" }}>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
              <Calendar className="w-3.5 h-3.5" />
              <span>{ui.badgeVarkala}</span>
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {ui.titleVarkala}
            </h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
              {ui.subtitleVarkala}
            </p>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full mt-4" />
          </div>

          {/* 3 Season Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {seasons.map((season, idx) => (
              <div
                key={idx}
                className="bg-card rounded-2xl p-6 border border-border/80 shadow-md hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${season.badgeColor}`}>
                      {tx("course", season.badge)}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1">
                      <Thermometer className="w-3.5 h-3.5 text-primary" />
                      {season.temp}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-foreground mb-1">
                    {tx("course", season.period)}
                  </h3>
                  <p className="text-xs font-bold text-primary mb-3">
                    {tx("course", season.climate)}
                  </p>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {tx("course", season.description)}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border/60 text-xs font-semibold text-foreground/80 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>{ui.monthlyStart}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
