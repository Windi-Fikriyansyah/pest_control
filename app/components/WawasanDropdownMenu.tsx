"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { fetchWawasanArticles, WawasanArticle } from "@/app/lib/supabase";

interface WawasanDropdownMenuProps {
  onItemClick?: () => void;
  variant?: "desktop" | "mobile";
}

export default function WawasanDropdownMenu({
  onItemClick,
  variant = "desktop",
}: WawasanDropdownMenuProps) {
  const [articles, setArticles] = useState<WawasanArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchWawasanArticles()
      .then((data) => {
        if (active) {
          setArticles(data);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      className={`w-full ${
        variant === "desktop"
          ? "space-y-1 max-h-[65vh] overflow-y-auto"
          : "space-y-1 pt-1 max-h-[50vh] overflow-y-auto"
      }`}
    >
      {loading ? (
        <div className="space-y-2 p-2">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="flex items-center gap-3.5 px-3 py-2.5 rounded-xl animate-pulse"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-zinc-200 shrink-0" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3.5 bg-zinc-200 rounded w-3/4" />
                <div className="h-2.5 bg-zinc-100 rounded w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : articles.length === 0 ? (
        <div className="px-4 py-5 text-center">
          <p className="text-xs font-semibold text-zinc-500">
            Belum ada artikel wawasan tersedia.
          </p>
        </div>
      ) : (
        articles.map((article) => (
          <Link
            key={article.id}
            href={`/wawasan/${article.slug}`}
            onClick={onItemClick}
            className="flex items-center gap-3.5 sm:gap-4 px-3 py-2.5 rounded-xl hover:bg-zinc-50 active:bg-zinc-100 transition-colors group cursor-pointer text-left w-full"
          >
            {/* Icon Outline */}
            <div className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg group-hover:scale-105 transition-transform">
              <svg
                className="w-7 h-7 sm:w-8 sm:h-8 text-zinc-900 shrink-0"
                viewBox="0 0 32 32"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 6.5A2.5 2.5 0 0 1 8.5 4H25a1 1 0 0 1 1 1v21a1 1 0 0 1-1 1H8.5A2.5 2.5 0 0 1 6 24.5v-18Z" />
                <path d="M6 24.5A2.5 2.5 0 0 1 8.5 22H26" />
                <path d="M11 10h10" />
                <path d="M11 14.5h10" />
                <path d="M11 18.5h6" />
              </svg>
            </div>

            {/* Teks Judul & Deskripsi */}
            <div className="flex-1 min-w-0 pr-2">
              <div className="flex items-center gap-2">
                <h4 className="text-[14px] sm:text-[15px] font-bold text-zinc-950 group-hover:text-[#C81E27] transition-colors leading-snug line-clamp-1">
                  {article.title}
                </h4>
              </div>
              <p className="text-xs text-zinc-500 leading-normal font-normal mt-0.5 line-clamp-1">
                {article.description}
              </p>
            </div>

            {/* Chevron Panah Kanan */}
            <svg
              className="w-4 h-4 text-zinc-400 group-hover:text-[#C81E27] group-hover:translate-x-0.5 transition-all shrink-0 ml-auto"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        ))
      )}
    </div>
  );
}
