"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  canMeasureSections,
  measureAllSections,
  measureSection,
  sectionsAround,
  sectionsIn,
  skippableSections,
} from "@/lib/skipped-sections";

/** Milliseconds of measuring per turn; the rest of the turn belongs to the visitor. */
const SLICE = 4;

/** How long after a page appears parts of it are still expected to arrive. */
const SETTLING = 15000;

/** The visitor has started to use the page. */
const ENGAGED = ["pointerdown", "touchstart", "keydown", "wheel", "scroll", "mousemove"] as const;

/**
 * Gives the sections the browser skips (content-visibility: auto) their real
 * heights, so that anchor links and scroll buttons land where they point.
 * Why this is needed: src/lib/skipped-sections.ts.
 *
 * Runs when the page has loaded, its fonts are in (both change heights) and the
 * visitor has started to use it, on every page they move to, when the width of
 * the window changes, and for sections that arrive or change while the page
 * settles. Not before the visitor does something: laying out everything the
 * browser skipped is the very work the skipping saves while the page loads.
 */
export default function ExactSectionHeights() {
  const pathname = usePathname();

  useEffect(() => {
    if (!canMeasureSections()) return;

    let stopped = false;
    let ready = false;
    let scheduled = false;
    let queue: HTMLElement[] = [];
    let resizeTimer = 0;
    let changeTimer = 0;
    let width = window.innerWidth;
    const changed = new Set<HTMLElement>();

    const step = () => {
      scheduled = false;
      if (stopped) return;
      const end = performance.now() + SLICE;
      do {
        const section = queue.shift();
        if (section) measureSection(section);
      } while (queue.length > 0 && performance.now() < end);
      schedule();
    };

    const schedule = () => {
      if (!ready || scheduled || stopped || queue.length === 0) return;
      scheduled = true;
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(step, { timeout: 2000 });
      else window.setTimeout(step, 50);
    };

    const start = () => {
      if (stopped) return;
      ready = true;
      queue = skippableSections();
      schedule();
    };

    // Parts of a page arrive late (streamed segments, sections whose code loads
    // lazily). A section that arrives has only its estimate, and one whose contents
    // changed has a height that is no longer true.
    const observer =
      typeof MutationObserver === "function"
        ? new MutationObserver((records) => {
            for (const record of records) {
              record.addedNodes.forEach((node) => {
                if (node instanceof Element) sectionsIn(node).forEach((added) => changed.add(added));
              });
              // The section that changed, then the ones it is in.
              sectionsAround(record.target).forEach((section) => changed.add(section));
            }
            if (changed.size === 0 || changeTimer) return;
            changeTimer = window.setTimeout(() => {
              changeTimer = 0;
              // Before the page has loaded everything is still to be measured anyway.
              if (ready) {
                changed.forEach((section) => {
                  if (queue.indexOf(section) < 0) queue.push(section);
                });
                schedule();
              }
              changed.clear();
            }, 500);
          })
        : null;

    // A link to a place on this page: the browser is about to work out where to
    // scroll to. Capture phase, so this runs before the scroll starts.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || !link.hash || link.origin !== window.location.origin || link.pathname !== window.location.pathname) return;
      // A click that opens the link somewhere else scrolls nothing here.
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      queue = [];
      measureAllSections();
    };

    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (ready) start();
      }, 400);
    };

    const loaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => window.addEventListener("load", () => resolve(), { once: true }));
    const fonts = document.fonts?.ready ?? Promise.resolve();
    let engage: (() => void) | null = null;
    const engaged = new Promise<void>((resolve) => {
      engage = () => {
        ENGAGED.forEach((type) => window.removeEventListener(type, engage!, true));
        resolve();
      };
      ENGAGED.forEach((type) => window.addEventListener(type, engage!, { capture: true, passive: true }));
    });
    Promise.all([loaded, fonts, engaged]).then(start, start);

    observer?.observe(document.body, { childList: true, subtree: true });
    const settled = window.setTimeout(() => observer?.disconnect(), SETTLING);
    document.addEventListener("click", onClick, true);
    window.addEventListener("resize", onResize);
    return () => {
      stopped = true;
      observer?.disconnect();
      window.clearTimeout(resizeTimer);
      window.clearTimeout(changeTimer);
      window.clearTimeout(settled);
      if (engage) ENGAGED.forEach((type) => window.removeEventListener(type, engage!, true));
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("resize", onResize);
    };
  }, [pathname]);

  return null;
}
