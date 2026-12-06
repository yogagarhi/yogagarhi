"use client";

import { useState, useEffect, useRef } from "react";
import { MapPin } from "lucide-react";
import { useIdText } from "#id-text";

interface MapFacadeProps {
  src: string;
  title: string;
  heightClass?: string;
  addressLabel?: string;
}

export default function MapFacade({
  src,
  title,
  heightClass = "h-72 md:h-80",
  addressLabel,
}: MapFacadeProps) {
  const tx = useIdText();
  const [shouldLoad, setShouldLoad] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`relative w-full ${heightClass} bg-secondary/40`}>
      {shouldLoad ? (
        <iframe
          title={title}
          src={src}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setShouldLoad(true)}
          aria-label={tx("layout", "Load {title}", { title })}
          className="w-full h-full flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          <MapPin className="w-7 h-7 text-primary" />
          <span className="text-sm font-medium">{addressLabel || title}</span>
          <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold">
            {tx("layout", "Load Interactive Map")}
          </span>
        </button>
      )}
    </div>
  );
}
