import React from "react";
import Link from "next/link";
import { Check, ArrowRight, TableProperties } from "lucide-react";
import { COMPARE_COURSES_DATA } from "@/constants/rishikeshCourseData";
import { useLocale } from "next-intl";
import { useLocaleRecords } from "#locale-records";
import { useIdText } from "#id-text";

interface CompareCoursesTableProps {
  locale?: string;
  /** English Rishikesh pages only: card prices match the course pages (100hr €900, 200hr €1,550). */
  rishikeshEnPrices?: boolean;
  /** Path of the page showing the table: its own button renders as plain text (no self-link). */
  currentPath?: string;
}

export default function CompareCoursesTable({ locale, rishikeshEnPrices, currentPath }: CompareCoursesTableProps = {}) {
  const tx = useIdText();
  let activeLocale = locale;
  try {
    const intlLoc = useLocale();
    if (!activeLocale) activeLocale = intlLoc;
  } catch (e) {}

  const isEn = !activeLocale || activeLocale === "en";
  const { COMPARE_COURSES_UI } = useLocaleRecords();
  const ui = (isEn ? null : COMPARE_COURSES_UI[activeLocale || "en"]) || COMPARE_COURSES_UI.en;
  const rows = (!isEn && ui.rowsRishikesh && ui.rowsRishikesh.length > 0)
    ? ui.rowsRishikesh
    : COMPARE_COURSES_DATA.slice(0, -1);

  const getFeatureLabel = (feature: string) => {
    switch (feature) {
      case "Duration": return ui.f_duration;
      case "Experience Level": return ui.f_level;
      case "Prerequisite": return ui.f_prereq;
      case "Certification": return ui.f_cert;
      case "Core Focus": return ui.f_focus;
      case "Batch Size": return ui.f_batch;
      case "Starting Price": return ui.f_price;
      default: return feature;
    }
  };

  const getHref = (path: string) => {
    if (isEn) return path;
    return `/${activeLocale}${path}`;
  };
  const NavLink = ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) =>
    currentPath && href === getHref(currentPath)
      ? <span className={className} aria-current="page">{children}</span>
      : <Link href={href} className={className}>{children}</Link>;


  return (
    <section className="py-20 bg-secondary/30 relative overflow-hidden" id="compare-courses" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 800px" }}>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
              <TableProperties className="w-3.5 h-3.5" />
              <span>{ui.badge}</span>
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {ui.titleRishikesh}
            </h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
              {ui.subtitle}
            </p>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full mt-4" />
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block bg-card rounded-2xl border border-border/80 shadow-xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-muted/60 border-b border-border text-foreground">
                  <th className="py-5 px-6 font-heading font-bold text-base w-1/4">{ui.keyFeatures}</th>
                  <th className="py-5 px-6 font-heading font-bold text-base w-1/4 text-center">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground block mb-1">
                      {ui.immersion}
                    </span>
                    {tx("course", "100-Hour YTT")}
                  </th>
                  <th className="py-5 px-6 font-heading font-bold text-base w-1/4 text-center bg-primary/5 border-x border-primary/20">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-primary block mb-1">
                      {ui.mostPopular}
                    </span>
                    {tx("course", "200-Hour YTT")}
                  </th>
                  <th className="py-5 px-6 font-heading font-bold text-base w-1/4 text-center">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400 block mb-1">
                      {ui.masterLevel}
                    </span>
                    {tx("course", "300-Hour YTT")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 text-sm">
                {rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-muted/30 transition-colors">
                    <td className="py-4 px-6 font-bold text-foreground">{getFeatureLabel(row.feature || COMPARE_COURSES_DATA[idx]?.feature || "")}</td>
                    <td className="py-4 px-6 text-center text-muted-foreground">{tx("course", row.c100 as string)}</td>
                    <td className="py-4 px-6 text-center font-bold text-foreground bg-primary/5 border-x border-primary/20">
                      {tx("course", row.c200 as string)}
                    </td>
                    <td className="py-4 px-6 text-center text-muted-foreground">{tx("course", row.c300 as string)}</td>
                  </tr>
                ))}

                {/* Action Links Row */}
                <tr className="bg-muted/40">
                  <td className="py-5 px-6 font-bold text-foreground">{ui.viewDetails}</td>
                  <td className="py-5 px-6 text-center">
                    <NavLink
                      href={getHref("/100-hour-yoga-teacher-training-in-rishikesh")}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-secondary text-foreground text-xs font-bold hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      <span>{ui.c100Btn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </NavLink>
                  </td>
                  <td className="py-5 px-6 text-center bg-primary/10 border-x border-primary/30">
                    <NavLink
                      href={getHref("/200-hour-yoga-teacher-training-in-rishikesh")}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-xs font-bold shadow-md hover:opacity-90 transition-all hover:scale-105"
                    >
                      <span>{ui.c200Btn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </NavLink>
                  </td>
                  <td className="py-5 px-6 text-center">
                    <NavLink
                      href={getHref("/300-hour-yoga-teacher-training-in-rishikesh")}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-secondary text-foreground text-xs font-bold hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      <span>{ui.c300Btn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </NavLink>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Card View */}
          <div className="grid grid-cols-1 gap-6 md:hidden">
            {/* 100-Hour Card */}
            <div className="bg-card rounded-2xl p-6 border border-border shadow-md">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-1">
                {ui.immersion}
              </span>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-2">{tx("course", "100-Hour YTT")}</h3>
              <p className="text-primary font-bold text-lg mb-4">{ui.from} {isEn && rishikeshEnPrices ? "€900" : "$599"}</p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>{ui.f_duration}: {tx("course", rows[0]?.c100 || "12 Days (11 Nights)")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>{ui.f_level}: {tx("course", rows[1]?.c100 || "Beginner & Personal Immersion")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>{ui.f_cert}: {tx("course", rows[3]?.c100 || "YogaGarhi Foundation")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>{ui.f_batch}: {tx("course", rows[5]?.c100 || "8–10 Students Max")}</span>
                </li>
              </ul>
              <NavLink
                href={getHref("/100-hour-yoga-teacher-training-in-rishikesh")}
                className="w-full py-3 bg-secondary text-foreground text-center text-sm font-bold rounded-xl flex items-center justify-center gap-2"
              >
                <span>{ui.explore100}</span>
                <ArrowRight className="w-4 h-4" />
              </NavLink>
            </div>

            {/* 200-Hour Card (Featured) */}
            <div className="bg-card rounded-2xl p-6 border-2 border-primary shadow-xl relative">
              <span className="absolute -top-3 right-6 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full uppercase tracking-wider">
                {ui.mostPopular}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-primary block mb-1">
                {ui.mostPopular}
              </span>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-2">{tx("course", "200-Hour YTT")}</h3>
              <p className="text-primary font-bold text-lg mb-4">{ui.from} {isEn && rishikeshEnPrices ? "€1,550" : "$999"}</p>
              <ul className="space-y-2 text-sm text-foreground/90 mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>{ui.f_duration}: {tx("course", rows[0]?.c200 || "28 Days (27 Nights)")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>{ui.f_level}: {tx("course", rows[1]?.c200 || "All Levels (Beginner to Intermediate)")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>{ui.f_cert}: {tx("course", rows[3]?.c200 || "Yoga Alliance RYT 200")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>{ui.f_batch}: {tx("course", rows[5]?.c100 || "8–10 Students Max")}</span>
                </li>
              </ul>
              <NavLink
                href={getHref("/200-hour-yoga-teacher-training-in-rishikesh")}
                className="w-full py-3 bg-primary text-primary-foreground text-center text-sm font-bold rounded-xl flex items-center justify-center gap-2 shadow-md"
              >
                <span>{ui.explore200}</span>
                <ArrowRight className="w-4 h-4" />
              </NavLink>
            </div>

            {/* 300-Hour Card */}
            <div className="bg-card rounded-2xl p-6 border border-border shadow-md">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 block mb-1">
                {ui.masterLevel}
              </span>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-2">{tx("course", "300-Hour YTT")}</h3>
              <p className="text-primary font-bold text-lg mb-4">{ui.from} €1,800</p>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>{ui.f_duration}: {tx("course", (isEn && rishikeshEnPrices ? rows[0]?.c300 : rows[0]?.c200) || "28 Days (27 Nights)")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>{ui.f_level}: {tx("course", rows[1]?.c300 || "Intermediate to Advanced")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>{ui.f_cert}{isEn && rishikeshEnPrices ? ": Yoga Alliance RYS 300 (RYT 500 pathway)" : tx("course", ": 300-Hour Certificate")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span>{ui.f_prereq}{tx("course", ": 200-Hour YTT Certificate")}</span>
                </li>
              </ul>
              <NavLink
                href={getHref("/300-hour-yoga-teacher-training-in-rishikesh")}
                className="w-full py-3 bg-secondary text-foreground text-center text-sm font-bold rounded-xl flex items-center justify-center gap-2"
              >
                <span>{ui.explore300}</span>
                <ArrowRight className="w-4 h-4" />
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
