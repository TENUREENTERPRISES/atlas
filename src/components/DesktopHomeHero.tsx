"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

function PlazzaMark({ size = "md" }: { size?: "sm" | "md" | "lg" | "xl" }) {
  const dims =
    size === "xl"
      ? "w-[70px] h-[70px]"
      : size === "lg"
      ? "w-16 h-16"
      : size === "sm"
      ? "w-8 h-8"
      : "w-12 h-12";

  return (
    <img
      src="/plazza-icon.png"
      alt="Plazza"
      className={`${dims} object-contain shrink-0 select-none`}
    />
  );
}

interface ArcTile {
  id: string;
  posClass: string;
  bgClass: string;
  isCenter?: boolean;
  render: () => React.ReactNode;
}

const ARC_TILES: ArcTile[] = [
  {
    id: "notion",
    posClass: "left-[6.2%] bottom-[14.5%] -rotate-[10deg]",
    bgClass: "bg-white",
    render: () => (
      <div className="w-9 h-9 border-[2.5px] border-[#111827] rounded-[5px] flex items-center justify-center font-serif font-black text-[20px] text-[#111827]">
        N
      </div>
    ),
  },
  {
    id: "spotify",
    posClass: "left-[16.2%] bottom-[19.5%] -rotate-[6deg]",
    bgClass: "bg-[#1ED760]",
    render: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-9 h-9 text-[#0F172A]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      >
        <path d="M5.5 9.2c4.4-1.2 9.1-.8 13 1" />
        <path d="M6.8 12.8c3.6-.9 7.4-.6 10.6.8" />
        <path d="M8.1 16.2c2.7-.6 5.6-.4 8 .7" />
      </svg>
    ),
  },
  {
    id: "youtube",
    posClass: "left-[26.2%] bottom-[22%] -rotate-[4deg]",
    bgClass: "bg-white",
    render: () => (
      <div className="w-10 h-7 rounded-[7px] bg-[#FF0000] flex items-center justify-center">
        <div className="w-0 h-0 border-y-[5px] border-y-transparent border-l-[9px] border-l-white ml-0.5" />
      </div>
    ),
  },
  {
    id: "discord",
    posClass: "left-[36%] bottom-[22.8%] -rotate-[2deg]",
    bgClass: "bg-[#5865F2]",
    render: () => (
      <svg viewBox="0 0 24 24" className="w-9 h-9 text-white" fill="currentColor">
        <path d="M18.9 6.6a14.4 14.4 0 0 0-3.6-1.1l-.5 1a13 13 0 0 0-5.6 0l-.5-1A14.4 14.4 0 0 0 5.1 6.6C2.8 10 2.2 13.3 2.5 16.5a14.6 14.6 0 0 0 4.4 2.2l.9-1.5a9.4 9.4 0 0 1-1.5-.7l.4-.3a10.4 10.4 0 0 0 10.6 0l.4.3a9.4 9.4 0 0 1-1.5.7l.9 1.5a14.6 14.6 0 0 0 4.4-2.2c.4-3.7-.6-7-2.6-9.9ZM9.5 14.5c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Zm5 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Z" />
      </svg>
    ),
  },
  {
    id: "plazza-center",
    posClass: "left-1/2 -translate-x-1/2 bottom-[20.5%]",
    bgClass:
      "bg-white shadow-[0_14px_46px_rgba(99,102,241,0.45),0_0_26px_rgba(255,255,255,0.95)]",
    isCenter: true,
    render: () => <PlazzaMark size="xl" />,
  },
  {
    id: "x",
    posClass: "right-[36%] bottom-[22.8%] rotate-[2deg]",
    bgClass: "bg-[#0B0D12]",
    render: () => (
      <span className="font-sans font-bold text-white text-[28px] leading-none">
        𝕏
      </span>
    ),
  },
  {
    id: "canva",
    posClass: "right-[26.2%] bottom-[22%] rotate-[4deg]",
    bgClass: "bg-gradient-to-br from-[#00C4CC] via-[#4B6BFB] to-[#7D2AE8]",
    render: () => (
      <span className="font-serif italic font-bold text-white text-[15px] tracking-tight">
        Canva
      </span>
    ),
  },
  {
    id: "chatgpt",
    posClass: "right-[16.2%] bottom-[19.5%] rotate-[6deg]",
    bgClass: "bg-white",
    render: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-9 h-9 text-[#111827]"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07Zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5Zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.09 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06l-4.84 2.79a4.5 4.5 0 0 1-6.13-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9Zm16.6 3.86L13.1 8.36l2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.65Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.39.68l-.01 6.72Zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3Z" />
      </svg>
    ),
  },
  {
    id: "google",
    posClass: "right-[6.2%] bottom-[14.5%] rotate-[10deg]",
    bgClass: "bg-white",
    render: () => (
      <svg viewBox="0 0 24 24" className="w-8 h-8">
        <path
          fill="#EA4335"
          d="M12 5c1.6 0 3.1.6 4.2 1.6l3.1-3.1C17.4 1.7 14.9 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"
        />
        <path
          fill="#4285F4"
          d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"
        />
        <path
          fill="#FBBC05"
          d="M5.3 14.8c-.2-.8-.4-1.8-.4-2.8s.2-2 .4-2.8L1.6 6.4C.6 8.1 0 10 0 12s.6 3.9 1.6 5.6l3.7-2.8z"
        />
        <path
          fill="#34A853"
          d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 20.4 7.4 23 12 23z"
        />
      </svg>
    ),
  },
];

