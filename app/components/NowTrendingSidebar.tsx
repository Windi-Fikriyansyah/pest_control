import React from "react";
import Link from "next/link";
import type { WawasanArticle } from "@/app/lib/supabase";

interface NowTrendingSidebarProps {
  articles: WawasanArticle[];
}

export default function NowTrendingSidebar({
  articles,
}: NowTrendingSidebarProps) {
  return (
    <aside className="w-full lg:sticky lg:top-24 bg-zinc-50/90 border border-zinc-200/90 rounded-2xl p-5 sm:p-6">
      {/* Header Now Trending */}
      <div className="flex items-center gap-2 pb-3 mb-4 border-b border-zinc-200">
        <span className="w-1.5 h-5 rounded-full bg-[#C81E27]" />
        <h2 className="text-sm sm:text-base font-black uppercase tracking-wider text-zinc-950">
          Now Trending
        </h2>
      </div>

      {articles.length === 0 ? (
        <p className="text-xs text-zinc-500 py-4 text-center">
          Belum ada artikel trending saat ini.
        </p>
      ) : (
        <div className="space-y-4">
          {articles.map((item, idx) => (
            <Link
              key={item.id}
              href={`/wawasan/${item.slug}`}
              className="flex items-start gap-3 group pb-3.5 border-b border-zinc-200/70 last:border-b-0 last:pb-0"
            >
              {/* Thumbnail */}
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-zinc-200 border border-zinc-200/80 shrink-0">
                {item.coverImage ? (
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs font-extrabold text-zinc-400">
                    #{idx + 1}
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#C81E27] block mb-0.5 line-clamp-1">
                  {item.category}
                </span>
                <h3 className="text-xs sm:text-sm font-extrabold text-zinc-950 leading-snug group-hover:text-[#C81E27] transition-colors line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-[11px] text-zinc-500 mt-1">
                  {item.relativeTime}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </aside>
  );
}
