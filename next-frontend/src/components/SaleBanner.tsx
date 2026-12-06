"use client";
import { useEffect, useState } from "react";
import { Clock, Sparkles } from "lucide-react";
import { Link, usePathname } from "@/i18n/routing";
import { OFFER_LABEL, getOfferTimeRemaining } from "@/lib/offer";
import { bali200 } from "@/config/bali200";
import { useIdText } from "#id-text";

interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function SaleBanner() {
  // The offer also applies to the 300-hour Bali course: on that page the banner
  // goes to its own dates and prices instead of leaving for the 200-hour page.
  const on300Bali = usePathname() === "/300-hour-yoga-teacher-training-in-bali";
  const tx = useIdText();
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<CountdownValues | null>(null);

  useEffect(() => {
    const update = () => {
      const next = getOfferTimeRemaining(Date.now());
      setTimeLeft({
        days: next.days,
        hours: next.hours,
        minutes: next.minutes,
        seconds: next.seconds,
      });
    };

    setMounted(true);
    update();

    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    {
      value: mounted && timeLeft ? String(timeLeft.days).padStart(2, "0") : "--",
      label: "DAYS",
    },
    {
      value: mounted && timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--",
      label: "HRS",
    },
    {
      value: mounted && timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--",
      label: "MINS",
    },
    {
      value: mounted && timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--",
      label: "SECS",
    },
  ];

  return (
    <div
      data-testid="sale-banner"
      className="bg-[#2D7A70] text-white py-1.5 sm:py-2 shadow-sm overflow-hidden w-full max-w-full"
    >
      <div className="w-full max-w-[1920px] mx-auto px-3 sm:px-4 lg:px-6 flex flex-col min-[1200px]:flex-row items-center justify-center gap-1.5 min-[1200px]:gap-5">
        <Link
          href={on300Bali ? "/300-hour-yoga-teacher-training-in-bali#dates-and-prices" : "/200-hour-yoga-teacher-training-in-bali"}
          // The banner is above the fold on every page; a default prefetch pulls
          // the whole Bali 200hr route (RSC + its JS chunks) during page load.
          prefetch={false}
          className="inline-flex items-center justify-center text-center min-w-0 max-w-full no-underline hover:opacity-95 transition-opacity"
        >
          <span className="text-sm min-[1200px]:text-[15px] font-bold tracking-wide uppercase leading-snug text-center">
            <Sparkles
              className="w-4 h-4 text-[#FFD43B] inline-block mr-1.5 -mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <span className="text-white">{tx("layout", bali200.sale.label)} 🎉</span>{" "}
            <span className="text-[#FFD43B] font-extrabold">{tx("layout", bali200.sale.headline)}</span>
          </span>
        </Link>

        <div
          data-testid="sale-timer-pill"
          className="inline-flex items-center justify-center gap-2 sm:gap-2.5 bg-black/25 px-3 sm:px-3.5 py-1 rounded-full border border-white/10 shadow-inner shrink-0 max-w-full"
        >
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFD43B] shrink-0" aria-hidden="true" />
            <span className="text-sm min-[1200px]:text-xs font-bold uppercase tracking-wider text-white">
              {tx("layout", OFFER_LABEL)}
            </span>
          </div>

          <div className="flex items-center" aria-live="off">
            {units.map((unit, idx) => (
              <div key={unit.label} className="flex items-center">
                {idx > 0 && (
                  <span className="text-sm font-bold text-white/60 mx-0.5 sm:mx-1 mb-2.5 select-none">
                    :
                  </span>
                )}
                <div className="flex flex-col items-center">
                  <div className="bg-black/30 rounded px-1.5 py-0.5 w-8 sm:w-9 text-center border border-white/15">
                    <span
                      data-testid={`timer-${unit.label.toLowerCase()}`}
                      className="text-sm sm:text-base font-extrabold text-white tabular-nums leading-none block"
                    >
                      {unit.value}
                    </span>
                  </div>
                  <span className="text-[9px] font-semibold text-white/75 uppercase tracking-wider leading-none mt-0.5">
                    {tx("layout", unit.label)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
