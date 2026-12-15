"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Bell,
  Globe,
  Smartphone,
  Monitor,
  Crown,
  Star,
  TrendingUp,
  BarChart3,
  Sparkles,
  Trophy,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ChevronDown,
  Layers,
} from "lucide-react";
import { useAtlas } from "@/components/AtlasProvider";
import { RANKED_CATALOG } from "@/lib/rankings-catalog";

type TypeFilter = "all" | "app" | "website";
type Timeframe = "24H" | "7D" | "30D" | "All Time";
type ListTab = "top-100" | "trending" | "fastest" | "most-rated" | "new-rising";

function BrandGlyph({
  iconKey,
  size = "sm",
}: {
  iconKey: string;
  size?: "sm" | "md" | "lg";
}) {
  const cls =
    size === "lg" ? "w-11 h-11" : size === "md" ? "w-9 h-9" : "w-6 h-6";

  switch (iconKey) {
    case "chatgpt":
      return (
        <svg viewBox="0 0 24 24" className={`${cls} text-[#111827]`} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 3.2c2.1 0 3.9 1.3 4.6 3.1a4.8 4.8 0 0 1 3.7 4.7c0 1.4-.6 2.7-1.6 3.6a4.8 4.8 0 0 1-2.1 6.1 4.8 4.8 0 0 1-5.8-.7 4.8 4.8 0 0 1-6-1.9 4.8 4.8 0 0 1 1-5.9A4.8 4.8 0 0 1 7.4 6.3 4.8 4.8 0 0 1 12 3.2Z" />
          <path d="M9.5 8.5 14.5 11.4v5.7M14.5 8.5 9.5 11.4v5.7M7 12.8l5-2.9 5 2.9" strokeWidth="1.35" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className={`${cls} text-white`} fill="currentColor">
          <path d="M9.5 7.5v9l7.5-4.5-7.5-4.5Z" />
        </svg>
      );
    case "spotify":
      return (
        <svg viewBox="0 0 24 24" className={`${cls} text-[#0B0F17]`} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
          <path d="M6.5 9.2c3.8-1 7.9-.7 11.2.9" />
          <path d="M7.6 12.6c3.1-.8 6.4-.5 9.1.8" />
          <path d="M8.8 15.8c2.3-.5 4.8-.3 6.9.7" />
        </svg>
      );
    case "notion":
      return (
        <span className="font-serif font-extrabold text-[#111827] text-base leading-none">
          N
        </span>
      );
    case "canva":
      return (
        <span className="font-serif italic font-bold text-white text-[11px] leading-none">
          Canva
        </span>
      );
    case "duolingo":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
          <circle cx="8.5" cy="11" r="2.8" fill="#fff" />
          <circle cx="15.5" cy="11" r="2.8" fill="#fff" />
          <circle cx="8.8" cy="11.2" r="1.3" fill="#1E293B" />
          <circle cx="15.2" cy="11.2" r="1.3" fill="#1E293B" />
          <path d="M10.5 14.2 12 16l1.5-1.8h-3Z" fill="#FBBF24" />
        </svg>
      );
    case "gdrive":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6">
          <path d="M12 4 5.2 15.8h4.5L14.2 8 12 4Z" fill="#34A853" />
          <path d="M12 4l6.8 11.8h-4.5L9.8 8 12 4Z" fill="#FBBC04" />
          <path d="M5.2 15.8 7.5 19.6h9l2.3-3.8H5.2Z" fill="#4285F4" />
        </svg>
      );
    case "discord":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
          <path d="M18.9 6.6a14.4 14.4 0 0 0-3.6-1.1l-.5 1a13 13 0 0 0-5.6 0l-.5-1A14.4 14.4 0 0 0 5.1 6.6C2.8 10 2.2 13.3 2.5 16.5a14.6 14.6 0 0 0 4.4 2.2l.9-1.5a9.4 9.4 0 0 1-1.5-.7l.4-.3a10.4 10.4 0 0 0 10.6 0l.4.3a9.4 9.4 0 0 1-1.5.7l.9 1.5a14.6 14.6 0 0 0 4.4-2.2c.4-3.7-.6-7-2.6-9.9ZM9.5 14.5c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Zm5 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
          <path d="M15.5 4c.4 2.1 1.7 3.5 3.8 3.8v2.6a6.4 6.4 0 0 1-3.8-1.2v5.4a5.1 5.1 0 1 1-5.1-5.1c.4 0 .8 0 1.1.1v2.7a2.5 2.5 0 1 0 1.6 2.3V4h2.4Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="4" y="4" width="16" height="16" rx="5" />
          <circle cx="12" cy="12" r="3.6" />
          <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "capcut":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#111827]" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
          <path d="M5 7h10l4 5-4 5H5l4-5-4-5Z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 4a8 8 0 0 0-6.9 12l-1.1 4 4.1-1A8 8 0 1 0 12 4Z" />
        </svg>
      );
    case "netflix":
      return (
        <span className="font-sans font-black text-[#E50914] text-lg leading-none">
          N
        </span>
      );
    case "figma":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <circle cx="14.5" cy="12" r="2.6" fill="#1ABCFE" />
          <path d="M9.5 4.2h2.6v5.2H9.5a2.6 2.6 0 1 1 0-5.2Z" fill="#F24E1E" />
          <path d="M12.1 4.2h2.6a2.6 2.6 0 1 1 0 5.2h-2.6V4.2Z" fill="#FF7262" />
          <path d="M9.5 9.4h2.6v5.2H9.5a2.6 2.6 0 1 1 0-5.2Z" fill="#A259FF" />
          <path d="M9.5 14.6h2.6v2.6a2.6 2.6 0 1 1-2.6-2.6Z" fill="#0ACF83" />
        </svg>
      );
    case "m365":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5">
          <path d="M6 7.5 12 4l6 3.5v9L12 20l-6-3.5v-9Z" fill="none" stroke="#4F46E5" strokeWidth="2.4" />
        </svg>
      );
    case "steam":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="15" cy="9" r="3" />
          <circle cx="8.5" cy="15.5" r="2.2" />
          <path d="m10.2 14 2.8-3" />
        </svg>
      );
    case "reddit":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
          <circle cx="12" cy="13.5" r="5.5" />
          <circle cx="9.8" cy="13" r="1" fill="#FF4500" />
          <circle cx="14.2" cy="13" r="1" fill="#FF4500" />
        </svg>
      );
    case "x":
      return (
        <span className="font-sans font-bold text-white text-base leading-none">
          𝕏
        </span>
      );
    default:
      return (
        <span className="font-bold text-white text-sm tracking-tight leading-none">
          {iconKey}
        </span>
      );
  }
}

