"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart2,
  BookOpen,
  ChevronRight,
  Crown,
  Flame,
  Layers,
  Monitor,
  Play,
  Search,
  Settings2,
  Smartphone,
  Star,
  TrendingUp,
  Trophy,
  Video,
  Zap,
} from "lucide-react";
import { AtlasLogo } from "@/components/AtlasLogo";
import { useAtlas } from "@/components/AtlasProvider";

type FilterKind = "all" | "app" | "website";

interface TrendingCardItem {
  id: string;
  rank: number;
  name: string;
  category: string;
  kind: "app" | "website";
  rating: string;
  reviews: string;
  growth: string;
  variant: "dark" | "ice" | "lavender";
  href: string;
}

const TOP_TRENDING: TrendingCardItem[] = [
  {
    id: "chatgpt",
    rank: 1,
    name: "ChatGPT",
    category: "AI Tools",
    kind: "app",
    rating: "4.9",
    reviews: "(12.4M)",
    growth: "+48%",
    variant: "dark",
    href: "/rankings",
  },
  {
    id: "notion",
    rank: 2,
    name: "Notion",
    category: "Productivity",
    kind: "website",
    rating: "4.8",
    reviews: "(3.9M)",
    growth: "+32%",
    variant: "ice",
    href: "/rankings",
  },
  {
    id: "figma",
    rank: 3,
    name: "Figma",
    category: "Design",
    kind: "website",
    rating: "4.8",
    reviews: "(3.8M)",
    growth: "+29%",
    variant: "lavender",
    href: "/rankings",
  },
];

interface PlatformEntry {
  rank: number;
  name: string;
  growth: string;
  iconKey: string;
  kind: "app" | "website";
}

interface PlatformColumn {
  id: string;
  name: string;
  growth: string;
  headerBg: string;
  entries: PlatformEntry[];
}

const PLATFORM_COLUMNS: PlatformColumn[] = [
  {
    id: "tiktok",
    name: "TikTok",
    growth: "+62%",
    headerBg:
      "linear-gradient(135deg, #0B0F19 0%, #1F122B 58%, #3B0764 100%)",
    entries: [
      { rank: 1, name: "CapCut", growth: "+135%", iconKey: "capcut", kind: "app" },
      { rank: 2, name: "Temu", growth: "+92%", iconKey: "temu", kind: "app" },
      { rank: 3, name: "Runway", growth: "+78%", iconKey: "runway", kind: "website" },
    ],
  },
  {
    id: "youtube",
    name: "YouTube",
    growth: "+41%",
    headerBg:
      "linear-gradient(135deg, #991B1B 0%, #DC2626 55%, #EF4444 100%)",
    entries: [
      { rank: 1, name: "Notion", growth: "+87%", iconKey: "notion", kind: "website" },
      { rank: 2, name: "Figma", growth: "+64%", iconKey: "figma", kind: "website" },
      { rank: 3, name: "ChatGPT", growth: "+52%", iconKey: "chatgpt", kind: "app" },
    ],
  },
  {
    id: "instagram",
    name: "Instagram",
    growth: "+38%",
    headerBg:
      "linear-gradient(135deg, #7C3AED 0%, #DB2777 52%, #F97316 100%)",
    entries: [
      { rank: 1, name: "BeReal", growth: "+76%", iconKey: "bereal", kind: "app" },
      { rank: 2, name: "Canva", growth: "+63%", iconKey: "canva", kind: "website" },
      { rank: 3, name: "Spotify", growth: "+49%", iconKey: "spotify", kind: "app" },
    ],
  },
  {
    id: "x",
    name: "X",
    growth: "+27%",
    headerBg:
      "linear-gradient(135deg, #090D16 0%, #111827 65%, #1E293B 100%)",
    entries: [
      { rank: 1, name: "Grok", growth: "+58%", iconKey: "grok", kind: "app" },
      { rank: 2, name: "Claude", growth: "+44%", iconKey: "claude", kind: "website" },
      { rank: 3, name: "Notion", growth: "+41%", iconKey: "notion", kind: "website" },
    ],
  },
  {
    id: "reddit",
    name: "Reddit",
    growth: "+19%",
    headerBg:
      "linear-gradient(135deg, #C2410C 0%, #EA580C 55%, #F97316 100%)",
    entries: [
      { rank: 1, name: "Steam", growth: "+36%", iconKey: "steam", kind: "app" },
      { rank: 2, name: "Discord", growth: "+28%", iconKey: "discord", kind: "app" },
      { rank: 3, name: "RStudio", growth: "+24%", iconKey: "rstudio", kind: "website" },
    ],
  },
];

