"use client";

import { useEffect } from "react";

// Brands the third-party chat widget (loaded in the locale layout via next/script).
// The widget mounts <div data-chat-widget> on <body> with an OPEN shadow root;
// we inject one <style> into that shadow root. Never throws if the widget fails to load.
const STYLE_ID = "yg-chat-brand";
const BRAND_CSS = `
.bubble{background:radial-gradient(circle at 35% 30%,#2d7a6e,#1f4f48 70%) !important;box-shadow:0 8px 24px rgba(31,79,72,.35), inset 0 0 0 3px #d9a441 !important;}
.bubble[aria-label="Open chat"] > *{opacity:0 !important;}
.bubble[aria-label="Open chat"]{background-image:url('/chat/yogagarhi-spiral-gold.png'), radial-gradient(circle at 35% 30%,#2d7a6e,#1f4f48 70%) !important;background-size:58% auto, cover !important;background-position:center !important;background-repeat:no-repeat !important;}
.head{background:#1f4f48 !important;}
.send{background:#2d7a6e !important;}
`;

function tryBrand(): boolean {
  try {
    const host = document.querySelector("[data-chat-widget]");
    const root = host?.shadowRoot;
    if (!root) return false;
    if (!root.getElementById(STYLE_ID)) {
      const style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = BRAND_CSS;
      root.appendChild(style);
    }
    return true;
  } catch {
    // Widget missing or changed shape: give up quietly.
    return true;
  }
}

export default function ChatBranding() {
  useEffect(() => {
    if (typeof MutationObserver === "undefined" || !document.body) return;
    if (tryBrand()) return;

    let observer: MutationObserver | null = null;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const stop = () => {
      observer?.disconnect();
      observer = null;
      if (timer) clearTimeout(timer);
      timer = null;
    };

    try {
      observer = new MutationObserver(() => {
        if (tryBrand()) stop();
      });
      observer.observe(document.body, { childList: true });
      // The widget loads lazily (after window load), so count the 15s from load.
      const arm = () => {
        if (observer) timer = setTimeout(stop, 15000);
      };
      if (document.readyState === "complete") arm();
      else window.addEventListener("load", arm, { once: true });
    } catch {
      stop();
    }
    return stop;
  }, []);

  return null;
}
