"use client";

import { useState } from "react";
import { Link } from "@/i18n/routing";
import Image, { type StaticImageData } from "next/image";
import { ArrowRight, Play } from "lucide-react";

interface HomeGalleryViewerIslandProps {
  galleryImages: (string | StaticImageData)[];
  badge: string;
  title: string;
  practiceMeetsPurpose: string;
  desc: string;
  exploreGallery: string;
}

export default function HomeGalleryViewerIsland({
  galleryImages,
  badge,
  title,
  practiceMeetsPurpose,
  desc,
  exploreGallery,
}: HomeGalleryViewerIslandProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
      <div className="relative group">
        <div className="aspect-[4/3] lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative">
          <Image
            src={galleryImages[activeIndex]}
            alt={title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <span className="inline-block px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-medium rounded-full mb-3">
              {String(activeIndex + 1).padStart(2, '0')} / {String(galleryImages.length).padStart(2, '0')}
            </span>
            <h3 className="font-heading text-2xl md:text-3xl text-white font-semibold">
              {badge}
            </h3>
            <p className="text-white/70 mt-2 text-sm md:text-base">
              {practiceMeetsPurpose}
            </p>
          </div>
        </div>
        <div className="absolute -inset-3 border border-primary/20 rounded-2xl -z-10" />
        <div className="absolute -inset-6 border border-primary/10 rounded-3xl -z-20 hidden md:block" />
      </div>

      <div className="flex flex-col">
        <div className="grid grid-cols-4 lg:grid-cols-4 gap-2 md:gap-3">
          {galleryImages.map((src, index) => (
            <button
              key={index}
              type="button"
              aria-label={`${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={`
                ${index >= 4 ? 'hidden md:block ' : ''}relative aspect-square rounded-lg md:rounded-xl overflow-hidden transition-all duration-300
                ${activeIndex === index
                  ? 'ring-2 ring-primary ring-offset-2 ring-offset-secondary/20 scale-95'
                  : 'hover:scale-105 opacity-70 hover:opacity-100'
                }
              `}
            >
              <Image
                src={src}
                alt={title}
                fill
                sizes="(max-width: 768px) 25vw, 15vw"
                className="object-cover"
              />
              {activeIndex === index && (
                <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                  <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-primary flex items-center justify-center">
                    <Play className="w-3 h-3 md:w-4 md:h-4 text-primary-foreground fill-current" />
                  </div>
                </div>
              )}
              <div className="absolute top-1 left-1 md:top-2 md:left-2 w-5 h-5 md:w-6 md:h-6 rounded-full bg-background/90 flex items-center justify-center">
                <span className="text-[10px] md:text-xs font-medium text-foreground">
                  {index + 1}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-6 md:mt-8 p-6 bg-background rounded-xl border border-primary/10">
          <p className="font-heading text-xl md:text-2xl text-foreground mb-2">
            {practiceMeetsPurpose}
          </p>
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-5">
            {desc}
          </p>
          <Link
            href="/gallery"
            prefetch={false}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-full font-medium text-sm group hover:bg-primary/90 transition-all"
          >
            {exploreGallery}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