function BrandMiniIcon({ iconKey, size = "sm" }: { iconKey: string; size?: "sm" | "lg" }) {
  const box =
    size === "lg"
      ? "w-14 h-14 rounded-2xl shadow-md"
      : "w-6 h-6 rounded-md shadow-xs";

  if (iconKey === "chatgpt") {
    return (
      <div className={`${box} bg-white border border-slate-200 flex items-center justify-center shrink-0`}>
        <svg viewBox="0 0 24 24" className={size === "lg" ? "w-8 h-8" : "w-4 h-4"} fill="none" stroke="#0F172A" strokeWidth="1.8">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3.5a4.5 4.5 0 0 1 4.2 3M19.4 7.8a4.5 4.5 0 0 1-.8 5.2M19.4 16.2a4.5 4.5 0 0 1-5.2 2.2M12 20.5a4.5 4.5 0 0 1-4.2-3M4.6 16.2a4.5 4.5 0 0 1 .8-5.2M4.6 7.8a4.5 4.5 0 0 1 5.2-2.2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }
  if (iconKey === "notion") {
    return (
      <div className={`${box} bg-white border border-slate-200 flex items-center justify-center shrink-0`}>
        <span className={`font-serif font-black text-[#0F172A] leading-none ${size === "lg" ? "text-3xl" : "text-xs"}`}>
          N
        </span>
      </div>
    );
  }
  if (iconKey === "figma") {
    return (
      <div className={`${box} bg-[#111827] flex items-center justify-center shrink-0`}>
        <svg viewBox="0 0 24 24" className={size === "lg" ? "w-8 h-8" : "w-4 h-4"}>
          <rect x="7" y="3" width="5" height="5" rx="2.5" fill="#F24E1E" />
          <rect x="12" y="3" width="5" height="5" rx="2.5" fill="#FF7262" />
          <rect x="7" y="8" width="5" height="5" rx="2.5" fill="#A259FF" />
          <circle cx="14.5" cy="10.5" r="2.5" fill="#1ABCFE" />
          <path d="M7 15.5A2.5 2.5 0 0 1 9.5 13H12v2.5a2.5 2.5 0 0 1-5 0z" fill="#0ACF83" />
        </svg>
      </div>
    );
  }
  if (iconKey === "capcut") {
    return (
      <div className={`${box} bg-[#0F172A] text-white flex items-center justify-center font-bold text-[10px] shrink-0`}>
        ⋈
      </div>
    );
  }
  if (iconKey === "temu") {
    return (
      <div className={`${box} bg-[#F97316] text-white flex items-center justify-center font-extrabold text-[8px] shrink-0`}>
        TEMU
      </div>
    );
  }
  if (iconKey === "runway") {
    return (
      <div className={`${box} bg-[#0B0F19] text-white flex items-center justify-center font-black text-xs shrink-0`}>
        R
      </div>
    );
  }
  if (iconKey === "bereal") {
    return (
      <div className={`${box} bg-[#0B0F19] text-white flex items-center justify-center font-bold text-[7px] shrink-0`}>
        BeR
      </div>
    );
  }
  if (iconKey === "canva") {
    return (
      <div className={`${box} bg-gradient-to-br from-[#06B6D4] to-[#6366F1] text-white flex items-center justify-center font-serif italic font-bold text-[8px] shrink-0`}>
        C
      </div>
    );
  }
  if (iconKey === "spotify") {
    return (
      <div className={`${box} bg-[#1DB954] text-white flex items-center justify-center font-bold text-[11px] shrink-0`}>
        )))
      </div>
    );
  }
  if (iconKey === "grok") {
    return (
      <div className={`${box} bg-[#0F172A] text-white flex items-center justify-center font-black text-[11px] shrink-0`}>
        Ø
      </div>
    );
  }
  if (iconKey === "claude") {
    return (
      <div className={`${box} bg-[#FFF7ED] border border-orange-200 text-[#EA580C] flex items-center justify-center font-bold text-xs shrink-0`}>
        ✳
      </div>
    );
  }
  if (iconKey === "steam") {
    return (
      <div className={`${box} bg-[#1E3A8A] text-white flex items-center justify-center font-bold text-[11px] shrink-0`}>
        ⚙
      </div>
    );
  }
  if (iconKey === "discord") {
    return (
      <div className={`${box} bg-[#5865F2] text-white flex items-center justify-center font-bold text-[10px] shrink-0`}>
        D
      </div>
    );
  }
  return (
    <div className={`${box} bg-[#2563EB] text-white flex items-center justify-center font-bold text-xs shrink-0`}>
      R
    </div>
  );
}

