"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function MobileHomeHero() {
  return (
    <div className="fixed inset-0 h-[100lvh] w-full overflow-hidden touch-none overscroll-none bg-white flex items-center justify-center px-6">
      {/* Dense Tilted App Icon Mosaic Background */}
      <img
        src="/mobile-icons-bg.jpg"
        alt="Global digital apps and websites"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Luminous Frosted White Radial Cloud in Center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_92%_48%_at_50%_49%,rgba(255,255,255,0.97)_34%,rgba(255,255,255,0.86)_60%,rgba(255,255,255,0)_100%)]"
      />

      {/* Centered Hero Content */}
      <div className="relative z-10 w-full max-w-[350px] text-center flex flex-col items-center">
        {/* Sharp Geometric ATLAS Chevron Logo + Spaced Wordmark */}
        <div className="flex items-center gap-3 mb-4">
          <svg
            viewBox="0 0 36 32"
            className="w-7 h-6 text-[#111827]"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M18 1 2 30h6.2L18 11.8 27.8 30H34L18 1Z" />
            <path d="M18 17.5 14.3 24l3.7 4.2 3.7-4.2-3.7-6.5Z" />
          </svg>
          <span className="text-[17px] font-semibold tracking-[0.4em] text-[#111827]">
            PLAZZA
          </span>
        </div>

        {/* Eyebrow */}
        <div className="text-[10px] font-medium tracking-[0.22em] text-[#374151] uppercase mb-3">
          APPS &nbsp;•&nbsp; WEBSITES &nbsp;•&nbsp; DIGITAL PRODUCTS
        </div>

        {/* Two-Line Bold Headline with Smooth Scroll Swap */}
        <h1 className="text-[42px] font-bold tracking-[-0.03em] text-[#111827] leading-[1.06] flex flex-col items-center">
          <span>Discover</span>
          <span
            className="relative inline-block h-[1.18em] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)]"
            aria-label="what's next. / your next thing. / apps & websites."
          >
            <span className="flex flex-col items-center animate-hero-phrase-swap">
              <span className="h-[1.18em] flex items-center justify-center whitespace-nowrap">
                what&apos;s next.
              </span>
              <span className="h-[1.18em] flex items-center justify-center whitespace-nowrap">
                your next thing.
              </span>
              <span className="h-[1.18em] flex items-center justify-center whitespace-nowrap text-[38px]">
                apps &amp; websites.
              </span>
              <span
                className="h-[1.18em] flex items-center justify-center whitespace-nowrap"
                aria-hidden="true"
              >
                what&apos;s next.
              </span>
            </span>
          </span>
        </h1>

        {/* 3-Line Subtitle */}
        <p className="mt-3.5 text-[13.5px] text-[#374151] leading-[1.45] max-w-[290px]">
          The global platform for discovering, reviewing and ranking the world&apos;s
          best apps and websites.
        </p>

        {/* Frosted Apple Glass Discover -> Pill */}
        <Link
          href="/theatre"
          className="group mt-6 inline-flex items-center gap-3 px-9 py-3.5 rounded-full bg-white/82 active:scale-[0.98] backdrop-blur-2xl border border-white text-[#111827] font-semibold text-[15px] shadow-[0_14px_34px_-6px_rgba(37,99,235,0.28),inset_0_1px_0_0_rgba(255,255,255,1)] transition-all duration-200"
        >
          <span>Discover</span>
          <ArrowRight className="w-4 h-4 text-[#111827] group-hover:translate-x-1 transition-transform duration-200" />
        </Link>
      </div>
    </div>
  );
}
