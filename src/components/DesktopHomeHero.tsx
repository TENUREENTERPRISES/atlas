"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

function PlazzaMark({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dims =
    size === "lg"
      ? { box: "w-14 h-14", sq: "w-7 h-7 rounded-[9px]" }
      : size === "sm"
      ? { box: "w-8 h-8", sq: "w-4 h-4 rounded-[5px]" }
      : { box: "w-12 h-12", sq: "w-6 h-6 rounded-[8px]" };

  return (
    <div className={`relative ${dims.box} shrink-0`} aria-hidden="true">
      {/* Bottom-left violet square */}
      <span
        className={`absolute left-0.5 bottom-0.5 ${dims.sq} bg-gradient-to-tr from-[#9333EA] via-[#7C3AED] to-[#6366F1] shadow-[0_6px_16px_rgba(147,51,234,0.45)]`}
      />
      {/* Middle indigo-blue square */}
      <span
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${dims.sq} bg-gradient-to-tr from-[#4F46E5] via-[#2563EB] to-[#3B82F6] opacity-95 shadow-[0_6px_16px_rgba(37,99,235,0.4)]`}
      />
      {/* Top-right bright cyan square */}
      <span
        className={`absolute right-0.5 top-0.5 ${dims.sq} bg-gradient-to-tr from-[#0284C7] via-[#0EA5E9] to-[#22D3EE] opacity-95 shadow-[0_6px_16px_rgba(34,211,238,0.45)]`}
      />
    </div>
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
    posClass: "left-[6.5%] bottom-[13.5%] -rotate-[10deg]",
    bgClass: "bg-white",
    render: () => (
      <div className="w-9 h-9 border-[2.5px] border-[#111827] rounded-[5px] flex items-center justify-center font-serif font-black text-[20px] text-[#111827]">
        N
      </div>
    ),
  },
  {
    id: "spotify",
    posClass: "left-[16.2%] bottom-[18.5%] -rotate-[6deg]",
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
    posClass: "left-[26.2%] bottom-[21.5%] -rotate-[4deg]",
    bgClass: "bg-white",
    render: () => (
      <div className="w-10 h-7 rounded-[7px] bg-[#FF0000] flex items-center justify-center">
        <div className="w-0 h-0 border-y-[5px] border-y-transparent border-l-[9px] border-l-white ml-0.5" />
      </div>
    ),
  },
  {
    id: "discord",
    posClass: "left-[36.2%] bottom-[22.5%] -rotate-[2deg]",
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
    bgClass: "bg-white shadow-[0_0_52px_rgba(99,102,241,0.42)]",
    isCenter: true,
    render: () => <PlazzaMark size="lg" />,
  },
  {
    id: "x",
    posClass: "right-[36.2%] bottom-[22.5%] rotate-[2deg]",
    bgClass: "bg-[#0B0D12]",
    render: () => (
      <span className="font-sans font-bold text-white text-[28px] leading-none">
        𝕏
      </span>
    ),
  },
  {
    id: "canva",
    posClass: "right-[26.2%] bottom-[21.5%] rotate-[4deg]",
    bgClass: "bg-gradient-to-br from-[#00C4CC] via-[#4B6BFB] to-[#7D2AE8]",
    render: () => (
      <span className="font-serif italic font-bold text-white text-[15px] tracking-tight">
        Canva
      </span>
    ),
  },
  {
    id: "chatgpt",
    posClass: "right-[16.2%] bottom-[18.5%] rotate-[6deg]",
    bgClass: "bg-white",
    render: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-9 h-9 text-[#111827]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2.8a4.2 4.2 0 0 1 3.8 2.4 4.2 4.2 0 0 1 4.1 4.4 4.2 4.2 0 0 1-1.3 3.1 4.2 4.2 0 0 1-2.2 6.2 4.2 4.2 0 0 1-4.4-.5 4.2 4.2 0 0 1-5.8-1.5 4.2 4.2 0 0 1 .4-4.7 4.2 4.2 0 0 1 1.6-6.9A4.2 4.2 0 0 1 12 2.8Z" />
        <polygon points="12,8.8 14.8,10.4 14.8,13.6 12,15.2 9.2,13.6 9.2,10.4" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: "google",
    posClass: "right-[6.5%] bottom-[13.5%] rotate-[10deg]",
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-gradient-to-b from-[#F5F8FF] via-[#F2F5FE] to-[#E6ECFA] flex flex-col justify-between select-none">
      {/* Crisp Sweeping Diagonal Light-Wave Arcs matching reference */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id="bg-wave-left" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.32" />
            <stop offset="60%" stopColor="#C7D2FE" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bg-wave-right" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#818CF8" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Top-left sweeping arc */}
        <path
          d="M0,370 C190,260 310,120 400,0 L0,0 Z"
          fill="rgba(255,255,255,0.55)"
        />
        <path
          d="M0,375 C195,265 315,122 405,0"
          fill="none"
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="2.5"
        />
        <path
          d="M0,720 C90,460 220,210 405,0 L0,0 Z"
          fill="url(#bg-wave-left)"
        />
        {/* Bottom-right sweeping lavender arc */}
        <path
          d="M1440,340 C1270,470 1130,610 1000,760 L1440,900 Z"
          fill="url(#bg-wave-right)"
        />
        <path
          d="M1440,470 C1280,550 1140,660 1010,770"
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="2.5"
        />
      </svg>

      {/* Earth Horizon from Space at Bottom (object-bottom shows the glowing blue Earth & European city lights) */}
      <img
        src="/earth-horizon.jpg"
        alt="Earth horizon from orbit"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 w-full h-[54vh] object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent_0%,transparent_28%,black_62%,black_100%)]"
      />

      {/* Top Navigation Bar */}
      <header className="relative z-20 w-full max-w-[1380px] mx-auto px-8 pt-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <PlazzaMark size="sm" />
          <span className="text-[19px] font-bold tracking-tight text-[#0F172A]">
            Plazza
          </span>
        </Link>

        <nav className="flex items-center gap-8 text-[13px] font-medium text-[#1E293B]">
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
            className="px-4 py-1.5 rounded-full bg-white/85 border border-[#CBD5E1]/70 text-xs font-semibold text-[#0F172A] hover:bg-white transition-colors shadow-xs"
          >
            Sign In
          </Link>
          <Link
            href="/theatre"
            className="px-4 py-1.5 rounded-full bg-[#0B0D12] hover:bg-[#1E293B] text-xs font-semibold text-white transition-colors shadow-sm"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Center Hero Content */}
      <div className="relative z-20 px-6 text-center flex flex-col items-center max-w-5xl mx-auto -mt-20">
        <div className="mb-4">
          <PlazzaMark size="lg" />
        </div>

        <h1 className="text-5xl lg:text-[60px] font-bold tracking-[-0.03em] text-[#0F172A] leading-[1.08]">
          <span className="block whitespace-nowrap">
            The{" "}
            <span className="bg-gradient-to-r from-[#0EA5E9] via-[#2563EB] to-[#9333EA] bg-clip-text text-transparent">
              Plazza
            </span>{" "}
            of the
          </span>
          <span className="block whitespace-nowrap">
            World&apos;s Best Apps and Websites.
          </span>
        </h1>

        <p className="mt-4 text-[15px] lg:text-[16px] text-[#334155] leading-relaxed max-w-xl">
          Discover, explore and enjoy the world&apos;s best apps and websites,
          <br />
          all in one place.
        </p>

        {/* Dual CTA Buttons */}
        <div className="mt-6 flex items-center justify-center gap-3.5">
          <Link
            href="/theatre"
            className="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#0B1220] hover:bg-[#1E293B] text-white text-[13px] font-semibold shadow-[0_14px_32px_-8px_rgba(11,18,32,0.5)] transition-colors"
          >
            <span>Explore Plazza</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="/submit"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white/88 hover:bg-white border border-white text-[#0F172A] text-[13px] font-semibold shadow-[0_10px_28px_-8px_rgba(15,23,42,0.14)] transition-colors"
          >
            Advertise with Plazza
          </Link>
        </div>
      </div>

      {/* Bottom Spacer for Earth + Arc */}
      <div className="h-[26vh]" />

      {/* Curved Arc of 9 Tilted App Tiles */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {ARC_TILES.map((tile) => (
          <div
            key={tile.id}
            className={`absolute ${tile.posClass} ${
              tile.isCenter
                ? "w-[92px] h-[92px] rounded-[24px]"
                : "w-[64px] h-[64px] rounded-[18px]"
            } ${tile.bgClass} flex items-center justify-center shadow-[0_16px_38px_-6px_rgba(15,23,42,0.34)] border border-white/85`}
          >
            {tile.render()}
          </div>
        ))}
      </div>
    </div>
  );
}
