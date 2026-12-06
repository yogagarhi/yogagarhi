"use client";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useIdText } from "#id-text";

/**
 * Floating "back to top" button (md+ only). It owns its scroll state so that
 * crossing the 500px threshold re-renders only this button, not the page that
 * renders it.
 */
export default function ScrollToTopButton({ label = "Scroll to top" }: { label?: string }) {
  const [visible, setVisible] = useState(false);
  const tx = useIdText();
  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  if (!visible) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-primary text-primary-foreground rounded-full shadow-elevated hover:bg-primary/90 transition-all duration-300 hidden md:flex items-center justify-center animate-fade-in hover:scale-110"
      aria-label={tx("layout", label)}
    >
      <ChevronDown className="w-6 h-6 rotate-180" />
    </button>
  );
}
