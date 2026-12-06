"use client";
import { useState } from "react";
import Image from "next/image";
import { Play, Quote } from "lucide-react";
import { useLocale } from "next-intl";
import { useIdText } from "#id-text";
import { getStudentStoriesUI } from "@/constants/homeUiTranslations";

export interface VideoTestimonial {
  id: string;
  name: string;
  country: string;
  quote: string;
}

interface StudentStoriesInteractiveIslandProps {
  videos: VideoTestimonial[];
  extraContent?: React.ReactNode;
  initialVisibleCount?: number;
}

const VideoPlayer = ({
  video,
  isPlaying,
  onPlay,
  videoKey,
  locale
}: {
  video: VideoTestimonial;
  isPlaying: boolean;
  onPlay: () => void;
  videoKey: string;
  locale?: string;
}) => {
  const tx = useIdText();
  return (
  <div className="relative rounded-2xl overflow-hidden shadow-elevated bg-muted">
    <div className="aspect-video">
      {isPlaying ? (
        <iframe
          key={videoKey}
          src={`https://www.youtube.com/embed/${video.id}?rel=0&autoplay=1&enablejsapi=1`}
          title={tx("reviews", "{name} testimonial", { name: video.name })}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
      ) : (
        <div className="relative w-full h-full">
          {/* Plain <img>: next/image cannot build a srcset for an unoptimized remote
              image, and a phone should not download the 1280px poster. sddefault is
              4:3 with black bars; object-cover crops them to the same 16:9 frame. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
            srcSet={`https://img.youtube.com/vi/${video.id}/sddefault.jpg 640w, https://img.youtube.com/vi/${video.id}/maxresdefault.jpg 1280w`}
            sizes="(max-width: 1024px) 88vw, 60vw"
            alt={video.name}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/20" />

          {/* Play Button */}
          <button
            type="button"
            onClick={onPlay}
            aria-label={locale === "it" ? `Riproduci la testimonianza di ${video.name}` : tx("reviews", "Play testimonial video by {name}", { name: video.name })}
            className="absolute inset-0 flex items-center justify-center group/play"
          >
            <div className="w-20 h-20 rounded-full bg-primary-foreground/95 flex items-center justify-center shadow-xl transform group-hover/play:scale-110 transition-transform duration-300">
              <Play className="w-8 h-8 text-primary ml-1" />
            </div>
          </button>

          {/* Video Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-foreground/80 to-transparent">
            <p className="font-heading text-xl font-bold text-primary-foreground">
              {video.name}
            </p>
            <p className="text-primary-foreground/70 text-sm">
              {video.country} • {locale === "it" ? "Clicca per riprodurre" : tx("reviews", "Click to play")}
            </p>
          </div>
        </div>
      )}
    </div>
  </div>
  );
};

export default function StudentStoriesInteractiveIsland({
  videos,
  extraContent,
  initialVisibleCount = 2,
}: StudentStoriesInteractiveIslandProps) {
  const currentLocale = useLocale();
  const storiesUI = getStudentStoriesUI(currentLocale);
  const tx = useIdText();
  const [activeVideo, setActiveVideo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const handleVideoChange = (index: number) => {
    setActiveVideo(index);
    setIsPlaying(false);
  };

  const currentVideo = videos[activeVideo];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* 1. Featured Video Player - order-1 on mobile, row-1 col 6-12 on desktop */}
      <div className="order-1 lg:order-none lg:col-span-7 lg:col-start-6 lg:row-start-1">
        <div className="relative">
          {/* Decorative Elements */}
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          {/* Quote Decoration */}
          <div className="absolute -top-4 -left-4 z-10">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
              <Quote className="w-5 h-5 text-primary-foreground" />
            </div>
          </div>

          <VideoPlayer
            video={currentVideo}
            isPlaying={isPlaying}
            onPlay={() => setIsPlaying(true)}
            videoKey={`video-${activeVideo}-${isPlaying}`}
            locale={currentLocale}
          />
        </div>
      </div>

      {/* 2. Thumbnails Column - order-2 on mobile, row-1 span-2 col 1-5 on desktop */}
      <div className="order-2 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-24">
        {/* Vertical Thumbnail Stack */}
        <div className="space-y-3">
          {videos.map((video, index) => {
            const isHidden = !showAll && index >= initialVisibleCount;
            return (
              <button
                key={index}
                type="button"
                aria-label={currentLocale === "it" ? `Seleziona testimonianza di ${video.name}` : tx("reviews", "Select testimonial video by {name}", { name: video.name })}
                onClick={() => handleVideoChange(index)}
                className={`w-full ${isHidden ? 'hidden' : 'flex'} items-center gap-4 p-3 rounded-xl transition-all duration-300 text-left group ${activeVideo === index
                  ? 'bg-primary/10 border-l-4 border-primary'
                  : 'hover:bg-secondary/50 border-l-4 border-transparent'
                  }`}
              >
                {/* Thumbnail */}
                <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                    alt={video.name}
                    fill
                    sizes="64px"
                    unoptimized
                    className="object-cover"
                  />
                  {activeVideo !== index && (
                    <div className="absolute inset-0 bg-foreground/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-4 h-4 text-primary-foreground" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className={`font-medium transition-colors ${activeVideo === index ? 'text-primary' : 'text-foreground'
                    }`}>
                    {video.name}
                  </p>
                  <p className="text-sm text-muted-foreground">{video.country}</p>
                  <p className="text-xs text-muted-foreground/70 italic mt-1 break-words">
                    "{video.quote}"
                  </p>
                </div>

                {/* Active Indicator */}
                {activeVideo === index && (
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Play className="w-3 h-3 text-primary-foreground ml-0.5" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Watch All Stories Button (Toggles remaining thumbnails when total > initialVisibleCount) */}
        {videos.length > initialVisibleCount && (
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            aria-expanded={showAll}
            className="mt-4 w-full py-2.5 px-4 text-xs font-semibold text-primary hover:text-primary/80 bg-primary/5 hover:bg-primary/10 rounded-xl border border-primary/20 transition-colors flex items-center justify-center gap-2"
          >
            <span>{showAll ? storiesUI.showLess : storiesUI.watchAllStories.replace("{count}", String(videos.length))}</span>
            <span className={`transform transition-transform duration-200 ${showAll ? "rotate-180" : ""}`}>↓</span>
          </button>
        )}

        {/* CTA */}
        <div className="mt-8">
          <a
            href={currentLocale === "en" ? "/testimonials" : `/${currentLocale}/testimonials`}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-md transition-colors group"
          >
            {storiesUI.viewAllStories}
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </div>

      {/* 3. Extra Content (Stats, Badges, CTA) - order-3 on mobile, row-2 col 6-12 on desktop */}
      {extraContent && (
        <div className="order-3 lg:order-none lg:col-span-7 lg:col-start-6 lg:row-start-2">
          {extraContent}
        </div>
      )}
    </div>
  );
}
