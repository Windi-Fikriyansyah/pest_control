"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import type { WawasanArticle } from "@/app/lib/supabase";

interface WawasanTrendingSliderProps {
  articles: WawasanArticle[];
  fallbackTitle: string;
  fallbackImage: string;
}

export default function WawasanTrendingSlider({
  articles,
  fallbackTitle,
  fallbackImage,
}: WawasanTrendingSliderProps) {
  const slides = articles.slice(0, 5);
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  // Auto-slide setiap 10 detik
  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (slides.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (slides.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || slides.length <= 1) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
      } else {
        setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
      }
    }
    touchStartX.current = null;
  };

  if (slides.length === 0) {
    return (
      <div className="mb-6 sm:mb-8">
        <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200/80 mb-3.5 sm:mb-4">
          <img
            src={fallbackImage}
            alt={fallbackTitle}
            className="w-full h-full object-cover block"
          />
        </div>
        <h1 className="text-xl sm:text-2xl md:text-[28px] font-black text-zinc-950 leading-snug tracking-tight">
          {fallbackTitle}
        </h1>
      </div>
    );
  }

  const activeSlide = slides[currentIndex] || slides[0];

  return (
    <div className="mb-6 sm:mb-8">
      {/* Slider Gambar */}
      <div
        className="relative w-full aspect-[16/10] sm:aspect-[21/9] max-h-[520px] rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200/80 mb-3.5 sm:mb-4 group"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex h-full w-full transition-transform duration-500 ease-out"
          style={{
            transform: `translate3d(-${currentIndex * 100}%, 0, 0)`,
          }}
        >
          {slides.map((slide, idx) => (
            <Link
              key={slide.id}
              href={`/wawasan/${slide.slug}`}
              className="relative w-full h-full shrink-0 block"
            >
              {slide.coverImage ? (
                <img
                  src={slide.coverImage}
                  alt={slide.title}
                  className="w-full h-full object-cover block"
                />
              ) : (
                <img
                  src={fallbackImage}
                  alt={slide.title}
                  className="w-full h-full object-cover block"
                />
              )}

              {/* Gradient halus bawah agar dot terbaca jelas */}
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />

              {/* Badge Top Trending */}
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#C81E27] text-white text-[10px] sm:text-xs font-extrabold uppercase tracking-wider shadow-md">
                <span>Top Trending #{idx + 1}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Tombol Geser Kiri / Kanan */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Artikel trending sebelumnya"
              className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/55 hover:bg-[#C81E27] text-white flex items-center justify-center backdrop-blur-xs transition-all cursor-pointer shadow-md"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Artikel trending berikutnya"
              className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/55 hover:bg-[#C81E27] text-white flex items-center justify-center backdrop-blur-xs transition-all cursor-pointer shadow-md"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            {/* Icon Titik (Dots Indicator) */}
            <div className="absolute bottom-3 inset-x-0 z-10 flex items-center justify-center gap-1.5">
              {slides.map((slide, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setCurrentIndex(idx);
                    }}
                    aria-label={`Pilih artikel trending ${idx + 1}`}
                    className="p-1 cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`block rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-6 h-2 bg-[#C81E27] shadow-sm"
                          : "w-2 h-2 bg-white/80 hover:bg-white"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Judul Artikel Trending Aktif */}
      <Link href={`/wawasan/${activeSlide.slug}`} className="block group">
        <h1 className="text-xl sm:text-2xl md:text-[28px] font-black text-zinc-950 leading-snug tracking-tight group-hover:text-[#C81E27] transition-colors">
          {activeSlide.title}
        </h1>
        <p className="text-xs text-zinc-500 mt-1.5">
          {activeSlide.category} • {activeSlide.relativeTime}
        </p>
      </Link>
    </div>
  );
}
