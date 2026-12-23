import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Award, MapPin, Waves } from "lucide-react";
import { useLocale } from "next-intl";
import { useLocaleRecords } from "#locale-records";

interface AlsoAvailableInVarkalaSectionProps {
  locale?: string;
}

export default function AlsoAvailableInVarkalaSection({ locale }: AlsoAvailableInVarkalaSectionProps = {}) {
  let activeLocale = locale;
  try {
    const intlLoc = useLocale();
    if (!activeLocale) activeLocale = intlLoc;
  } catch (e) {}

  const isEn = !activeLocale || activeLocale === "en";
  const { ALSO_AVAILABLE_VARKALA } = useLocaleRecords();
  const data = (isEn ? null : ALSO_AVAILABLE_VARKALA[activeLocale || "en"]) || ALSO_AVAILABLE_VARKALA.en;

  const images = [
    "https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80"
  ];
  const paths = [
    "/100-hour-yoga-teacher-training-in-varkala",
    "/200-hour-yoga-teacher-training-in-varkala",
    "/300-hour-yoga-teacher-training-in-varkala"
  ];

  return (
    <section className="py-20 bg-secondary/30 relative overflow-hidden" id="also-in-varkala" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 800px" }}>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-wider mb-3">
              <Waves className="w-3.5 h-3.5" />
              <span>{data.badge}</span>
            </span>
            <h2 className="font-heading text-[28px] md:text-[36px] font-bold text-foreground mb-4">
              {data.title}
            </h2>
            <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65] max-w-[70ch] mx-auto">
              {data.subtitle}
            </p>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full mt-4" />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.courses.map((course, idx) => {
              const image = images[idx];
              const path = paths[idx];
              const href = isEn ? path : `/${activeLocale}${path}`;

              return (
                <div
                  key={idx}
                  className="bg-card rounded-2xl overflow-hidden border border-border/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image
                        src={image}
                        alt={course.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-sm font-bold">
                        {data.fromText} {course.price}
                      </div>
                      <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-primary/90 text-primary-foreground text-sm font-bold flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>{data.location}</span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-primary" />
                          {course.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Award className="w-3.5 h-3.5 text-primary" />
                          {course.certification}
                        </span>
                      </div>

                      <h3 className="font-heading text-[20px] md:text-[22px] font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {course.title}
                      </h3>

                      <p className="text-base md:text-[17px] text-muted-foreground leading-[1.65]">
                        {course.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <Link
                      href={href}
                      className="w-full py-3 px-4 rounded-xl bg-secondary hover:bg-primary hover:text-primary-foreground text-foreground text-sm font-bold flex items-center justify-center gap-2 transition-all"
                    >
                      <span>{isEn ? course.title.replace("Yoga Teacher Training", "Training") : data.exploreBtn}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
