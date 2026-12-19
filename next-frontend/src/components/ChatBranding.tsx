"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Brands the third-party chat widget (loaded once by the locale root layout on first scroll/tap).
// The widget mounts <div data-chat-widget> on <body> with an OPEN shadow root: launcher is
// button.bubble (aria-label "Open chat" / "Close chat"), window is div.panel, header div.head.
// Its position comes from the CSS vars --b (all screens) and --mb (<=640px) on the host.
// We inject ONE <style> into that shadow root, keep the launcher off the page's buttons,
// and add a small greeting card outside it. Nothing here may throw: if the widget never
// loads we simply do nothing.

const STYLE_ID = "yg-chat-brand";
const GREET_ID = "yg-chat-greeting";
const GREETED_KEY = "yg-chat-greeted";
const BOT_ID = "b_VlkGju8QPD6XMlos";
const CLOSED = '.bubble[aria-label="Open chat"]';

const BRAND_CSS = `
.bubble{width:64px !important;height:64px !important;background:radial-gradient(circle at 35% 30%,#2d7a6e,#1f4f48 70%) !important;box-shadow:0 8px 24px rgba(31,79,72,.35), inset 0 0 0 3px #d9a441 !important;transition:transform .2s, bottom .25s ease !important;}
${CLOSED} > *{opacity:0 !important;}
${CLOSED}{background:url('/chat/avatar-256.webp') center/cover no-repeat, #1f4f48 !important;}
${CLOSED}::after{content:"";position:absolute;right:1px;bottom:1px;width:14px;height:14px;border-radius:50%;background:#22c55e;border:2px solid #fff;pointer-events:none;}
${CLOSED}::before{content:"";position:absolute;inset:0;border-radius:50%;border:3px solid #d9a441;opacity:0;pointer-events:none;animation:yg-pulse 4s ease-out 1.5s 3;}
:host([data-yg-pulsed]) ${CLOSED}::before{animation:none;}
@keyframes yg-pulse{0%{transform:scale(1);opacity:.85}40%{transform:scale(1.45);opacity:0}100%{transform:scale(1.45);opacity:0}}
@media (max-width:640px){.bubble{width:58px !important;height:58px !important;}}
@media (prefers-reduced-motion: reduce){${CLOSED}::before{animation:none !important;display:none;}.bubble{transition:none !important;}}
.head{background:#1f4f48 !important;}
.head::before{content:"";flex:none;width:38px;height:38px;border-radius:50%;background:url('/chat/avatar-128.webp') center/cover no-repeat;box-shadow:0 0 0 2px #d9a441;}
.send{background:#2d7a6e !important;}
`;

// Launcher placement (px from the bottom): the lowest spot at or above the base where no page
// button/link sits under it, searched up to 45% of the screen. Pages with their own fixed
// bottom bar start higher on phones.
const STICKY_BAR_PAGES = ["/yoga-anatomy-masterclass", "/teacher-training-foundation", "/yogic-energy"];
const BASE_MOBILE = 20;
const BASE_MOBILE_STICKY = 96;
const BASE_DESKTOP = 90;
const MOBILE_MAX = 640; // the widget's own phone breakpoint
const RIGHT = 20; // the widget's .right{right:20px}
const STEP = 6;

const CLICKABLE = "a, button, input, select, textarea, [role='button']";

function getHost(): HTMLElement | null {
  try {
    return document.querySelector<HTMLElement>("[data-chat-widget]");
  } catch {
    return null;
  }
}

function getBubble(host: HTMLElement | null): HTMLElement | null {
  try {
    return host?.shadowRoot?.querySelector<HTMLElement>(".bubble") ?? null;
  } catch {
    return null;
  }
}

function brand(host: HTMLElement): boolean {
  const root = host.shadowRoot;
  if (!root) return false;
  if (!root.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = BRAND_CSS;
    root.appendChild(style);
  }
  return true;
}

function stripLocale(path: string): string {
  return path.replace(/^\/(en|id|de|ko|ja|zh|nl|ru|it|es|fr)(?=\/|$)/, "") || "/";
}

function hasOwnContent(el: Element): boolean {
  if (/^(svg|path|img|picture|video|canvas|input|select|textarea)$/i.test(el.tagName)) return true;
  for (const n of Array.from(el.childNodes)) {
    if (n.nodeType === 3 && n.textContent && n.textContent.trim()) return true;
  }
  return false;
}

// Is a page button/link (not the widget or our card) under this point? For big card-style links
// only their text/icons count, not the empty padding around them.
function ctaAt(x: number, y: number): boolean {
  for (const el of document.elementsFromPoint(x, y)) {
    if (el.closest(`#${GREET_ID}, [data-chat-widget]`)) continue;
    const c = el.closest(CLICKABLE);
    if (!c) return false;
    const r = c.getBoundingClientRect();
    const card = c.tagName === "A" && r.height > 120 && r.width > window.innerWidth * 0.6;
    return card ? hasOwnContent(el) : true;
  }
  return false;
}

