import React from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { HelpCircle, ChevronDown } from "lucide-react";
import { COURSE_200_FAQS } from "@/constants/course200Data";

type Faq = {
  question: string;
  answer: string;
  /** Turns the first occurrence of `text` in the answer into a link. */
  link?: { text: string; href: string };
};

export default function CourseFAQSection({
  namespace = "course200",
  fallbackFaqs = COURSE_200_FAQS,
  faqs: givenFaqs,
  heading,
  intro
}: {
  namespace?: string;
  fallbackFaqs?: Array<{ question: string; answer: string }>;
  /** A page that keeps its questions in code passes them (and the heading) here instead of in the messages. */
  faqs?: Faq[];
  heading?: string;
  /** Optional one-line section intro under the heading. */
  intro?: string;
} = {}) {
  const t = useTranslations(namespace as any);
  const locale = useLocale();
  const faqs: Faq[] = givenFaqs || (t.raw("faqs") as Faq[]) || fallbackFaqs;
  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="py-20 bg-background relative overflow-hidden" id="faq">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold uppercase tracking-wider mb-3">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{locale === "it" ? "Domande frequenti" : "FAQ"}</span>
            </div>
            <h2 className="font-heading text-[28px] md:text-[36px] font-bold text-foreground mb-4">
              {heading || t("faqsHeading")}
            </h2>
            {intro && (
              <p className="text-muted-foreground text-base md:text-[17px] leading-[1.65] max-w-2xl mx-auto">
                {intro}
              </p>
            )}
          </div>

          {/* Accordion / Details List */}
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group bg-card rounded-2xl border border-border/80 shadow-sm transition-all duration-300 hover:border-primary/40 open:border-primary/50 open:bg-card/90 overflow-hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer p-5 md:p-6 text-foreground font-heading font-semibold text-[20px] md:text-[22px] select-none list-none [&::-webkit-details-marker]:hidden">
                  <h3 className="pr-4 group-open:text-primary transition-colors text-[20px] md:text-[22px] font-semibold">
                    {faq.question}
                  </h3>
                  <div className="w-8 h-8 rounded-full bg-secondary/80 flex items-center justify-center flex-shrink-0 group-open:bg-primary group-open:text-primary-foreground group-open:rotate-180 transition-all duration-300">
                    <ChevronDown className="w-4 h-4 transition-transform" />
                  </div>
                </summary>
                <div className="px-5 pb-6 md:px-6 md:pb-6 text-foreground text-base md:text-[17px] leading-[1.65] border-t border-border/40 pt-4">
                  <p className="whitespace-pre-line max-w-[70ch]">
                    {namespace === "course200" &&
                    locale === "en" &&
                    faq.answer.includes("how to become a yoga instructor") ? (
                      <>
                        {faq.answer.split("how to become a yoga instructor")[0]}
                        <Link
                          href="/blogs/how-to-become-a-yoga-instructor"
                          className="text-primary underline underline-offset-2 font-medium"
                        >
                          how to become a yoga instructor
                        </Link>
                        {faq.answer.split("how to become a yoga instructor")[1]}{" "}
                        Not ready for a full training? Start with our guide to{" "}
                        <Link
                          href="/blogs/yoga-retreats-for-beginners"
                          className="text-primary underline underline-offset-2 font-medium"
                        >
                          yoga retreats for beginners
                        </Link>
                        .
                      </>
                    ) : faq.link && faq.answer.includes(faq.link.text) ? (
                      <>
                        {faq.answer.slice(0, faq.answer.indexOf(faq.link.text))}
                        <Link
                          href={faq.link.href}
                          className="text-primary underline underline-offset-2 font-medium"
                        >
                          {faq.link.text}
                        </Link>
                        {faq.answer.slice(faq.answer.indexOf(faq.link.text) + faq.link.text.length)}
                      </>
                    ) : (
                      faq.answer
                    )}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
