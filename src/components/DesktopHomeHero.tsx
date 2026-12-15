"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface AppNode {
  id: string;
  label: string;
  posClass: string;
  sizeClass?: string;
  beamHeight?: string;
  isCanva?: boolean;
  renderIcon: () => React.ReactNode;
}

const APP_NODES: AppNode[] = [
  {
    id: "google",
    label: "Google",
    posClass: "left-[11%] bottom-[13%]",
    sizeClass: "w-13 h-13",
    beamHeight: "h-10",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-7 h-7">
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        />
      </svg>
    ),
  },
  {
    id: "canva",
    label: "Canva",
    posClass: "left-[19%] bottom-[26%]",
    sizeClass: "w-13 h-13",
    beamHeight: "h-12",
    isCanva: true,
    renderIcon: () => (
      <span className="font-serif italic font-bold text-white text-[13px] tracking-tight">
        Canva
      </span>
    ),
  },
  {
    id: "youtube",
    label: "YouTube",
    posClass: "left-[32%] bottom-[34%]",
    sizeClass: "w-12 h-12",
    beamHeight: "h-10",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-7 h-7">
        <path
          fill="#FF0000"
          d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8z"
        />
        <path fill="#FFFFFF" d="M9.6 15.6V8.4L15.8 12l-6.2 3.6z" />
      </svg>
    ),
  },
  {
    id: "notion",
    label: "Notion",
    posClass: "left-[42.5%] bottom-[12%]",
    sizeClass: "w-15 h-15",
    beamHeight: "h-10",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-9 h-9" fill="none">
        <path
          d="M4.5 4.2 15.8 3.2c1-.1 1.3.1 1.9.5l2.5 1.8c.4.3.5.5.5.9v12.8c0 .8-.3 1.3-1.3 1.4l-12 .7c-.8 0-1.2-.2-1.6-.7l-2.3-3c-.3-.4-.4-.7-.4-1.2V5.3c0-.7.4-1.1 1.4-1.1Z"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="1.6"
        />
        <path
          d="M8.5 16.8V8.9l4.8 7.6V8.8"
          stroke="#111827"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "openai",
    label: "OpenAI",
    posClass: "left-[47.5%] bottom-[38%]",
    sizeClass: "w-12 h-12",
    beamHeight: "h-12",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="#111827" strokeWidth="1.6">
        <circle cx="12" cy="12" r="3.2" />
        <path d="M12 2.5a4.5 4.5 0 0 1 4.2 3l-2.6 4.5M20.2 7.2a4.5 4.5 0 0 1-1.6 5.1l-5.2-.1M20.2 16.8a4.5 4.5 0 0 1-5.2 1.6l-2.6-4.4M12 21.5a4.5 4.5 0 0 1-4.2-3l2.6-4.5M3.8 16.8a4.5 4.5 0 0 1 1.6-5.1l5.2.1M3.8 7.2a4.5 4.5 0 0 1 5.2-1.6l2.6 4.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "spotify",
    label: "Spotify",
    posClass: "left-[57%] bottom-[27%]",
    sizeClass: "w-13 h-13",
    beamHeight: "h-11",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-8 h-8">
        <circle cx="12" cy="12" r="10" fill="#1ED760" />
        <path
          d="M7.2 9.6c3.2-1 6.8-.7 9.6.8M7.8 12.6c2.6-.7 5.5-.5 7.9.8M8.4 15.4c2-.5 4.2-.3 6 .6"
          stroke="#0B1911"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    ),
  },
  {
    id: "figma",
    label: "Figma",
    posClass: "left-[67%] bottom-[34%]",
    sizeClass: "w-12 h-12",
    beamHeight: "h-10",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-7 h-7">
        <path fill="#F24E1E" d="M8.5 3h3.5v6H8.5a3 3 0 0 1 0-6z" />
        <path fill="#FF7262" d="M12 3h3.5a3 3 0 0 1 0 6H12V3z" />
        <path fill="#A259FF" d="M8.5 9H12v6H8.5a3 3 0 0 1 0-6z" />
        <path fill="#1ABCFE" d="M12 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0z" />
        <path fill="#0ACF83" d="M8.5 15H12v3a3 3 0 1 1-3.5-3z" />
      </svg>
    ),
  },
  {
    id: "github",
    label: "GitHub",
    posClass: "left-[74%] bottom-[16%]",
    sizeClass: "w-13 h-13",
    beamHeight: "h-10",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#111827">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
      </svg>
    ),
  },
  {
    id: "x",
    label: "X",
    posClass: "left-[83%] bottom-[24%]",
    sizeClass: "w-12 h-12",
    beamHeight: "h-10",
    renderIcon: () => (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#111827">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export function DesktopHomeHero() {
  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-gradient-to-b from-[#E7EEF9] via-[#F5F8FD] to-[#E3ECF9] flex flex-col items-center">
      {/* Photorealistic Earth Horizon Backdrop anchored at bottom */}
      <img
        src="/earth-horizon.jpg"
        alt="Earth horizon from orbit"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-bottom"
      />

      {/* Luminous Curved Horizon Sky Arc matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[42%] left-1/2 -translate-x-1/2 w-[150vw] h-[92vh] rounded-[100%] border-b border-white/85 bg-gradient-to-b from-white/55 via-white/30 to-white/65 shadow-[0_12px_60px_rgba(255,255,255,0.85)]"
      />

      {/* Top Center Hero Content */}
      <div className="relative z-20 pt-10 lg:pt-12 px-6 text-center flex flex-col items-center max-w-3xl mx-auto">
        {/* Sharp Geometric ATLAS Chevron Logo + Spaced Wordmark */}
        <div className="flex items-center gap-3.5 mb-5">
          <svg
            viewBox="0 0 36 32"
            className="w-8 h-7 text-[#111827]"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M18 1 2 30h6.2L18 11.8 27.8 30H34L18 1Z" />
            <path d="M18 17.5 14.3 24l3.7 4.2 3.7-4.2-3.7-6.5Z" />
          </svg>
          <span className="text-lg font-semibold tracking-[0.42em] text-[#111827]">
            PLAZZA
          </span>
        </div>

        {/* Eyebrow */}
        <div className="text-[11px] font-medium tracking-[0.26em] text-[#4B5563] uppercase mb-3.5">
          APPS &nbsp;•&nbsp; WEBSITES &nbsp;•&nbsp; DIGITAL PRODUCTS
        </div>

        {/* Main Headline with Smooth Vertical Scroll Swap ("Discover" locked in place) */}
        <h1 className="text-5xl lg:text-[62px] font-bold tracking-[-0.025em] text-[#181E29] leading-[1.08] flex items-baseline justify-center whitespace-nowrap translate-x-[9%]">
          <span>Discover&nbsp;</span>
          <span
            className="relative inline-block h-[1.18em] overflow-hidden align-bottom text-left [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)]"
            aria-label="what's next. / your next thing. / apps & websites."
          >
            <span className="flex flex-col animate-hero-phrase-swap">
              <span className="h-[1.18em] flex items-center">what&apos;s next.</span>
              <span className="h-[1.18em] flex items-center">your next thing.</span>
              <span className="h-[1.18em] flex items-center">apps &amp; websites.</span>
              <span className="h-[1.18em] flex items-center" aria-hidden="true">
                what&apos;s next.
              </span>
            </span>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-base lg:text-[17px] text-[#4B5563] leading-relaxed max-w-xl">
          The global platform for discovering, reviewing and ranking
          <br className="hidden sm:inline" /> the world&apos;s best apps and websites.
        </p>

        {/* Frosted Apple Glass Theatre -> Button */}
        <Link
          href="/theatre"
          className="group mt-7 inline-flex items-center gap-3 px-9 py-3.5 rounded-full bg-white/82 hover:bg-white/95 backdrop-blur-md border border-white/95 text-[#111827] font-semibold text-[15px] shadow-[0_14px_38px_-6px_rgba(37,99,235,0.22),inset_0_1px_0_0_rgba(255,255,255,1)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 active:scale-[0.98] will-change-transform"
        >
          <span>Theatre</span>
          <ArrowRight className="w-4 h-4 text-[#111827] group-hover:translate-x-1 transition-transform duration-200" />
        </Link>
      </div>

      {/* Floating Frosted App Nodes over Earth Horizon */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {APP_NODES.map((node) => (
          <div
            key={node.id}
            className={`absolute ${node.posClass} flex flex-col items-center`}
          >
            {/* Frosted App Tile */}
            <div
              className={`${
                node.sizeClass || "w-13 h-13"
              } rounded-2xl flex items-center justify-center shadow-[0_14px_34px_-6px_rgba(15,23,42,0.32),inset_0_1px_0_0_rgba(255,255,255,0.95)] ${
                node.isCanva
                  ? "bg-gradient-to-br from-[#00C4CC] via-[#5A4FF3] to-[#7D2AE8] border border-white/50"
                  : "bg-white/94 border border-white"
              }`}
            >
              {node.renderIcon()}
            </div>

            {/* Vertical Glowing Light Beam to Earth Surface */}
            <div
              className={`w-[2px] ${
                node.beamHeight || "h-10"
              } bg-gradient-to-b from-white/90 via-[#60A5FA]/80 to-transparent`}
            />
            <div className="w-2.5 h-2.5 -mt-1 rounded-full bg-white shadow-[0_0_16px_5px_rgba(96,165,250,0.95)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