function coversCta(left: number, top: number, right: number, bottom: number, step = 12): boolean {
  for (let x = left + 4; x <= right - 4; x += step) {
    for (let y = top + 4; y <= bottom - 4; y += step) {
      if (ctaAt(x, y)) return true;
    }
  }
  return false;
}

// Move the closed launcher to the lowest spot (from its base up) that doesn't cover a page button.
function place(host: HTMLElement) {
  const bubble = getBubble(host);
  if (!bubble || bubble.getAttribute("aria-label") !== "Open chat") return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const mobile = w <= MOBILE_MAX;
  const path = stripLocale(window.location.pathname);
  const sticky = STICKY_BAR_PAGES.some((s) => path === s || path.startsWith(s + "/"));
  const base = mobile ? (sticky ? BASE_MOBILE_STICKY : BASE_MOBILE) : BASE_DESKTOP;
  const size = mobile ? 58 : 64;
  const left = w - RIGHT - size;
  const xs = [left + 6, left + size / 2, left + size - 6];
  const maxBottom = Math.round(h * 0.45);

  // One pass up the launcher's column: which rows have a button/link in them?
  const blocked: boolean[] = [];
  const rows = Math.ceil((maxBottom + size - base) / STEP) + 1;
  for (let i = 0; i < rows; i++) {
    const y = h - base - i * STEP;
    blocked[i] = xs.some((x) => ctaAt(x, y));
  }
  // Lowest window of `size` px (plus a 4px margin) with no blocked row.
  const need = Math.ceil((size + 4) / STEP);
  let pick = base;
  for (let start = 0; start * STEP + base <= maxBottom; start++) {
    let free = true;
    for (let k = 0; k <= need && free; k++) if (blocked[start + k]) free = false;
    if (free) {
      pick = base + start * STEP;
      break;
    }
  }
  const prop = mobile ? "--mb" : "--b";
  if (host.style.getPropertyValue(prop) !== `${pick}px`) host.style.setProperty(prop, `${pick}px`);
}

function chatUsedBefore(): boolean {
  try {
    if (sessionStorage.getItem(GREETED_KEY)) return true;
    const saved = JSON.parse(localStorage.getItem("chatwidget:" + BOT_ID) || "null");
    return !!(saved && (saved.open || (Array.isArray(saved.messages) && saved.messages.length)));
  } catch {
    return false;
  }
}

function markGreeted() {
  try {
    sessionStorage.setItem(GREETED_KEY, "1");
  } catch {
    /* private mode */
  }
}

type Greeting = { reposition: () => void; remove: () => void };

function showGreeting(host: HTMLElement): Greeting | null {
  const bubble = getBubble(host);
  if (!bubble || bubble.getAttribute("aria-label") !== "Open chat" || chatUsedBefore()) return null;
  if (!bubble.getBoundingClientRect().width) return null;

  const mobile = window.innerWidth < 480;
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const card = document.createElement("div");
  card.id = GREET_ID;
  card.setAttribute("role", "dialog");
  card.setAttribute("aria-label", "Chat greeting");
  card.style.cssText = [
    "position:fixed",
    "z-index:2147483646",
    "display:flex",
    "align-items:flex-start",
    "gap:6px",
    mobile ? "white-space:nowrap" : "max-width:250px",
    "background:#fff",
    "color:#1f4f48",
    "border-radius:14px 14px 4px 14px",
    "box-shadow:0 6px 20px rgba(0,0,0,.14)",
    mobile ? "padding:8px 6px 8px 12px" : "padding:10px 8px 10px 14px",
    "font:500 14px/1.35 var(--font-body, system-ui, sans-serif)",
    "opacity:0",
    reduce ? "" : "transition:opacity .3s ease",
  ].join(";");

  const msg = document.createElement("button");
  msg.type = "button";
  msg.textContent = mobile ? "Namaste 🙏 Need help?" : "Namaste 🙏 Questions about training or retreats? Ask me!";
  msg.style.cssText = "all:unset;cursor:pointer;flex:1;color:#1f4f48";

  const close = document.createElement("button");
  close.type = "button";
  close.setAttribute("aria-label", "Dismiss");
  close.textContent = "×";
  close.style.cssText =
    "all:unset;cursor:pointer;flex:none;width:22px;height:22px;line-height:20px;text-align:center;border-radius:50%;color:#64748b;font-size:18px";

  card.append(msg, close);

  const startWidth = window.innerWidth;
  // Sit to the left of the launcher, bottom-aligned; hide while it would cover a page button.
  const reposition = () => {
    const b = bubble.getBoundingClientRect();
    card.style.right = `${Math.round(window.innerWidth - b.left + 10)}px`;
    card.style.bottom = `${Math.round(window.innerHeight - b.bottom + 4)}px`;
    const r = card.getBoundingClientRect();
    card.style.visibility = coversCta(r.left, r.top, r.right, r.bottom) ? "hidden" : "visible";
  };
  // Phones fire resize when the address bar hides on scroll: only a width change (rotation) counts.
  const onResize = () => {
    if (window.innerWidth !== startWidth) remove();
  };
  const remove = () => {
    markGreeted();
    window.removeEventListener("resize", onResize);
    bubble.removeEventListener("click", remove);
    card.remove();
  };

  msg.addEventListener("click", () => {
    remove();
    try {
      if (bubble.getAttribute("aria-label") === "Open chat") bubble.click();
    } catch {
      /* ignore */
    }
  });
  close.addEventListener("click", (e) => {
    e.stopPropagation();
    remove();
  });
  bubble.addEventListener("click", remove);
  window.addEventListener("resize", onResize);

  document.body.appendChild(card);
  markGreeted();
  reposition();
  requestAnimationFrame(() => {
    card.style.opacity = "1";
  });
  return { reposition, remove };
}

