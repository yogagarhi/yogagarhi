"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

export default function RetreatFAQAccordion({ displayFaqs }: { displayFaqs: FaqItem[] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {displayFaqs.map((faq, idx) => {
        const isOpen = openFaq === idx;
        return (
          <div
            key={idx}
            className="border border-stone-200 rounded-2xl overflow-hidden bg-white shadow-2xs"
          >
            <button
              type="button"
              className="w-full text-left p-5 font-heading font-bold text-sm sm:text-base text-amber-950 flex items-center justify-between gap-4 hover:bg-stone-50 transition-colors"
              onClick={() => setOpenFaq(isOpen ? null : idx)}
              aria-expanded={isOpen}
            >
              <span>{faq.question}</span>
              <ChevronDown
                className={`w-5 h-5 text-amber-800 flex-shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="p-5 pt-0 text-stone-700 text-sm sm:text-base leading-relaxed border-t border-stone-100 bg-[#FAF6F0]/30">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