export function DesktopHomeHero() {
  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-gradient-to-b from-[#F6F8FF] via-[#F2F4FE] to-[#E5ECFA] flex flex-col justify-between select-none">
      {/* Sweeping Diagonal Periwinkle (Left) & Lavender-Violet (Right) Wave Ribbons */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id="plz-wave-left" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.46" />
            <stop offset="55%" stopColor="#C7D2FE" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="plz-wave-right" x1="1" y1="0.85" x2="0.15" y2="0.15">
            <stop offset="0%" stopColor="#9333EA" stopOpacity="0.46" />
            <stop offset="48%" stopColor="#818CF8" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Left white glass arc + periwinkle shadow wash */}
        <path
          d="M0,360 C180,255 295,120 388,0 L0,0 Z"
          fill="rgba(255,255,255,0.68)"
        />
        <path
          d="M0,362 C182,257 297,122 390,0 L480,0 C310,200 140,420 0,680 Z"
          fill="url(#plz-wave-left)"
        />
        <path
          d="M0,362 C182,257 297,122 390,0"
          fill="none"
          stroke="rgba(255,255,255,0.95)"
          strokeWidth="3"
        />

        {/* Right lavender-violet sweeping ribbons */}
        <path
          d="M1440,340 C1285,465 1140,615 1015,760 L1440,900 Z"
          fill="url(#plz-wave-right)"
        />
        <path
          d="M1440,340 C1285,465 1140,615 1015,760"
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="2.5"
        />
        <path
          d="M1440,480 C1295,555 1155,660 1030,775"
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="2.5"
        />
      </svg>

      {/* Glowing Blue Atmospheric Rim & Earth Horizon at Bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[32vh] overflow-hidden"
      >
        <img
          src="/earth-horizon.jpg"
          alt="Earth horizon from orbit"
          className="w-full h-[58vh] object-cover object-bottom -mt-[26vh] [mask-image:linear-gradient(to_bottom,transparent_0%,transparent_44%,black_62%,black_100%)]"
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-[radial-gradient(ellipse_62%_75%_at_50%_100%,rgba(56,189,248,0.45),transparent_72%)]" />
      </div>

      {/* Top Navigation Bar */}
      <header className="relative z-20 w-full max-w-[1380px] mx-auto px-8 pt-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <PlazzaMark size="sm" />
          <span className="text-[20px] font-bold tracking-tight text-[#0F172A]">
            Plazza
          </span>
        </Link>

        <nav className="flex items-center gap-8 text-[13.5px] font-medium text-[#1E293B]">
          <Link href="/theatre" className="hover:text-[#0A66FF] transition-colors">
            Discover
          </Link>
          <Link href="/rankings" className="hover:text-[#0A66FF] transition-colors">
            Apps
          </Link>
          <Link href="/rankings" className="hover:text-[#0A66FF] transition-colors">
            Websites
          </Link>
          <Link href="/magazines" className="hover:text-[#0A66FF] transition-colors">
            Developers
          </Link>
          <Link href="/raise" className="hover:text-[#0A66FF] transition-colors">
            Business
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/rankings"
            aria-label="Search"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#1E293B] hover:bg-white/70 transition-colors"
          >
            <Search className="w-4 h-4" />
          </Link>
          <Link
            href="/auth"
            className="px-4 py-1.5 rounded-full bg-white/90 border border-[#CBD5E1]/75 text-xs font-semibold text-[#0F172A] hover:bg-white transition-colors shadow-xs"
          >
            Sign In
          </Link>
          <Link
            href="/theatre"
            className="px-4.5 py-1.5 rounded-full bg-[#0B0D12] hover:bg-[#1E293B] text-xs font-semibold text-white transition-colors shadow-sm"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Center Hero Content */}
      <div className="relative z-20 px-6 text-center flex flex-col items-center max-w-5xl mx-auto -mt-16">
        <div className="mb-4">
          <PlazzaMark size="lg" />
        </div>

        <h1 className="text-5xl lg:text-[62px] font-bold tracking-[-0.03em] text-[#0F172A] leading-[1.07]">
          <span className="block whitespace-nowrap">
            The{" "}
            <span className="bg-gradient-to-r from-[#0EA5E9] via-[#2563EB] to-[#9333EA] bg-clip-text text-transparent">
              Plazza
            </span>{" "}
            of the
          </span>
          <span className="block whitespace-nowrap">
            World&rsquo;s Best Apps and Websites.
          </span>
        </h1>

        <p className="mt-4 text-[15px] lg:text-[16.5px] text-[#334155] leading-relaxed max-w-xl">
          Discover, explore and enjoy the world&rsquo;s best apps and websites,
          <br />
          all in one place.
        </p>

        {/* Dual CTA Buttons */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <Link
            href="/theatre"
            className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#0B1220] hover:bg-[#1E293B] text-white text-[13.5px] font-semibold shadow-[0_14px_34px_-8px_rgba(11,18,32,0.52)] transition-colors"
          >
            <span>Explore Plazza</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="/submit"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/90 hover:bg-white border border-white text-[#0F172A] text-[13.5px] font-semibold shadow-[0_10px_28px_-8px_rgba(15,23,42,0.14)] transition-colors"
          >
            Advertise with Plazza
          </Link>
        </div>
      </div>

      {/* Bottom Spacer for Earth + Arc */}
      <div className="h-[28vh]" />

      {/* Curved Arc of 9 Tilted App Tiles */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {ARC_TILES.map((tile) => (
          <div
            key={tile.id}
            className={`absolute ${tile.posClass} ${
              tile.isCenter
                ? "w-[102px] h-[102px] rounded-[26px]"
                : "w-[68px] h-[68px] rounded-[18px]"
            } ${tile.bgClass} flex items-center justify-center shadow-[0_16px_38px_-6px_rgba(15,23,42,0.34)] border border-white/85`}
          >
            {tile.render()}
          </div>
        ))}
      </div>
    </div>
  );
}
