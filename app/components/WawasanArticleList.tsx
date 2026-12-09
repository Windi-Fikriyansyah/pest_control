"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import type { WawasanArticle } from "@/app/lib/supabase";

interface WawasanArticleListProps {
  articles: WawasanArticle[];
}

const ITEMS_PER_PAGE = 10;

export default function WawasanArticleList({
  articles,
}: WawasanArticleListProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const listRef = useRef<HTMLDivElement>(null);

  const totalPages = Math.ceil(articles.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedArticles = articles.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    setCurrentPage(page);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={listRef} className="scroll-mt-24 mb-8">
      {/* Daftar Artikel (10 item per halaman) */}
      <div className="space-y-4 sm:space-y-5">
        {paginatedArticles.map((article) => (
          <Link
            key={article.id}
            href={`/wawasan/${article.slug}`}
            className="flex items-start gap-3.5 sm:gap-4 group"
          >
            {/* Thumbnail Kiri */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200/80 shrink-0">
              {article.coverImage ? (
                <img
                  src={article.coverImage}
                  alt={article.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-zinc-400">
                  <svg
                    className="w-7 h-7"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.6"
                      d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                    />
                  </svg>
                </div>
              )}
            </div>

            {/* Info Artikel Kanan */}
            <div className="flex-1 min-w-0 pt-0.5">
              <span className="text-[11px] sm:text-xs font-bold text-[#9a5b25] block mb-0.5">
                {article.category}
              </span>
              <h2 className="text-sm sm:text-base font-extrabold text-zinc-950 leading-snug group-hover:text-[#C81E27] transition-colors line-clamp-3">
                {article.title}
              </h2>
              <p className="text-[11px] sm:text-xs text-zinc-500 mt-1.5">
                {article.relativeTime}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <nav
          aria-label="Pagination artikel"
          className="mt-7 pt-5 border-t border-zinc-200/80 flex items-center justify-between gap-2 flex-wrap"
        >
          <span className="text-xs font-medium text-zinc-500">
            Halaman <strong className="text-zinc-900">{currentPage}</strong>{" "}
            dari <strong className="text-zinc-900">{totalPages}</strong> (
            {articles.length} artikel)
          </span>

          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Halaman sebelumnya"
              className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all ${
                currentPage === 1
                  ? "bg-zinc-50 text-zinc-300 border-zinc-200 cursor-not-allowed"
                  : "bg-white text-zinc-700 border-zinc-300 hover:border-[#C81E27] hover:text-[#C81E27] cursor-pointer"
              }`}
            >
              ← Sebelumnya
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              const isActive = page === currentPage;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => handlePageChange(page)}
                  aria-current={isActive ? "page" : undefined}
                  className={`min-w-[36px] h-9 px-2.5 rounded-lg text-xs font-extrabold border transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#C81E27] text-white border-[#C81E27] shadow-sm"
                      : "bg-white text-zinc-700 border-zinc-300 hover:border-[#C81E27] hover:text-[#C81E27]"
                  }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Halaman selanjutnya"
              className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all ${
                currentPage === totalPages
                  ? "bg-zinc-50 text-zinc-300 border-zinc-200 cursor-not-allowed"
                  : "bg-white text-zinc-700 border-zinc-300 hover:border-[#C81E27] hover:text-[#C81E27] cursor-pointer"
              }`}
            >
              Selanjutnya →
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