function PlatformHeaderBadge({ id }: { id: string }) {
  if (id === "tiktok") {
    return (
      <div className="w-8 h-8 rounded-xl bg-black/50 border border-white/15 flex items-center justify-center text-white font-black text-sm shrink-0">
        ♪
      </div>
    );
  }
  if (id === "youtube") {
    return (
      <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center shrink-0">
        <Play className="w-4 h-4 fill-[#DC2626] text-[#DC2626] ml-0.5" />
      </div>
    );
  }
  if (id === "instagram") {
    return (
      <div className="w-8 h-8 rounded-xl bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
        <div className="w-4 h-4 rounded-md border-2 border-white flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-white" />
        </div>
      </div>
    );
  }
  if (id === "x") {
    return (
      <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white font-bold text-sm shrink-0">
        𝕏
      </div>
    );
  }
  return (
    <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-[#EA580C] font-black text-sm shrink-0">
      ◉
    </div>
  );
}

export default function TrendingPage() {
  const { currentUser } = useAtlas();
  const [filter, setFilter] = useState<FilterKind>("all");
  const trendingNowRef = useRef<HTMLElement | null>(null);

  const visibleTopCards = useMemo(() => {
    if (filter === "all") return TOP_TRENDING;
    return TOP_TRENDING.filter((item) => item.kind === filter);
  }, [filter]);

  return (
    <div className="min-h-screen bg-[#F5F7FC] text-[#0F172A] pb-28">
      {/* Top Bar matching reference 1:1 */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#E2E8F0]/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 lg:gap-8">
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <AtlasLogo size="sm" />
              <span className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                Plazza
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1.5">
              <Link
                href="/theatre"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-semibold text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors"
              >
                <Video className="w-4 h-4" />
                <span>Theatre</span>
              </Link>
              <Link
                href="/trending"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white shadow-[0_6px_16px_-4px_rgba(37,99,235,0.45)]"
              >
                <Zap className="w-3.5 h-3.5 fill-white" />
                <span>Trending</span>
              </Link>
              <Link
                href="/rankings"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-semibold text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors"
              >
                <Trophy className="w-4 h-4" />
                <span>Rankings</span>
              </Link>
              <Link
                href="/magazines"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-semibold text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>Magazines</span>
              </Link>
              <Link
                href="/raise"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-semibold text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors"
              >
                <BarChart2 className="w-4 h-4" />
                <span>Raise</span>
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/rankings"
              aria-label="Search trending"
              className="w-9 h-9 rounded-full bg-[#F8FAFD] hover:bg-[#F1F5F9] border border-[#E2E8F0] flex items-center justify-center text-[#475569] transition-colors"
            >
              <Search className="w-4 h-4" />
            </Link>
            {currentUser ? (
              <Link
                href="/profile"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F172A] text-white text-xs font-bold"
              >
                <span>{currentUser.avatarInitials}</span>
                <span className="hidden sm:inline">{currentUser.displayName}</span>
              </Link>
            ) : (
              <>
                <Link
                  href="/auth"
                  className="px-4 py-1.5 rounded-full bg-white hover:bg-[#F8FAFD] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth"
                  className="px-4 py-1.5 rounded-full bg-[#0B1426] hover:bg-[#1E293B] text-white text-xs font-semibold shadow-sm transition-colors"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1380px] mx-auto px-4 sm:px-6 pt-5 space-y-7">
        {/* HERO BANNER */}
        <section className="relative overflow-hidden rounded-[28px] bg-white border border-[#E2E8F0]/90 shadow-[0_20px_56px_-18px_rgba(15,23,42,0.12)] min-h-[340px] lg:min-h-[360px]">
          {/* Right HQ Building Image */}
          <div className="absolute inset-y-0 right-0 w-full lg:w-[66%] pointer-events-none">
            <img
              src="/trending-hq.jpg?v=2"
              alt="Plazza Headquarters"
              className="w-full h-full object-cover object-center"
            />
            {/* Smooth left white fade so headline is crisp */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, #FFFFFF 0%, rgba(255,255,255,0.96) 24%, rgba(255,255,255,0.72) 44%, rgba(255,255,255,0.06) 72%, rgba(255,255,255,0) 100%)",
              }}
            />
            {/* Mobile top-to-bottom readability fade */}
            <div
              className="absolute inset-0 lg:hidden"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.88) 58%, rgba(255,255,255,0.35) 100%)",
              }}
            />
          </div>

          {/* Translucent Blue Liquid Wave Ribbon */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            <defs>
              <linearGradient id="trendingWave" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#DBEAFE" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.48" />
              </linearGradient>
            </defs>
            <path
              d="M-40,390 C260,340 460,110 760,250 C1020,370 1240,260 1480,120 L1480,430 L-40,430 Z"
              fill="url(#trendingWave)"
            />
          </svg>

          {/* Left Hero Copy */}
          <div className="relative z-10 max-w-xl p-6 sm:p-9 lg:p-11 flex flex-col justify-between gap-6">
            <div className="space-y-3.5">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#1D4ED8]">
                <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
                <span>LIVE TRENDS</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-[#0F172A] leading-[1.04]">
                The Internet&apos;s
                <br />
                Trending <span className="text-[#2563EB]">Now.</span>
              </h1>

              <p className="text-sm sm:text-base text-[#475569] max-w-md leading-relaxed">
                Discover what&apos;s trending across TikTok, YouTube, Instagram, X and Reddit — all in one place.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    trendingNowRef.current?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-[0_10px_24px_-6px_rgba(37,99,235,0.55)] transition-all cursor-pointer"
                >
                  <span>Explore Trending</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  href="/theatre"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#F8FAFD] border border-[#E2E8F0] text-[#0F172A] text-sm font-semibold shadow-xs transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-[#0F172A]" />
                  <span>Watch Live Trends</span>
                </Link>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[
                    "bg-[#1E293B]",
                    "bg-[#2563EB]",
                    "bg-[#7C3AED]",
                    "bg-[#059669]",
                    "bg-[#0F172A]",
                  ].map((bg, idx) => (
                    <span
                      key={idx}
                      className={`w-7 h-7 rounded-full ${bg} border-2 border-white flex items-center justify-center text-[10px] font-bold text-white shadow-xs`}
                    >
                      {["AL", "MK", "SR", "JD", "OL"][idx]}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-[#475569]">
                  <strong className="font-bold text-[#0F172A]">1.2M+</strong> people tracking trends live
                </p>
              </div>
            </div>
          </div>

          {/* Floating Bottom-Right Live Activity Glass Card */}
          <div className="hidden sm:block absolute bottom-5 right-5 z-10 rounded-2xl bg-[#0B1426]/82 backdrop-blur-xl border border-white/20 px-4 py-3 text-white shadow-2xl min-w-[195px]">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-white/90">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
              <span>Live Activity</span>
            </div>
            <div className="mt-1 flex items-end justify-between gap-3">
              <span className="text-2xl font-extrabold tracking-tight leading-none">
                128,430
              </span>
              <div className="flex items-end gap-0.5 h-4">
                <span className="w-1 h-2 rounded-xs bg-white/40" />
                <span className="w-1 h-3 rounded-xs bg-white/65" />
                <span className="w-1 h-4 rounded-xs bg-[#38BDF8]" />
              </div>
            </div>
            <div className="text-xs text-slate-300 mt-1">
              mentions across platforms
            </div>
          </div>
        </section>

        {/* TRENDING NOW SECTION */}
        <section ref={trendingNowRef} className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <Flame className="w-6 h-6 text-[#F97316] fill-[#F97316]" />
                <h2 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">
                  Trending Now
                </h2>
              </div>

              <div className="flex items-center gap-1.5">
                {(
                  [
                    { id: "all", label: "All", icon: null },
                    { id: "app", label: "Apps", icon: Smartphone },
                    { id: "website", label: "Websites", icon: Monitor },
                  ] as const
                ).map((pill) => {
                  const Icon = pill.icon;
                  const active = filter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setFilter(pill.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        active
                          ? "bg-[#2563EB] text-white shadow-sm"
                          : "bg-white text-[#475569] border border-[#E2E8F0] hover:text-[#0F172A]"
                      }`}
                    >
                      {Icon && <Icon className="w-3.5 h-3.5" />}
                      <span>{pill.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleTopCards.map((item) => {
              const isDark = item.variant === "dark";
              const isLavender = item.variant === "lavender";
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`group relative overflow-hidden rounded-2xl p-4 border transition-all duration-200 hover:-translate-y-0.5 ${
                    isDark
                      ? "bg-gradient-to-br from-[#0B1220] via-[#13294B] to-[#0F172A] text-white border-[#1E293B] shadow-[0_14px_32px_-10px_rgba(15,23,42,0.45)]"
                      : isLavender
                      ? "bg-gradient-to-br from-white via-[#F5F3FF] to-[#EDE9FE] text-[#0F172A] border-[#E2E8F0] shadow-xs"
                      : "bg-gradient-to-br from-white via-[#F0F7FF] to-[#E0F2FE] text-[#0F172A] border-[#E2E8F0] shadow-xs"
                  }`}
                >
                  {/* Top Rank Badge */}
                  <div className="relative z-10 mb-3">
                    {item.rank === 1 ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-[#0F172A] text-xs font-extrabold shadow-xs">
                        <Crown className="w-3 h-3" />
                        <span>#1 Trending</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[#475569] text-xs font-bold">
                        <Settings2 className="w-3 h-3 text-[#6366F1]" />
                        <span>#{item.rank}</span>
                      </span>
                    )}
                  </div>

                  {/* Card Body: Left App Info + Right Angled Device Mockup */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <BrandMiniIcon iconKey={item.id} size="lg" />
                      <div className="min-w-0">
                        <h3 className="text-lg font-extrabold leading-tight truncate">
                          {item.name}
                        </h3>
                        <p
                          className={`text-xs ${
                            isDark ? "text-slate-300" : "text-[#64748B]"
                          }`}
                        >
                          {item.category}
                        </p>
                        <div className="flex items-center gap-1 text-xs mt-1">
                          <Star className="w-3.5 h-3.5 fill-[#FACC15] text-[#FACC15]" />
                          <span className="font-bold">{item.rating}</span>
                          <span
                            className={isDark ? "text-slate-400" : "text-[#64748B]"}
                          >
                            {item.reviews}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Angled Mini Mockup + Growth Pill */}
                    <div className="relative shrink-0 w-20 h-20 flex items-end justify-end">
                      <div
                        className={`w-16 h-20 rounded-xl border p-1.5 transform rotate-[-6deg] translate-y-2 shadow-lg ${
                          isDark || isLavender
                            ? "bg-[#0F172A] border-white/15 text-white/80"
                            : "bg-white border-slate-200 text-slate-600"
                        }`}
                      >
                        <div className="text-[7px] font-bold truncate mb-1">
                          {item.name}
                        </div>
                        <div className="space-y-1">
                          <div className="h-1.5 w-10 rounded-full bg-current opacity-20" />
                          <div className="h-1.5 w-8 rounded-full bg-current opacity-15" />
                          <div className="h-5 w-full rounded-md bg-blue-500/20" />
                        </div>
                      </div>
                      <span className="relative z-10 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#16A34A] text-white text-xs font-extrabold shadow-md">
                        <TrendingUp className="w-3 h-3" />
                        <span>{item.growth}</span>
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}

            {/* Card 4: Trend Pulse */}
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 shadow-xs flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-sm font-bold text-[#0F172A]">
                <TrendingUp className="w-4 h-4 text-[#2563EB]" />
                <span>Trend Pulse</span>
              </div>

              <div className="flex items-end justify-between gap-3 mt-3">
                <div>
                  <div className="text-3xl font-extrabold text-[#16A34A] tracking-tight leading-none">
                    +24.8%
                  </div>
                  <div className="text-xs text-[#64748B] mt-1.5">
                    Overall trending growth (7D)
                  </div>
                </div>

                <svg viewBox="0 0 90 46" className="w-24 h-12 shrink-0" aria-hidden="true">
                  <defs>
                    <linearGradient id="pulseFill" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M2,40 C16,38 22,28 36,30 C48,32 54,18 68,20 C76,21 82,10 88,5 L88,46 L2,46 Z"
                    fill="url(#pulseFill)"
                  />
                  <path
                    d="M2,40 C16,38 22,28 36,30 C48,32 54,18 68,20 C76,21 82,10 88,5"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* TRENDING BY PLATFORM SECTION */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-baseline gap-3">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#2563EB]" />
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A]">
                  Trending by Platform
                </h2>
              </div>
              <span className="text-xs sm:text-sm text-[#64748B]">
                See what&apos;s trending on each major social platform right now.
              </span>
            </div>

            <Link
              href="/rankings"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0F172A] hover:text-[#2563EB] transition-colors"
            >
              <span>View All Platforms</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {PLATFORM_COLUMNS.map((col) => {
              const filteredEntries =
                filter === "all"
                  ? col.entries
                  : col.entries.filter((e) => e.kind === filter);
              const entriesToShow =
                filteredEntries.length > 0 ? filteredEntries : col.entries;

              return (
                <div
                  key={col.id}
                  className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden shadow-xs hover:shadow-md transition-shadow"
                >
                  {/* Branded Platform Header */}
                  <div
                    style={{ background: col.headerBg }}
                    className="p-3.5 text-white relative overflow-hidden"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <PlatformHeaderBadge id={col.id} />
                        <div>
                          <div className="text-sm font-extrabold leading-tight">
                            {col.name}
                          </div>
                          <div className="flex items-center gap-1 text-xs mt-0.5">
                            <span className="text-[#4ADE80] font-bold">
                              ↗ {col.growth}
                            </span>
                            <span className="text-white/75">(7D mentions)</span>
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-white/75 shrink-0" />
                    </div>
                  </div>

                  {/* Top 3 Ranked Apps */}
                  <div className="divide-y divide-[#F1F5F9] px-3.5 py-1.5">
                    {entriesToShow.map((entry) => (
                      <Link
                        key={entry.name}
                        href="/rankings"
                        className="flex items-center justify-between gap-2 py-2.5 hover:bg-[#F8FAFD] -mx-2 px-2 rounded-lg transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-4 text-xs font-bold text-[#94A3B8] shrink-0">
                            {entry.rank}
                          </span>
                          <BrandMiniIcon iconKey={entry.iconKey} size="sm" />
                          <span className="text-xs font-bold text-[#0F172A] truncate">
                            {entry.name}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-0.5 text-xs font-extrabold text-[#16A34A] shrink-0">
                          <span>↗</span>
                          <span>{entry.growth}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
