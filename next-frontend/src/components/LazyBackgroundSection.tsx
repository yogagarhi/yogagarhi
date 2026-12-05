"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

interface LazyBackgroundSectionProps {
  /** URL of the CSS background image. */
  image: string;
  /**
   * Colour shown behind the section until the image has arrived (the image then
   * covers it completely), so light text stays readable in the meantime.
   */
  placeholderColor?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/**
 * A <section> whose CSS background image is only requested once the section is
 * close to the viewport.
 *
 * CSS backgrounds have no `loading="lazy"`: a plain `style={{ backgroundImage }}`
 * is downloaded as soon as the page is laid out, even when the section sits
 * thousands of pixels below the fold, and then competes with the hero image for
 * bandwidth. The markup and the final look are unchanged; only the moment the
 * image is requested moves.
 */
export default function LazyBackgroundSection({
  image,
  placeholderColor = "#57534e",
  className,
  style,
  children,
}: LazyBackgroundSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || near) return;
    if (typeof IntersectionObserver === "undefined") {
      // No way to tell when the section comes near: just load the image.
      const frame = requestAnimationFrame(() => setNear(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      // Start early enough that the image is there before the section scrolls in.
      { rootMargin: "1500px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [near]);

  return (
    <section
      ref={ref}
      className={className}
      style={{
        backgroundColor: placeholderColor,
        ...style,
        ...(near ? { backgroundImage: `url(${image})` } : null),
      }}
    >
      {children}
    </section>
  );
}
