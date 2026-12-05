"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** The path the visitor was on when this last ran; null until the page has loaded. */
let lastPathname: string | null = null;

/** How long a page may still move the target of its #fragment after it has appeared. */
const SETTLING = 5000;

/** How long to watch for a visitor who is scrolling before moving a page that has already moved. */
const GRACE = 150;

/** The visitor has taken over the page. */
// (mousedown: pressing the scrollbar gives no pointer event.)
const TAKEOVER = ["wheel", "touchstart", "touchmove", "pointerdown", "mousedown", "keydown"] as const;

/** Lets go of the anchor that is being followed, if any. */
let release: (() => void) | null = null;

/** The id the #fragment of the address names; empty when there is none. */
function fragment(): string {
  try {
    return decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return "";
  }
}

/**
 * Did the visitor get here by a link or the address bar? After a reload or a step
 * back the browser restores the position they had, which is not the #fragment's.
 */
function arrivedFresh(): boolean {
  try {
    const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    return !entry || entry.type === "navigate" || entry.type === "prerender";
  } catch {
    return true;
  }
}

/** How far below the place it scrolls to (its scroll margin under the top of the screen) the target is. */
function distance(target: HTMLElement): number {
  return target.getBoundingClientRect().top - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0);
}

/**
 * Goes to the element the #fragment names and stays on it while the page settles.
 *
 * Parts of a page arrive after the navigation itself (streamed segments, sections
 * whose code loads lazily), sometimes with the target in them, and the sections
 * the browser skips (content-visibility) take their real height only when they
 * are rendered. Each of these moves everything below it. So the jump is instant,
 * not smooth: a smooth scroll is aimed once, at where the target was when it
 * started, and stops hundreds or thousands of pixels away. And it is repeated
 * whenever the page changes height, for a few seconds or until the visitor takes
 * over the page.
 */
function followAnchor(id: string, delay = 0): void {
  // Where the last jump left the target: 0, or further down at the end of a page.
  let rest: number | null = null;
  let last = 0;
  let again = 0;

  const pin = () => {
    const target = document.getElementById(id);
    if (!target || target.getClientRects().length === 0) return;
    // The time the page gets to settle starts when the target is there.
    if (rest === null) {
      window.clearTimeout(last);
      last = window.setTimeout(stop, SETTLING);
    }
    if (Math.abs(distance(target)) > 2) target.scrollIntoView({ behavior: "instant" });
    rest = distance(target);
  };

  // A scroll that takes the target away while the visitor has not touched the
  // page is the browser's own: its smooth scroll to the fragment, aimed at where
  // the target was when it started, or the end of a page that became shorter.
  // When it has come to rest the target is put back.
  const onScroll = () => {
    window.clearTimeout(again);
    again = window.setTimeout(pin, GRACE);
  };

  // Runs after layout and before the frame is painted: a moved target is never seen.
  const observer = typeof ResizeObserver === "function" ? new ResizeObserver(pin) : null;
  const start = () => {
    // A tab that is opened in the background renders nothing until it is shown.
    if (document.visibilityState === "hidden") {
      document.addEventListener("visibilitychange", start, { once: true });
      return;
    }
    last = window.setTimeout(stop, SETTLING);
    pin();
    observer?.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
  };
  const stop = () => {
    observer?.disconnect();
    window.clearTimeout(first);
    window.clearTimeout(last);
    window.clearTimeout(again);
    document.removeEventListener("visibilitychange", start);
    window.removeEventListener("scroll", onScroll);
    TAKEOVER.forEach((type) => window.removeEventListener(type, stop, true));
    if (release === stop) release = null;
  };
  // A page that is moving (the browser's own smooth scroll to the fragment, or
  // the visitor's) is left alone until it stands still.
  let first = 0;
  let seen = window.scrollY;
  const wait = () => {
    if (window.scrollY === seen) return start();
    seen = window.scrollY;
    first = window.setTimeout(wait, delay);
  };
  if (delay > 0) first = window.setTimeout(wait, delay);
  TAKEOVER.forEach((type) => window.addEventListener(type, stop, { capture: true, passive: true }));
  release = stop;

  if (delay <= 0) start();
}

export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    const previous = lastPathname;
    lastPathname = pathname;
    if (previous === pathname) return;

    release?.();
    const id = fragment();

    if (previous === null) {
      // The page load itself. Without a #fragment the browser has put the page
      // where it belongs and the visitor may have scrolled since: React can start
      // seconds after the first paint. With one, the browser's own scroll is not
      // enough: it gives up on a target that is still on its way, and it scrolls
      // smoothly, towards a place the target leaves as the page settles. A page
      // that has moved already gets a moment in which a visitor who is scrolling
      // it themselves keeps it.
      if (id && arrivedFresh()) followAnchor(id, window.scrollY < 1 ? 0 : GRACE);
      return;
    }

    // The visitor moved to another page: to its top, or to its anchor as soon as
    // that is on the page.
    if (!id || !document.getElementById(id)) window.scrollTo(0, 0);
    if (id) followAnchor(id);
  }, [pathname]);

  return null;
}
