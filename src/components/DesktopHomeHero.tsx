"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

function PlazzaMark({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pz-purple" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#9333EA" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
        <linearGradient id="pz-indigo" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id="pz-cyan" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <rect x="10" y="26" width="26" height="26" rx="8" fill="url(#pz-purple)" />
      <rect
        x="19"
        y="18"
        width="26"
        height="26"
        rx="8"
        fill="url(#pz-indigo)"
        fillOpacity="0.92"
      />
      <rect
        x="28"
        y="10"
        width="26"
        height="26"
        rx="8"
        fill="url(#pz-cyan)"
        fillOpacity="0.92"
      />
    </svg>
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
    posClass: "left-[7%] bottom-[13%] -rotate-[10deg]",
    bgClass: "bg-white",
    render: () => (
      <div className="w-8 h-8 border-2 border-[#111827] rounded-[4px] flex items-center justify-center font-serif font-extrabold text-[17px] text-[#111827]">
        N
      </div>
    ),
  },
  {
    id: "spotify",
    posClass: "left-[16.5%] bottom-[19.5%] -rotate-[6deg]",
    bgClass: "bg-[#1ED760]",
    render: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-8 h-8 text-[#0F172A]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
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
    posClass: "left-[26.5%] bottom-[23.5%] -rotate-[4deg]",
    bgClass: "bg-white",
    render: () => (
      <div className="w-9 h-6 rounded-[6px] bg-[#FF0000] flex items-center justify-center">
        <div className="w-0 h-0 border-y-[4.5px] border-y-transparent border-l-[8px] border-l-white ml-0.5" />
      </div>
    ),
  },
  {
    id: "discord",
    posClass: "left-[37%] bottom-[25.5%] -rotate-[2deg]",
    bgClass: "bg-[#5865F2]",
    render: () => (
      <svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="currentColor">
        <path d="M18.9 6.6a14.4 14.4 0 0 0-3.6-1.1l-.5 1a13 13 0 0 0-5.6 0l-.5-1A14.4 14.4 0 0 0 5.1 6.6C2.8 10 2.2 13.3 2.5 16.5a14.6 14.6 0 0 0 4.4 2.2l.9-1.5a9.4 9.4 0 0 1-1.5-.7l.4-.3a10.4 10.4 0 0 0 10.6 0l.4.3a9.4 9.4 0 0 1-1.5.7l.9 1.5a14.6 14.6 0 0 0 4.4-2.2c.4-3.7-.6-7-2.6-9.9ZM9.5 14.5c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Zm5 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Z" />
      </svg>
    ),
  },
  {
    id: "plazza-center",
    posClass: "left-1/2 -translate-x-1/2 bottom-[25%]",
    bgClass: "bg-white shadow-[0_0_48px_rgba(99,102,241,0.38)]",
    isCenter: true,
    render: () => <PlazzaMark className="w-12 h-12" />,
  },
  {
    id: "x",
    posClass: "right-[37%] bottom-[25.5%] rotate-[2deg]",
    bgClass: "bg-[#0F1117]",
    render: () => (
      <span className="font-sans font-bold text-white text-2xl leading-none">
        𝕏
      </span>
    ),
  },
  {
    id: "canva",
    posClass: "right-[26.5%] bottom-[23.5%] rotate-[4deg]",
    bgClass: "bg-gradient-to-br from-[#00C4CC] via-[#4B6BFB] to-[#7D2AE8]",
    render: () => (
      <span className="font-serif italic font-bold text-white text-sm tracking-tight">
        Canva
      </span>
    ),
  },
  {
    id: "chatgpt",
    posClass: "right-[16.5%] bottom-[19.5%] rotate-[6deg]",
    bgClass: "bg-white",
    render: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-8 h-8 text-[#111827]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M12 3.2c2.1 0 3.9 1.3 4.6 3.1a4.8 4.8 0 0 1 3.7 4.7c0 1.4-.6 2.7-1.6 3.6a4.8 4.8 0 0 1-2.1 6.1 4.8 4.8 0 0 1-5.8-.7 4.8 4.8 0 0 1-6-1.9 4.8 4.8 0 0 1 1-5.9A4.8 4.8 0 0 1 7.4 6.3 4.8 4.8 0 0 1 12 3.2Z" />
        <path
          d="M9.5 8.5 14.5 11.4v5.7M14.5 8.5 9.5 11.4v5.7M7 12.8l5-2.9 5 2.9"
          strokeWidth="1.35"
        />
      </svg>
    ),
  },
  {
    id: "google",
    posClass: "right-[7%] bottom-[13%] rotate-[10deg]",
    bgClass: "bg-white",
    render: () => (
      <svg viewBox="0 0 24 24" className="w-7 h-7">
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
    <div className="relative h-[100dvh] w-full overflow-hidden bg-gradient-to-b from-[#F5F8FF] via-[#F2F4FD] to-[#E6ECFA] flex flex-col justify-between select-none">
      {/* Soft Diagonal Curved Wave Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-24 -top-24 w-[68vw] h-[52vh] rounded-[100%] bg-gradient-to-br from-[#C7D2FE]/35 via-[#E0E7FF]/25 to-transparent rotate-[-14deg]" />
        <div className="absolute -right-28 top-[32%] w-[52vw] h-[58vh] rounded-[100%] bg-gradient-to-tl from-[#A855F7]/25 via-[#818CF8]/20 to-transparent rotate-[12deg]" />
      </div>

      {/* Earth Horizon Backdrop at Bottom */}
      <img
        src="/earth-horizon.jpg"
        alt="Earth horizon from orbit"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 w-full h-[38vh] object-cover object-top [mask-image:linear-gradient(to_bottom,transparent_0%,black_32%,black_100%)]"
      />

      {/* Top Navigation Bar */}
      <header className="relative z-20 w-full max-w-[1360px] mx-auto px-8 pt-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <PlazzaMark className="w-8 h-8" />
          <span className="text-[19px] font-bold tracking-tight text-[#0F172A]">
            Plazza
          </span>
        </Link>

        <nav className="flex items-center gap-7 text-[13px] font-medium text-[#334155]">
          <Link href="/theatre" className="hover:text-[#0F172A] transition-colors">
            Discover
          </Link>
          <Link href="/rankings" className="hover:text-[#0F172A] transition-colors">
            Apps
          </Link>
          <Link href="/rankings" className="hover:text-[#0F172A] transition-colors">
            Websites
          </Link>
          <Link href="/magazines" className="hover:text-[#0F172A] transition-colors">
            Developers
          </Link>
          <Link href="/raise" className="hover:text-[#0F172A] transition-colors">
            Business
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/rankings"
            aria-label="Search"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#334155] hover:bg-white/70 transition-colors"
          >
            <Search className="w-4 h-4" />
          </Link>
          <Link
            href="/auth"
            className="px-4 py-1.5 rounded-full bg-white/85 border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] hover:bg-white transition-colors shadow-xs"
          >
            Sign In
          </Link>
          <Link
            href="/theatre"
            className="px-4 py-1.5 rounded-full bg-[#0F1117] hover:bg-[#1E293B] text-xs font-semibold text-white transition-colors shadow-sm"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Center Hero Content */}
      <div className="relative z-20 px-6 text-center flex flex-col items-center max-w-3xl mx-auto -mt-16">
        <PlazzaMark className="w-14 h-14 mb-4 drop-shadow-[0_12px_24px_rgba(99,102,241,0.32)]" />

        <h1 className="text-5xl lg:text-[58px] font-bold tracking-[-0.03em] text-[#0F172A] leading-[1.08]">
          The{" "}
          <span className="bg-gradient-to-r from-[#2563EB] via-[#6366F1] to-[#9333EA] bg-clip-text text-transparent">
            Plazza
          </span>{" "}
          of the
          <br />
          World&apos;s Best Apps and Websites.
        </h1>

        <p className="mt-4 text-[15px] lg:text-base text-[#475569] leading-relaxed max-w-lg">
          Discover, explore and enjoy the world&apos;s best apps and websites,
          <br />
          all in one place.
        </p>

        {/* Dual CTA Buttons */}
        <div className="mt-6 flex items-center justify-center gap-3.5">
          <Link
            href="/theatre"
            className="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white text-[13px] font-semibold shadow-[0_14px_32px_-8px_rgba(15,23,42,0.45)] transition-colors"
          >
            <span>Explore Plazza</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="/submit"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white/85 hover:bg-white border border-white text-[#0F172A] text-[13px] font-semibold shadow-[0_10px_28px_-8px_rgba(15,23,42,0.14)] transition-colors"
          >
            Advertise with Plazza
          </Link>
        </div>
      </div>

      {/* Bottom Spacer for Arc */}
      <div className="h-[26vh]" />

      {/* Curved Arc of 9 Tilted App Tiles */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {ARC_TILES.map((tile) => (
          <div
            key={tile.id}
            className={`absolute ${tile.posClass} ${
              tile.isCenter ? "w-20 h-20 rounded-[22px]" : "w-14 h-14 rounded-2xl"
            } ${tile.bgClass} flex items-center justify-center shadow-[0_16px_36px_-8px_rgba(15,23,42,0.3)] border border-white/80`}
          >
            {tile.render()}
          </div>
        ))}
      </div>
    </div>
  );
}
