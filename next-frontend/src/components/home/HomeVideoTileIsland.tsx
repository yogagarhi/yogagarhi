"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import Image from "next/image";

interface HomeVideoTileIslandProps {
  id: string;
  title: string;
  shortsLabel: string;
  hiddenOnMobile?: boolean;
}

export default function HomeVideoTileIsland({
  id,
  title,
  shortsLabel,
  hiddenOnMobile = false,
}: HomeVideoTileIslandProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div
      className={`group relative rounded-2xl overflow-hidden shadow-xl aspect-[9/16] bg-black border border-white/10 ${
        hiddenOnMobile ? "hidden sm:block" : "block"
      }`}
    >
      {isPlaying ? (
        <iframe
          className="absolute inset-0 w-full h-full object-cover"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&controls=1&loop=1&playlist=${id}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={title}
          className="w-full h-full text-left relative block focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
            loading="lazy"
          />

          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-black/60 border border-white/30 text-white flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary">
              <Play className="w-6 h-6 fill-white translate-x-0.5" />
            </div>
          </div>

          {/* Overlay text at bottom */}
          <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/85 via-black/50 to-transparent pointer-events-none">
            <div className="flex items-center gap-2 text-white/90 mb-1">
              <Play className="w-3 h-3 fill-current" />
              <span className="text-xs font-medium uppercase tracking-wider">{shortsLabel}</span>
            </div>
            <h3 className="text-white font-heading font-medium text-lg leading-tight mb-1">
              {title}
            </h3>
          </div>
        </button>
      )}
    </div>
  );
}
