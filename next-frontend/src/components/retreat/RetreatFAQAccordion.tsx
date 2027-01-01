"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
  link?: { text: string; href: string };
}

function Answer({ answer, link }: FaqItem) {
  const at = link ? answer.indexOf(link.text) : -1;
  if (!link || at < 0) return <>{answer}</>;
  return (
    <>
      {answer.slice(0, at)}
      <Link href={link.href} prefetch={false} className="text-amber-900 font-semibold underline underline-offset-2 hover:text-amber-700">
        {link.text}
      </Link>
      {answer.slice(at + link.text.length)}
    </>
  );
}

export default function RetreatFAQAccordion({
  displayFaqs,
  keepClosedInHtml = false,
}: {
  displayFaqs: FaqItem[];
  /** Keep closed answers in the page HTML, hidden, instead of leaving them out. */
  keepClosedInHtml?: boolean;
}) {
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
            {(isOpen || keepClosedInHtml) && (
              <div hidden={!isOpen} className="p-5 pt-0 text-stone-700 text-sm sm:text-base leading-relaxed border-t border-stone-100 bg-[#FAF6F0]/30">
                <Answer {...faq} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
