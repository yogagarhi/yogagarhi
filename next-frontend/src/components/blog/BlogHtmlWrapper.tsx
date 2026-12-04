"use client";
import React from "react";
import { useRouter } from "next/navigation";

export default function BlogHtmlWrapper({ html }: { html: string }) {
  const router = useRouter();
  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = (e.target as HTMLElement).closest("a");
    if (!target) return;
    const href = target.getAttribute("href");
    if (!href || href.startsWith("#")) return;
    if (href.startsWith("/") || href.includes("yogagarhi.com")) {
      e.preventDefault();
      const cleanHref = href.replace(/^https?:\/\/(www\.)?yogagarhi\.com/, "") || "/";
      router.push(cleanHref);
    }
  };

  return (
    <div
      className="blog-html-content"
      onClick={handleContentClick}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
