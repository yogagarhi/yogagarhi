/**
 * Real heights for the sections the browser skips.
 *
 * Sections below the fold carry `content-visibility: auto`: the browser leaves
 * them out until they come near the screen and lets an estimated height
 * (`contain-intrinsic-size`) stand in for them. An estimate is right for one
 * screen width at best, and every wrong one moves everything below it at the
 * moment its section is rendered. A link that smooth-scrolls past a dozen such
 * sections then stops thousands of pixels away from its target, and in a browser
 * without scroll anchoring the page jumps while the visitor scrolls back up.
 *
 * `measureSection` replaces one estimate with the section's real height.
 * src/components/ExactSectionHeights.tsx runs it over the page once the page has
 * loaded, a few milliseconds at a time.
 */

const SECTIONS = '[style*="content-visibility"]';

/** Does the browser keep what is on screen in place when something above it changes height? */
function hasScrollAnchoring(): boolean {
  return typeof CSS !== "undefined" && typeof CSS.supports === "function" && CSS.supports("overflow-anchor", "auto");
}

let tellsSkipped: boolean | null = null;

/** Can this browser tell whether a section is being skipped? Without that there is nothing to measure. */
export function canMeasureSections(): boolean {
  if (typeof document === "undefined" || typeof Element.prototype.checkVisibility !== "function") return false;
  if (tellsSkipped === null) {
    // Older browsers have checkVisibility() without the option that asks about
    // skipped content: they ignore it, and never read it.
    let asked = false;
    try {
      document.documentElement.checkVisibility({
        get contentVisibilityAuto() {
          asked = true;
          return true;
        },
      });
    } catch {
      asked = false;
    }
    tellsSkipped = asked;
  }
  return tellsSkipped;
}

/**
 * The elements in `root`, itself included, that the browser may skip. A section
 * inside another one comes before it: the outer one can only be measured once
 * the inner one has its real height.
 */
export function sectionsIn(root: Element): HTMLElement[] {
  const sections = Array.from(root.querySelectorAll<HTMLElement>(SECTIONS));
  if (root instanceof HTMLElement && root.matches(SECTIONS)) sections.unshift(root);
  return sections.reverse();
}

/** Every element of the page that the browser may skip. Empty where it cannot be measured. */
export function skippableSections(): HTMLElement[] {
  return canMeasureSections() ? sectionsIn(document.documentElement) : [];
}

/** The skippable sections `node` is in, innermost first. */
export function sectionsAround(node: Node): HTMLElement[] {
  const sections: HTMLElement[] = [];
  let element = node instanceof Element ? node : node.parentElement;
  while (element) {
    const section: HTMLElement | null = element.closest<HTMLElement>(SECTIONS);
    if (!section) break;
    sections.push(section);
    element = section.parentElement;
  }
  return sections;
}

/**
 * The first time the contents of a section get styled, their entry animations
 * start: an accordion that is open in the HTML grows from a height of 0. The
 * height that has to stand in for the section is the one it settles at, so jump to
 * the end. Nobody would have seen these animations: they run as soon as the
 * section is rendered, which is well before it reaches the screen.
 */
function finishAnimations(section: HTMLElement): boolean {
  if (typeof section.getAnimations !== "function") return false;
  let finished = false;
  for (const animation of section.getAnimations({ subtree: true })) {
    try {
      const end = animation.effect?.getComputedTiming().endTime;
      if (animation.playState !== "finished" && typeof end === "number" && Number.isFinite(end)) {
        animation.finish();
        finished = true;
      }
    } catch {
      // Leave an animation that cannot be finished (one that repeats forever).
    }
  }
  return finished;
}

/** Replaces the estimated height of `section` with its real height, if it is being skipped right now. */
export function measureSection(section: HTMLElement): void {
  try {
    const style = section.style;
    if (style.contentVisibility !== "auto" || !section.isConnected) return;

    // A child that has a box tells whether the section's contents are skipped.
    const child = Array.from(section.children).find((element) => element.checkVisibility());
    if (!child) return;
    // Rendered right now (on or near the screen): the browser remembers the real
    // height of such a section by itself, if its estimate says `auto`.
    if (child.checkVisibility({ contentVisibilityAuto: true })) {
      const estimate = style.containIntrinsicHeight;
      if (estimate && estimate.indexOf("auto") !== 0) style.containIntrinsicHeight = `auto ${estimate}`;
      return;
    }

    // A section above the screen: changing its height moves what the visitor is
    // looking at, unless the browser compensates.
    if (!hasScrollAnchoring() && section.getBoundingClientRect().bottom <= 0) return;

    // Lay the section out for real, read its height, and hand it back to the
    // browser in the same breath: nothing is painted in between.
    style.contentVisibility = "visible";
    let height = section.getBoundingClientRect().height;
    if (finishAnimations(section)) height = section.getBoundingClientRect().height;
    const box = getComputedStyle(section);
    const frame =
      parseFloat(box.paddingTop) +
      parseFloat(box.paddingBottom) +
      parseFloat(box.borderTopWidth) +
      parseFloat(box.borderBottomWidth);
    style.contentVisibility = "auto";

    // contain-intrinsic-height is the height of the content box.
    if (height > frame) style.containIntrinsicHeight = `auto ${height - frame}px`;
  } catch {
    // Leave the estimate.
    if (section.style.contentVisibility === "visible") section.style.contentVisibility = "auto";
  }
}

/** The whole page in one go, for the moment that cannot wait: right before a jump to an anchor. */
export function measureAllSections(): void {
  skippableSections().forEach(measureSection);
}
