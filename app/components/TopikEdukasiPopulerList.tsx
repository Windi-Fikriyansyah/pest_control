"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { WawasanArticle } from "@/app/lib/supabase";

interface TopikEdukasiPopulerListProps {
  articles: WawasanArticle[];
}

export default function TopikEdukasiPopulerList({
  articles,
}: TopikEdukasiPopulerListProps) {
  const [visibleCount, setVisibleCount] = useState(5);

  if (articles.length === 0) return null;

  const visibleArticles = articles.slice(0, visibleCount);
  const hasMore = visibleCount < articles.length;

  return (
    <section className="pt-6 mt-6 border-t border-zinc-200">
      <h2 className="text-base sm:text-lg font-extrabold text-[#1e3a8a] mb-5">
        Topik Edukasi Populer
      </h2>

      <div className="space-y-4 sm:space-y-5">
        {visibleArticles.map((item, idx) => (
          <Link
            key={item.id}
            href={`/wawasan/${item.slug}`}
            className="flex items-start gap-3 sm:gap-4 group"
          >
            <span className="text-lg sm:text-xl font-extrabold text-zinc-300 w-7 sm:w-8 shrink-0 leading-tight pt-0.5">
              #{idx + 1}
            </span>

            <div className="flex-1 min-w-0">
              <h3 className="text-sm sm:text-base font-extrabold text-zinc-950 leading-snug group-hover:text-[#C81E27] transition-colors">
                {item.title}
              </h3>
              <p className="text-[11px] sm:text-xs text-zinc-500 mt-1">
                {item.category} | {item.relativeTime}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {hasMore && (
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 5)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-100 hover:bg-[#C81E27] text-zinc-800 hover:text-white border border-zinc-200 hover:border-[#C81E27] text-xs sm:text-sm font-bold transition-all cursor-pointer"
          >
            <span>Terpopuler Lainnya</span>
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