function CardAreaSpark({
  color,
  id,
}: {
  color: string;
  id: string;
}) {
  const gradId = `spark-${id}`;
  return (
    <svg
      viewBox="0 0 92 42"
      preserveAspectRatio="none"
      className="pointer-events-none select-none absolute right-0 bottom-0 w-[84px] h-[36px] sm:w-[92px] sm:h-[40px]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.38" />
          <stop offset="100%" stopColor={color} stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <path
        d="M2,38 C16,35 28,24 42,27 C55,29 69,16 92,4 L92,42 L2,42 Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M2,38 C16,35 28,24 42,27 C55,29 69,16 92,4"
        fill="none"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function RankingsPage() {
  const { currentUser } = useAtlas();
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [timeframe, setTimeframe] = useState<Timeframe>("7D");
  const [activeTab, setActiveTab] = useState<ListTab>("top-100");
  const [searchQuery, setSearchQuery] = useState("");
  const [pageIdx, setPageIdx] = useState(0);

  const initials = currentUser?.avatarInitials || "OL";

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(new Set(RANKED_CATALOG.map((item) => item.category))).sort(),
    ],
    []
  );

  const filteredList = useMemo(() => {
    let items = [...RANKED_CATALOG];

    if (typeFilter !== "all") {
      items = items.filter((item) => item.type === typeFilter);
    }

    if (categoryFilter !== "All") {
      items = items.filter((item) => item.category === categoryFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      );
    }

    if (activeTab === "fastest") {
      items.sort((a, b) => b.growthPct - a.growthPct);
    } else if (activeTab === "most-rated") {
      items.sort((a, b) => b.reviewCount - a.reviewCount);
    } else if (activeTab === "trending") {
      items.sort((a, b) => b.growthPct * 0.7 + b.rating - (a.growthPct * 0.7 + a.rating));
    } else if (activeTab === "new-rising") {
      items.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || b.growthPct - a.growthPct);
    } else {
      items.sort((a, b) => a.rank - b.rank);
    }

    return items.map((item, idx) => ({
      ...item,
      displayRank: idx + 1,
    }));
  }, [typeFilter, categoryFilter, activeTab, searchQuery]);

  const podiumItems = filteredList.slice(0, 3);
  const gridSource = filteredList.slice(3);
  const pageSize = 97;
  const totalPages = Math.max(1, Math.ceil(gridSource.length / pageSize));
  const safePage = Math.min(pageIdx, totalPages - 1);
  const gridItems = gridSource.slice(safePage * pageSize, (safePage + 1) * pageSize);

  const podium2 = podiumItems[1];
  const podium1 = podiumItems[0];
  const podium3 = podiumItems[2];

  const growthMultiplier =
    timeframe === "24H"
      ? 0.4
      : timeframe === "7D"
      ? 1
      : timeframe === "30D"
      ? 2.2
      : 4.1;
  const platformGrowth = (12.4 * growthMultiplier).toFixed(1);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-[#F4F7FD] via-[#EEF3FB] to-[#F7F9FE] text-[#0F172A]">
      {/* Background Earth Horizon & Curved Atmospheric Arcs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden"
      >
        <img
          src="/earth-horizon.jpg"
          alt=""
          className="absolute left-[54%] -translate-x-1/2 top-[30px] w-[1100px] max-w-none h-[460px] object-cover object-top opacity-45 mix-blend-multiply [mask-image:radial-gradient(ellipse_62%_68%_at_52%_55%,black_25%,transparent_80%)]"
        />
        <div className="absolute -top-44 left-1/2 -translate-x-1/2 w-[1500px] h-[540px] rounded-[100%] border border-white/80 bg-gradient-to-b from-white/75 via-white/30 to-transparent" />
        <div className="absolute -bottom-24 -left-40 w-[520px] h-[360px] rounded-full bg-[#38BDF8]/18 blur-3xl" />
        <div className="absolute -bottom-24 -right-40 w-[520px] h-[360px] rounded-full bg-[#6366F1]/18 blur-3xl" />
      </div>

      {/* Bottom Corner Ambient Waves */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 h-40 bg-[radial-gradient(ellipse_40%_70%_at_10%_100%,rgba(59,130,246,0.16),transparent),radial-gradient(ellipse_40%_70%_at_90%_100%,rgba(168,85,247,0.16),transparent)] z-0"
      />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-12 pt-4 pb-28">
        {/* Top Desktop Navigation Header */}
        <header className="flex items-center justify-between gap-4 pb-5">
          <div className="flex items-center gap-7">
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <svg
                viewBox="0 0 36 32"
                className="w-6 h-5 text-[#0F172A]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18 1 2 30h6.2L18 11.8 27.8 30H34L18 1Z" />
                <path d="M18 17.5 14.3 24l3.7 4.2 3.7-4.2-3.7-6.5Z" />
              </svg>
              <span className="font-semibold tracking-[0.34em] text-sm text-[#0F172A]">
                PLAZZA
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1.5 text-[13px] font-medium text-[#475569]">
              <Link
                href="/theatre"
                className="px-3.5 py-1.5 rounded-full hover:text-[#0F172A] hover:bg-white/60 transition-colors"
              >
                Theatre
              </Link>
              <Link
                href="/rankings"
                className="px-4 py-1.5 rounded-full bg-[#0A66FF] text-white font-semibold shadow-[0_6px_18px_-4px_rgba(10,102,255,0.45)]"
              >
                Rankings
              </Link>
              <Link
                href="/magazines"
                className="px-3.5 py-1.5 rounded-full hover:text-[#0F172A] hover:bg-white/60 transition-colors"
              >
                Magazines
              </Link>
              <Link
                href="/raise"
                className="px-3.5 py-1.5 rounded-full hover:text-[#0F172A] hover:bg-white/60 transition-colors"
              >
                Raise
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="relative hidden sm:block w-64 md:w-72">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPageIdx(0);
                }}
                placeholder={
                categoryFilter === "All"
                  ? "Search apps, websites and more..."
                  : `Search in ${categoryFilter}...`
              }
                className="w-full pl-9 pr-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-white text-xs text-[#0F172A] placeholder:text-[#64748B] shadow-[0_4px_16px_-4px_rgba(15,23,42,0.06)] focus:outline-none focus:bg-white transition-colors"
              />
            </div>

            <button
              type="button"
              aria-label="Notifications"
              className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/85 border border-white flex items-center justify-center text-[#334155] hover:bg-white shadow-xs transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-2 sm:top-2 sm:right-2.5 w-1.5 h-1.5 rounded-full bg-[#0A66FF]" />
            </button>

            <Link
              href={currentUser ? "/profile" : "/auth"}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#0F172A] text-white text-[11px] sm:text-xs font-bold flex items-center justify-center shadow-sm hover:opacity-90 transition-opacity"
            >
              {initials}
            </Link>
          </div>
        </header>

        {/* Mobile Search Bar */}
        <div className="sm:hidden mb-3.5">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPageIdx(0);
              }}
              placeholder={
                categoryFilter === "All"
                  ? "Search apps, websites and more..."
                  : `Search in ${categoryFilter}...`
              }
              className="w-full pl-9 pr-4 py-2.5 rounded-full bg-white/88 border border-white text-xs text-[#0F172A] placeholder:text-[#64748B] shadow-[0_4px_16px_-4px_rgba(15,23,42,0.07)] focus:outline-none focus:bg-white"
            />
          </div>
        </div>

        {/* Hero Section: Title + Growth Card */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-3.5 md:gap-5 pt-1 md:pt-2">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[10px] sm:text-[11px] font-bold tracking-[0.14em] uppercase text-[#0A66FF] mb-1">
                GLOBAL RANKINGS
              </div>
              <h1 className="text-3xl sm:text-[46px] font-extrabold tracking-tight leading-none text-[#0F172A]">
                Top <span className="text-[#0A66FF]">100</span>
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-[#475569] max-w-md leading-snug">
                The world&apos;s top apps and websites, ranked by real users,
                growth and impact.
              </p>
            </div>

            {/* Compact Mobile Growth Pill */}
            <div className="md:hidden shrink-0 inline-flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/88 border border-white shadow-[0_8px_22px_-8px_rgba(15,23,42,0.1)]">
              <div>
                <div className="text-sm font-extrabold text-[#0F172A] leading-none">
                  +{platformGrowth}%
                </div>
                <div className="text-[10px] text-[#64748B] mt-0.5">
                  Growth ({timeframe})
                </div>
              </div>
              <svg viewBox="0 0 36 18" className="w-8 h-4" aria-hidden="true">
                <path
                  d="M2,15 C9,13 14,10 19,11 C24,12 29,7 34,2"
                  fill="none"
                  stroke="#22C55E"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* Desktop Floating Growth Stat Card */}
          <div className="hidden md:inline-flex self-start items-center gap-4 px-4 py-3 rounded-2xl bg-white/85 backdrop-blur-md border border-white shadow-[0_10px_28px_-8px_rgba(15,23,42,0.1)]">
            <div className="w-7 h-7 rounded-full bg-[#F1F5F9] flex items-center justify-center text-[#0F172A]">
              <ArrowUpRight className="w-4 h-4" />
            </div>
            <div>
              <div className="text-lg font-extrabold text-[#0F172A] leading-none">
                +{platformGrowth}%
              </div>
              <div className="text-[11px] text-[#64748B] mt-1">
                Platform growth ({timeframe})
              </div>
            </div>
            <svg viewBox="0 0 48 22" className="w-12 h-6" aria-hidden="true">
              <path
                d="M2,18 C12,16 18,12 25,13 C32,14 38,8 46,3"
                fill="none"
                stroke="#22C55E"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Filter Row: All/Apps/Websites + Timeframe Segmented Pill */}
        <div
          data-no-page-swipe="true"
          className="mt-4 md:mt-5 flex flex-wrap items-center justify-between gap-2.5"
        >
          <div className="flex items-center gap-1.5 sm:gap-2">
            {(
              [
                { id: "all", label: "All", icon: Globe },
                { id: "app", label: "Apps", icon: Smartphone },
                { id: "website", label: "Websites", icon: Monitor },
              ] as const
            ).map((btn) => {
              const Icon = btn.icon;
              const active = typeFilter === btn.id;
              return (
                <button
                  key={btn.id}
                  onClick={() => {
                    setTypeFilter(btn.id);
                    setPageIdx(0);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#0A66FF] text-white shadow-[0_6px_16px_-4px_rgba(10,102,255,0.45)]"
                      : "bg-white/85 border border-white text-[#334155] hover:bg-white shadow-xs"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{btn.label}</span>
                </button>
              );
            })}

            {/* Category Search Selector */}
            <div className="relative">
              <Layers className="w-3.5 h-3.5 text-[#0A66FF] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setPageIdx(0);
                }}
                aria-label="Choose category to search in"
                className={`appearance-none pl-8 pr-7 py-1.5 sm:py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer focus:outline-none ${
                  categoryFilter !== "All"
                    ? "bg-[#E8F0FE] border-[#0A66FF]/35 text-[#0A66FF]"
                    : "bg-white/85 border-white text-[#334155] hover:bg-white shadow-xs"
                }`}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === "All" ? "All Categories" : cat}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#64748B] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <div className="inline-flex items-center p-0.5 sm:p-1 rounded-full bg-white/80 backdrop-blur-md border border-white shadow-xs">
            {(["24H", "7D", "30D", "All Time"] as Timeframe[]).map((tf) => {
              const active = timeframe === tf;
              return (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#0A66FF] text-white shadow-xs"
                      : "text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  {tf}
                </button>
              );
            })}
          </div>
        </div>

        {/* MOBILE PODIUM: Smooth Horizontal Snap Carousel (#1 -> #2 -> #3) */}
        {podiumItems.length > 0 && (
          <section
            data-no-page-swipe="true"
            className="md:hidden mt-4 flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-2"
          >
            {podiumItems.map((item) => {
              const isFirst = item.displayRank === 1;
              const isThird = item.displayRank === 3;
              return (
                <Link
                  key={item.slug}
                  href={`/product/${item.slug}`}
                  className={`snap-center shrink-0 w-[82vw] max-w-[320px] relative overflow-hidden rounded-[24px] p-5 transition-transform duration-150 active:scale-[0.98] ${
                    isFirst
                      ? "bg-gradient-to-br from-[#1D4ED8] via-[#0A66FF] to-[#0284C7] text-white shadow-[0_18px_42px_-12px_rgba(10,102,255,0.5)]"
                      : "bg-white/92 border border-white text-[#0F172A] shadow-[0_12px_30px_-12px_rgba(15,23,42,0.14)]"
                  }`}
                >
                  {isFirst ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-8 -top-8 w-44 h-44 rounded-full bg-[#38BDF8]/30 blur-2xl"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute right-0 inset-y-0 w-1/2 ${
                        isThird
                          ? "bg-[radial-gradient(ellipse_at_85%_55%,rgba(196,181,253,0.4),transparent_70%)]"
                          : "bg-[radial-gradient(ellipse_at_85%_55%,rgba(147,197,253,0.35),transparent_70%)]"
                      }`}
                    />
                  )}
                  <div className="relative flex items-center gap-4">
                    <div className="flex flex-col items-start gap-2.5 shrink-0">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                          isFirst
                            ? "bg-[#FACC15] text-[#0F172A]"
                            : isThird
                            ? "bg-[#FED7AA] text-[#9A3412]"
                            : "bg-[#E2E8F0] text-[#334155]"
                        }`}
                      >
                        <Crown className="w-3 h-3" />#{item.displayRank}
                      </span>
                      <div
                        className={`w-16 h-16 rounded-2xl ${item.badgeBg} flex items-center justify-center shadow-md`}
                      >
                        <BrandGlyph iconKey={item.iconKey} size="lg" />
                      </div>
                    </div>
                    <div className="min-w-0 pt-5">
                      <h2
                        className={`text-lg font-bold truncate ${
                          isFirst ? "text-white" : "text-[#0F172A]"
                        }`}
                      >
                        {item.name}
                      </h2>
                      <span
                        className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                          isFirst
                            ? "bg-white/20 text-white"
                            : "bg-[#F1F5F9] text-[#475569]"
                        }`}
                      >
                        {item.category}
                      </span>
                      <div className="mt-2.5 flex items-center gap-2 text-xs">
                        <span
                          className={`inline-flex items-center gap-1 font-bold ${
                            isFirst ? "text-white" : "text-[#0F172A]"
                          }`}
                        >
                          <Star className="w-3.5 h-3.5 fill-[#FACC15] text-[#FACC15]" />
                          {item.rating.toFixed(1)}
                        </span>
                        <span
                          className={
                            isFirst ? "text-white/85" : "text-[#64748B]"
                          }
                        >
                          {item.reviewsLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </section>
        )}

        {/* DESKTOP Championship Podium: #2 | #1 (Elevated Blue Wave) | #3 */}
        {podiumItems.length > 0 && (
          <section className="hidden md:grid mt-6 grid-cols-3 gap-5 items-end">
            {/* #2 Card */}
            {podium2 && (
              <Link
                href={`/product/${podium2.slug}`}
                className="order-2 md:order-1 relative overflow-hidden rounded-[26px] bg-white/95 border border-white px-5 py-4 shadow-[0_16px_40px_-14px_rgba(30,64,175,0.16)] hover:-translate-y-0.5 transition-transform duration-200 will-change-transform"
              >
                <svg
                  viewBox="0 0 320 140"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  <path
                    d="M140,140 C190,110 215,50 320,10 L320,140 Z"
                    fill="rgba(191,219,254,0.38)"
                  />
                  <path
                    d="M175,140 C225,115 245,65 320,45 L320,140 Z"
                    fill="rgba(147,197,253,0.32)"
                  />
                </svg>
                <div className="relative flex items-center gap-4">
                  <div className="flex flex-col items-start gap-2.5 shrink-0">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E2E8F0] text-[#334155] text-[11px] font-bold">
                      <Crown className="w-3 h-3" />#{podium2.displayRank}
                    </span>
                    <div
                      className={`w-16 h-16 rounded-2xl ${podium2.badgeBg} flex items-center justify-center shadow-md`}
                    >
                      <BrandGlyph iconKey={podium2.iconKey} size="lg" />
                    </div>
                  </div>
                  <div className="min-w-0 pt-5">
                    <h2 className="text-lg font-bold text-[#0F172A] truncate">
                      {podium2.name}
                    </h2>
                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#F1F5F9] text-[#475569] text-[11px] font-medium">
                      {podium2.category}
                    </span>
                    <div className="mt-2.5 flex items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 font-bold text-[#0F172A]">
                        <Star className="w-3.5 h-3.5 fill-[#FACC15] text-[#FACC15]" />
                        {podium2.rating.toFixed(1)}
                      </span>
                      <span className="text-[#64748B]">
                        {podium2.reviewsLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {/* #1 Elevated Royal Blue Wave Card */}
            {podium1 && (
              <Link
                href={`/product/${podium1.slug}`}
                className="order-1 md:order-2 relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1D4ED8] via-[#0A66FF] to-[#0284C7] px-6 py-5 md:py-6 text-white shadow-[0_24px_56px_-12px_rgba(10,102,255,0.52)] hover:-translate-y-1 transition-transform duration-200 will-change-transform md:-mt-4"
              >
                {/* Luminous Cyan Swirl Wave Overlay */}
                <svg
                  viewBox="0 0 360 160"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  <path
                    d="M150,160 C215,120 240,45 360,5 L360,160 Z"
                    fill="rgba(56,189,248,0.28)"
                  />
                  <path
                    d="M195,160 C250,125 270,70 360,48 L360,160 Z"
                    fill="rgba(125,211,252,0.22)"
                  />
                </svg>

                <div className="relative flex items-center gap-5">
                  <div className="flex flex-col items-start gap-3 shrink-0">
                    <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-[#FACC15] text-[#0F172A] text-xs font-extrabold shadow-sm">
                      <Crown className="w-3.5 h-3.5" />#{podium1.displayRank}
                    </span>
                    <div
                      className={`w-20 h-20 rounded-2xl ${podium1.badgeBg} flex items-center justify-center shadow-lg`}
                    >
                      <BrandGlyph iconKey={podium1.iconKey} size="lg" />
                    </div>
                  </div>
                  <div className="min-w-0 pt-5">
                    <h2 className="text-2xl font-bold text-white truncate">
                      {podium1.name}
                    </h2>
                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-semibold">
                      {podium1.category}
                    </span>
                    <div className="mt-3 flex items-center gap-2.5 text-sm">
                      <span className="inline-flex items-center gap-1 font-bold text-white">
                        <Star className="w-4 h-4 fill-[#FACC15] text-[#FACC15]" />
                        {podium1.rating.toFixed(1)}
                      </span>
                      <span className="text-white/85 text-xs">
                        {podium1.reviewsLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {/* #3 Card */}
            {podium3 && (
              <Link
                href={`/product/${podium3.slug}`}
                className="order-3 relative overflow-hidden rounded-[26px] bg-white/95 border border-white px-5 py-4 shadow-[0_16px_40px_-14px_rgba(124,58,237,0.16)] hover:-translate-y-0.5 transition-transform duration-200 will-change-transform"
              >
                <svg
                  viewBox="0 0 320 140"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  <path
                    d="M140,140 C190,110 215,50 320,10 L320,140 Z"
                    fill="rgba(221,214,254,0.45)"
                  />
                  <path
                    d="M175,140 C225,115 245,65 320,45 L320,140 Z"
                    fill="rgba(196,181,253,0.34)"
                  />
                </svg>
                <div className="relative flex items-center gap-4">
                  <div className="flex flex-col items-start gap-2.5 shrink-0">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FED7AA] text-[#9A3412] text-[11px] font-bold">
                      <Crown className="w-3 h-3" />#{podium3.displayRank}
                    </span>
                    <div
                      className={`w-16 h-16 rounded-2xl ${podium3.badgeBg} flex items-center justify-center shadow-md`}
                    >
                      <BrandGlyph iconKey={podium3.iconKey} size="lg" />
                    </div>
                  </div>
                  <div className="min-w-0 pt-5">
                    <h2 className="text-lg font-bold text-[#0F172A] truncate">
                      {podium3.name}
                    </h2>
                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#F1F5F9] text-[#475569] text-[11px] font-medium">
                      {podium3.category}
                    </span>
                    <div className="mt-2.5 flex items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 font-bold text-[#0F172A]">
                        <Star className="w-3.5 h-3.5 fill-[#FACC15] text-[#FACC15]" />
                        {podium3.rating.toFixed(1)}
                      </span>
                      <span className="text-[#64748B]">
                        {podium3.reviewsLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            )}
          </section>
        )}

        {/* Sub-Header Bar: Top 100 + Filter Tabs + Pagination */}
        <div
          data-no-page-swipe="true"
          className="mt-5 md:mt-7 flex flex-wrap items-center justify-between gap-2.5 md:gap-3"
        >
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 max-w-full">
            <span className="text-base font-extrabold text-[#0F172A] mr-1 shrink-0">
              Top 100
            </span>
            {(
              [
                { id: "top-100", label: "Top 100", icon: Trophy },
                { id: "trending", label: "Trending", icon: TrendingUp },
                { id: "fastest", label: "Fastest Growing", icon: BarChart3 },
                { id: "most-rated", label: "Most Rated", icon: Star },
                { id: "new-rising", label: "New & Rising", icon: Sparkles },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setPageIdx(0);
                  }}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#0A66FF] text-white shadow-[0_6px_16px_-4px_rgba(10,102,255,0.4)]"
                      : "bg-white/85 border border-white text-[#334155] hover:bg-white shadow-xs"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <span className="text-xs text-[#64748B] font-medium">
              Showing {gridItems.length > 0 ? 4 + safePage * pageSize : 0} –{" "}
              {Math.min(filteredList.length, 3 + (safePage + 1) * pageSize)} of{" "}
              {filteredList.length}
            </span>
            <div className="inline-flex items-center rounded-full bg-white/85 border border-white shadow-xs overflow-hidden">
              <button
                type="button"
                onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
                disabled={safePage === 0}
                className="p-1.5 text-[#475569] hover:text-[#0F172A] disabled:opacity-35"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="w-px h-4 bg-[#E2E8F0]" />
              <button
                type="button"
                onClick={() => setPageIdx((p) => Math.min(totalPages - 1, p + 1))}
                disabled={safePage >= totalPages - 1}
                className="p-1.5 text-[#475569] hover:text-[#0F172A] disabled:opacity-35"
                aria-label="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Responsive Ranked Grid (#4 - #18): 2-col on mobile, 3-col on tablet, 5-col on desktop */}
        <section className="mt-3.5 md:mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5">
          {gridItems.map((item) => (
            <Link
              key={item.slug}
              href={`/product/${item.slug}`}
              className="group relative overflow-hidden rounded-2xl bg-white/92 border border-white px-3 py-2.5 sm:px-3.5 sm:py-3 shadow-[0_8px_24px_-8px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-8px_rgba(15,23,42,0.12)] transition-transform duration-150 will-change-transform"
            >
              <div className="text-[11px] font-bold text-[#64748B] leading-none mb-1.5">
                #{item.displayRank}
              </div>

              <div className="relative z-10 flex items-start gap-2.5">
                <div
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl ${item.badgeBg} flex items-center justify-center shrink-0 shadow-xs`}
                >
                  <BrandGlyph iconKey={item.iconKey} size="sm" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-bold text-[#0F172A] group-hover:text-[#0A66FF] transition-colors truncate leading-tight">
                    {item.name}
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-[#64748B] truncate leading-tight mt-0.5">
                    {item.category}
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px]">
                    <span className="inline-flex items-center gap-0.5 font-bold text-[#0F172A]">
                      <Star className="w-3 h-3 fill-[#FACC15] text-[#FACC15]" />
                      {item.rating.toFixed(1)}
                    </span>
                    <span className="font-semibold text-[#16A34A]">
                      ▲+{item.growthPct.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>

              <CardAreaSpark color={item.sparkColor} id={item.slug} />
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