export default function ChatBranding() {
  const pathname = usePathname();

  // Re-place the launcher after client-side navigations.
  useEffect(() => {
    const host = getHost();
    if (!host) return;
    const t = setTimeout(() => {
      try {
        place(host);
      } catch {
        /* ignore */
      }
    }, 300);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    if (typeof MutationObserver === "undefined" || !document.body) return;

    let observer: MutationObserver | null = null;
    let giveUp: ReturnType<typeof setTimeout> | null = null;
    let greetTimer: ReturnType<typeof setTimeout> | null = null;
    let pulseTimer: ReturnType<typeof setTimeout> | null = null;
    let throttle: ReturnType<typeof setTimeout> | null = null;
    let greeting: Greeting | null = null;
    let host: HTMLElement | null = null;
    let loaded = document.readyState === "complete";
    let loadedAt = loaded ? performance.now() : 0;

    const stopWatching = () => {
      observer?.disconnect();
      observer = null;
      if (giveUp) clearTimeout(giveUp);
      giveUp = null;
    };

    // Scroll/resize: keep the launcher (and greeting) off page buttons, at most every 150ms.
    const update = () => {
      throttle = null;
      try {
        if (!host) return;
        place(host);
        if (greeting && document.getElementById(GREET_ID)) {
          // wait for the launcher's bottom transition to finish before measuring
          setTimeout(() => greeting?.reposition(), 280);
        }
      } catch {
        /* ignore */
      }
    };
    const onScroll = () => {
      if (!throttle) throttle = setTimeout(update, 150);
    };

    const scheduleGreeting = () => {
      if (!host || !loaded || greetTimer) return;
      const wait = Math.max(0, 4000 - (performance.now() - loadedAt));
      greetTimer = setTimeout(() => {
        try {
          if (host) greeting = showGreeting(host);
        } catch {
          /* ignore */
        }
      }, wait);
    };

    const onFound = (h: HTMLElement) => {
      try {
        if (!brand(h)) return false;
        host = h;
        place(h);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        // Re-place right after the chat is closed again.
        getBubble(h)?.addEventListener("click", () => setTimeout(update, 50));
        // Pulse runs at most 3 times per page view; stop it for good after that or once used.
        const stopPulse = () => h.setAttribute("data-yg-pulsed", "");
        pulseTimer = setTimeout(stopPulse, 1500 + 3 * 4000 + 200);
        getBubble(h)?.addEventListener("click", stopPulse, { once: true });
      } catch {
        return true;
      }
      scheduleGreeting();
      return true;
    };

    const tryFind = () => {
      const h = getHost();
      return !!h && onFound(h);
    };

    const onLoad = () => {
      loaded = true;
      loadedAt = performance.now();
      scheduleGreeting();
    };

    // The widget is only fetched on the visitor's first scroll/tap (see the loader in
    // app/[locale]/layout.tsx), so the 15s give-up timer starts when that fetch starts.
    const startGiveUp = () => {
      if (observer && !giveUp) giveUp = setTimeout(stopWatching, 15000);
    };

    if (!tryFind()) {
      try {
        observer = new MutationObserver(() => {
          if (tryFind()) stopWatching();
        });
        observer.observe(document.body, { childList: true });
        if ((window as unknown as { __ygChatLoading?: boolean }).__ygChatLoading) startGiveUp();
        else window.addEventListener("yg:chat-loading", startGiveUp, { once: true });
      } catch {
        stopWatching();
      }
    }
    if (!loaded) window.addEventListener("load", onLoad, { once: true });

    return () => {
      stopWatching();
      window.removeEventListener("load", onLoad);
      window.removeEventListener("yg:chat-loading", startGiveUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (greetTimer) clearTimeout(greetTimer);
      if (pulseTimer) clearTimeout(pulseTimer);
      if (throttle) clearTimeout(throttle);
      greeting?.remove();
    };
  }, []);

  return null;
}
