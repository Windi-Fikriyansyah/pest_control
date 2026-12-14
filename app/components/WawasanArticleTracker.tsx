"use client";

import { useEffect } from "react";

export interface ArticleTrackingData {
  id: string;
  slug: string;
}

export function trackWawasanCtaClick(data: ArticleTrackingData) {
  if (!data?.id && !data?.slug) return;

  const payload = JSON.stringify({
    id: data.id,
    slug: data.slug,
    type: "cta_clicks",
  });

  if (
    typeof navigator !== "undefined" &&
    typeof navigator.sendBeacon === "function"
  ) {
    const blob = new Blob([payload], { type: "application/json" });
    const queued = navigator.sendBeacon("/api/wawasan/track", blob);
    if (queued) return;
  }

  fetch("/api/wawasan/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
  }).catch(() => {});
}

export default function WawasanArticleTracker({
  articleId,
  slug,
}: {
  articleId: string;
  slug: string;
}) {
  useEffect(() => {
    if (!articleId && !slug) return;

    const storageKey = `vecos_wawasan_viewed_${articleId || slug}`;
    try {
      if (window.sessionStorage.getItem(storageKey)) {
        return;
      }
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      // Abaikan jika sessionStorage tidak tersedia (misal private mode ketat)
    }

    fetch("/api/wawasan/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: articleId,
        slug,
        type: "views",
      }),
      keepalive: true,
    }).catch(() => {});
  }, [articleId, slug]);

  // Catat klik link WhatsApp (wa.me) yang mungkin disisipkan di dalam isi artikel
  useEffect(() => {
    const container = document.getElementById("wawasan-article-body");
    if (!container) return;

    const handleContentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (href.includes("wa.me") || href.includes("api.whatsapp.com")) {
        trackWawasanCtaClick({ id: articleId, slug });
      }
    };

    container.addEventListener("click", handleContentClick);
    return () => container.removeEventListener("click", handleContentClick);
  }, [articleId, slug]);

  return null;
}
