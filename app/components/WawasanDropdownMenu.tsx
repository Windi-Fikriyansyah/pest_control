"use client";

import React from "react";
import Link from "next/link";

interface WawasanDropdownMenuProps {
  onItemClick?: () => void;
  variant?: "desktop" | "mobile";
}

export default function WawasanDropdownMenu({
  onItemClick,
  variant = "desktop",
}: WawasanDropdownMenuProps) {
  const categories = [
    {
      id: "residential",
      title: "Residential",
      desc: "Edukasi & Perlindungan Hama Rumah Tinggal",
      href: "/wawasan/kategori/residential",
      icon: (
        <svg
          className="w-7 h-7 sm:w-8 sm:h-8 text-zinc-900 shrink-0"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Roof */}
          <path d="M4.5 15L16 5.5L27.5 15" />
          {/* House Body */}
          <path d="M7.5 13V26.5H24.5V13" />
          {/* Door */}
          <path d="M13.5 26.5V19.5C13.5 18.67 14.17 18 15 18H17C17.83 18 18.5 18.67 18.5 19.5V26.5" />
          {/* Shield / Window accent */}
          <rect x="13.5" y="11" width="5" height="4" rx="0.8" />
        </svg>
      ),
    },
    {
      id: "komersial-industri",
      title: "Komersial & Industri",
      desc: "Edukasi Hama Gedung, Restoran & Pabrik",
      href: "/wawasan/kategori/komersial-industri",
      icon: (
        <svg
          className="w-7 h-7 sm:w-8 sm:h-8 text-zinc-900 shrink-0"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Main Building */}
          <path d="M5.5 27V7.5C5.5 6.4 6.4 5.5 7.5 5.5H17.5C18.6 5.5 19.5 6.4 19.5 7.5V27" />
          {/* Side Wing / Warehouse */}
          <path d="M19.5 13.5H24.5C25.6 13.5 26.5 14.4 26.5 15.5V27" />
          {/* Ground Line */}
          <path d="M3.5 27H28.5" />
          {/* Windows */}
          <path d="M9.5 10H11.5M13.5 10H15.5" />
          <path d="M9.5 14H11.5M13.5 14H15.5" />
          <path d="M9.5 18H11.5M13.5 18H15.5" />
          <path d="M22.5 17.5V19.5M22.5 22V23.5" />
          {/* Door */}
          <path d="M10.5 27V22.5H14.5V27" />
        </svg>
      ),
    },
  ];

  return (
    <div
      className={`w-full ${
        variant === "desktop" ? "space-y-1" : "space-y-1 pt-1"
      }`}
    >
      {categories.map((category) => (
        <Link
          key={category.id}
          href={category.href}
          onClick={onItemClick}
          className="flex items-center gap-3.5 sm:gap-4 px-3 py-2.5 rounded-xl hover:bg-zinc-50 active:bg-zinc-100 transition-colors group cursor-pointer text-left w-full"
        >
          {/* Icon Outline */}
          <div className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-lg group-hover:scale-105 transition-transform">
            {category.icon}
          </div>

          {/* Teks Judul & Deskripsi */}
          <div className="flex-1 min-w-0 pr-2">
            <h4 className="text-[14px] sm:text-[15px] font-bold text-zinc-950 group-hover:text-[#C81E27] transition-colors leading-snug">
              {category.title}
            </h4>
            <p className="text-xs text-zinc-500 leading-normal font-normal mt-0.5 line-clamp-1 sm:line-clamp-none">
              {category.desc}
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
      ))}
    </div>
  );
}
