import React from "react";
import { Link } from "@/i18n/routing";
import { BookOpen, ArrowRight } from "lucide-react";
import { HELPFUL_GUIDES } from "@/constants/course200Data";
import { useLocaleRecords } from "#locale-records";
import { useTranslations, useLocale } from "next-intl";

export default function HelpfulGuidesSection() {
  const { LOCALIZED_HELPFUL_GUIDES } = useLocaleRecords();
  const t = useTranslations("course200");
  const locale = useLocale();

  if (!HELPFUL_GUIDES || HELPFUL_GUIDES.length === 0) return null;

  const guides = HELPFUL_GUIDES.map((guide, idx) => {
    const locItem = LOCALIZED_HELPFUL_GUIDES[locale]?.[idx] || LOCALIZED_HELPFUL_GUIDES.en[idx];
    return {
      slug: guide.slug,
      title: locale === "en" ? guide.title : (locItem?.title || guide.title),
      excerpt: locale === "en" ? guide.excerpt : (locItem?.excerpt || guide.excerpt),
    };
  });

  return (
    <section className="py-20 bg-secondary/20 relative overflow-hidden" id="helpful-guides">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-wider mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t("helpfulGuidesBadge")}</span>
            </span>
            <h2 className="font-heading text-[28px] md:text-[36px] font-bold text-foreground mb-3">
              {t("helpfulGuidesTitle")}
            </h2>
            <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65] max-w-[70ch] mx-auto">
              {t("helpfulGuidesDesc")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guides.map((guide, idx) => (
              <Link
                key={idx}
                href={`/blogs/${guide.slug}`}
                className="group bg-card rounded-2xl p-6 border border-border/80 shadow-sm hover:shadow-md hover:border-primary/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-[20px] md:text-[22px] font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                    {guide.title}
                  </h3>
                  <p className="text-base md:text-[17px] text-muted-foreground leading-[1.65] max-w-[70ch]">
                    {guide.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border/50 flex items-center gap-2 text-sm font-semibold text-primary group-hover:translate-x-1 transition-transform">
                  <span>{t("readArticle")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
