"use client";

import React, { useState, useRef, useEffect } from "react";
import WawasanDropdownMenu from "./WawasanDropdownMenu";

interface WawasanNavItemProps {
  variant: "desktop" | "mobile";
  onMobileNavigate?: () => void;
}

export default function WawasanNavItem({
  variant,
  onMobileNavigate,
}: WawasanNavItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (variant !== "desktop") return;

    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [variant]);

  if (variant === "mobile") {
    return (
      <div>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="w-full flex items-center justify-between text-sm font-extrabold uppercase text-zinc-800 py-2 border-b border-zinc-100 cursor-pointer"
        >
          <span>WAWASAN</span>
          <svg
            className="w-4 h-4 origin-center inline-block transition-transform duration-300 ease-in-out"
            style={{
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
              color: isOpen ? "#C81E27" : "#52525b",
            }}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
        {isOpen && (
          <div className="my-1.5 bg-[#0b0b0b] border border-zinc-800 rounded-lg animate-in fade-in-50">
            <WawasanDropdownMenu
              onItemClick={() => {
                setIsOpen(false);
                onMobileNavigate?.();
              }}
              variant="mobile"
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex items-center gap-1.5 text-xs lg:text-sm font-extrabold uppercase tracking-wider transition-colors cursor-pointer select-none ${
          isOpen ? "text-[#C81E27]" : "text-zinc-800 hover:text-[#C81E27]"
        }`}
        aria-expanded={isOpen}
      >
        <span>WAWASAN</span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-5 w-[380px] sm:w-[440px] bg-[#0b0b0b] border border-zinc-800 shadow-2xl px-5 py-4 z-50 animate-in fade-in-50 zoom-in-95 duration-150">
          <WawasanDropdownMenu
            onItemClick={() => setIsOpen(false)}
            variant="desktop"
          />
        </div>
      )}
    </div>
  );
}
