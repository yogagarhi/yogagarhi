"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { getOfferTimeRemaining } from "@/lib/offer";

interface PromoCountdownProps {
  className?: string;
}

const PromoCountdown = ({ className = "" }: PromoCountdownProps) => {
  const t = useTranslations("promo");
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    setMounted(true);
    const update = () => {
      const next = getOfferTimeRemaining(Date.now());
      setTime({
        days: next.days,
        hours: next.hours,
        minutes: next.minutes,
        seconds: next.seconds,
      });
    };

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const fmt = (n?: number) => (mounted && n !== undefined ? n.toString().padStart(2, "0") : "--");

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="flex items-center">
        {[
          { val: fmt(time?.days), label: t("days") },
          { val: fmt(time?.hours), label: t("hrs") },
          { val: fmt(time?.minutes), label: t("mins") },
          { val: fmt(time?.seconds), label: t("secs") },
        ].map((unit, idx) => (
          <div key={unit.label} className="flex items-center">
            {idx > 0 && <span className="text-xs sm:text-lg font-bold mb-3 sm:mb-4 opacity-50">:</span>}
            <div className="flex flex-col items-center mx-0.5 sm:mx-1.5">
              <div className="bg-white/10 backdrop-blur-md rounded-md sm:rounded-lg px-1.5 sm:px-2 py-0.5 sm:py-1 min-w-[2rem] sm:min-w-[2.5rem] shadow-inner border border-white/20 text-center">
                <span className="text-xs sm:text-lg font-bold tracking-tighter block leading-tight tabular-nums">
                  {unit.val}
                </span>
              </div>
              <span className="text-[9px] uppercase font-bold mt-0.5 sm:mt-1 opacity-80 tracking-wider sm:tracking-widest whitespace-nowrap">
                {unit.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PromoCountdown;
