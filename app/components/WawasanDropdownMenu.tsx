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

  const isDesktop = variant === "desktop";

  return (
    <div
      className={`w-full ${
        isDesktop
          ? "space-y-3 max-h-[65vh] overflow-y-auto"
          : "space-y-2.5 max-h-[50vh] overflow-y-auto px-3 py-2"
      }`}
    >
      {loading ? (
        <div className="space-y-3 py-1">
          {[1, 2].map((idx) => (
            <div key={idx} className="flex items-start gap-3.5 animate-pulse">
              <div className="w-2 h-2 rounded-full border border-zinc-500 mt-1.5 shrink-0" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3.5 bg-zinc-800 rounded w-3/4" />
                <div className="h-3 bg-zinc-800/70 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : articles.length === 0 ? (
        <div className="py-3 text-center">
          <p className="text-xs font-medium text-zinc-400">
            Belum ada artikel wawasan tersedia.
          </p>
        </div>
      ) : (
        articles.map((article) => (
          <Link
            key={article.id}
            href={`/wawasan/${article.slug}`}
            onClick={onItemClick}
            className="flex items-start gap-3.5 py-1.5 px-2 rounded-md hover:bg-white/5 transition-colors group cursor-pointer text-left w-full"
          >
            {/* Bullet lingkaran kosong sesuai gambar referensi */}
            <span className="w-2 h-2 rounded-full border border-white/85 group-hover:border-[#C81E27] mt-1.5 shrink-0 transition-colors" />

            {/* Judul Bold + Deskripsi Miring */}
            <div className="flex-1 min-w-0 text-[13px] sm:text-sm leading-snug">
              <span className="font-bold text-white group-hover:text-[#ff4d56] transition-colors">
                {article.title}
              </span>
              {article.category && (
                <span className="text-zinc-300 italic font-normal">
                  {" "}
                  ({article.category})
                </span>
              )}
            </div>
          </Link>
        ))
      )}
    </div>
  );
}
