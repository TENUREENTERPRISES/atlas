"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart2,
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Crown,
  Flame,
  Layers,
  Plus,
  Rocket,
  Search,
  Sparkles,
  ThumbsUp,
  TrendingUp,
  X,
  Zap,
  ExternalLink,
} from "lucide-react";
import { AtlasLogo } from "@/components/AtlasLogo";
import { LaunchpadAppIcon } from "@/components/LaunchpadIcons";
import {
  LAUNCHING_RISING,
  LAUNCHING_THIS_WEEK,
  LAUNCHING_TODAY,
  LAUNCHPAD_FILTERS,
  LaunchFilter,
  LaunchItem,
  TOP_3_ANTICIPATED,
} from "@/lib/launchpad-data";

function VerifiedBadge() {
  return (
    <span
      title="Verified on Plazza"
      className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-[#3B82F6] text-white shrink-0"
    >
      <Check className="w-2.5 h-2.5 stroke-[3]" />
    </span>
  );
}

function FilterPillIcon({ filter }: { filter: LaunchFilter }) {
  switch (filter) {
    case "All":
      return <Calendar className="w-3.5 h-3.5" />;
    case "Today":
      return <Calendar className="w-3.5 h-3.5" />;
    case "This Week":
      return <Calendar className="w-3.5 h-3.5" />;
    case "Coming Soon":
      return <Layers className="w-3.5 h-3.5" />;
    case "Just Launched":
      return <Zap className="w-3.5 h-3.5" />;
    case "Most Anticipated":
      return <Crown className="w-3.5 h-3.5" />;
    case "Rising":
      return <BarChart2 className="w-3.5 h-3.5" />;
  }
}

export default function LaunchpadPage() {
  const [activeFilter, setActiveFilter] = useState<LaunchFilter>("All");
  const [joinedIds, setJoinedIds] = useState<Record<string, boolean>>({});
  const [upvotedIds, setUpvotedIds] = useState<Record<string, boolean>>({});
  const [selectedLaunch, setSelectedLaunch] = useState<LaunchItem | null>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleJoin = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setJoinedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleUpvote = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setUpvotedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getAnticipatedLabel = (item: LaunchItem) => {
    const bonus = (joinedIds[item.id] ? 0.1 : 0) + (upvotedIds[item.id] ? 0.1 : 0);
    return `${(item.anticipatedK + bonus).toFixed(1)}k`;
  };

  const matchesQuery = (item: LaunchItem) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.tagline.toLowerCase().includes(q)
    );
  };

  const todayCards = useMemo(() => {
    let list = LAUNCHING_TODAY.filter(matchesQuery);
    if (activeFilter === "Just Launched") {
      list = list.filter((i) => i.status === "live");
    } else if (activeFilter === "Coming Soon") {
      list = list.filter((i) => i.status !== "live");
    } else if (activeFilter === "Most Anticipated") {
      list = [...list].sort((a, b) => b.anticipatedK - a.anticipatedK);
    }
    return list;
  }, [activeFilter, searchQuery]);

  const weekCards = useMemo(() => {
    let list = LAUNCHING_THIS_WEEK.filter(matchesQuery);
    if (activeFilter === "Coming Soon") {
      list = list.filter((i) => i.status === "soon" || i.status === "upcoming");
    } else if (activeFilter === "Most Anticipated") {
      list = [...list].sort((a, b) => b.anticipatedK - a.anticipatedK);
    }
    return list;
  }, [activeFilter, searchQuery]);

  const risingCards = useMemo(() => {
    return [...LAUNCHING_RISING]
      .filter(matchesQuery)
      .sort((a, b) => (b.growthPct || 0) - (a.growthPct || 0));
  }, [searchQuery]);

  const showToday =
    activeFilter === "All" ||
    activeFilter === "Today" ||
    activeFilter === "Just Launched" ||
    activeFilter === "Coming Soon" ||
    activeFilter === "Most Anticipated";

  const showWeek =
    activeFilter === "All" ||
    activeFilter === "This Week" ||
    activeFilter === "Coming Soon" ||
    activeFilter === "Most Anticipated";

  const showRising =
    activeFilter === "All" ||
    activeFilter === "Rising" ||
    activeFilter === "Most Anticipated";

  const renderLaunchCard = (item: LaunchItem, variant: "standard" | "rising") => {
    const isJoined = Boolean(joinedIds[item.id]);
    const isUpvoted = Boolean(upvotedIds[item.id]);
    const isHighlyAnticipated = item.anticipatedK >= 10;

    return (
      <div
        key={item.id}
        role="button"
        tabIndex={0}
        onClick={() => setSelectedLaunch(item)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setSelectedLaunch(item);
          }
        }}
        className={`group relative rounded-[15px] border p-3 flex flex-col justify-between gap-2.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.99] cursor-pointer text-left will-change-transform ${
          isHighlyAnticipated
            ? "bg-gradient-to-b from-white to-[#FFFBF5] border-[#FDE2C4] hover:border-[#FB923C] shadow-[0_2px_10px_-4px_rgba(249,115,22,0.16)] hover:shadow-[0_16px_32px_-8px_rgba(249,115,22,0.28)]"
            : "bg-white border-[#E6E8EE] hover:border-[#A78BFA] shadow-[0_1px_3px_rgba(16,24,40,0.04)] hover:shadow-[0_16px_32px_-8px_rgba(124,58,237,0.22)]"
        }`}
      >
        {/* Top Row: Icon + Name/Category + Fire / Growth / Schedule */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-3">
              <LaunchpadAppIcon iconKey={item.iconKey} size="md" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-[12.5px] font-bold text-[#111827] truncate tracking-[-0.01em] group-hover:text-[#5B21B6] transition-colors">
                  {item.name}
                </span>
                {item.verified && <VerifiedBadge />}
              </div>
              <div className="text-[10.5px] text-[#6B7280] truncate leading-tight">
                {item.category}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end shrink-0 pt-0.5 gap-1">
            {variant === "rising" && item.growthPct ? (
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[#DCFCE7] text-[10.5px] font-bold text-[#15803D] leading-none">
                <span>↑</span>
                <span>+{item.growthPct}%</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-medium text-[#6B7280] leading-none">
                <Calendar className="w-2.5 h-2.5 text-[#9CA3AF]" />
                <span>{item.scheduleLabel}</span>
              </span>
            )}

            {isHighlyAnticipated && (
              <span
                title="Highly Anticipated Release"
                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-gradient-to-r from-[#FFF7ED] to-[#FFEDD5] border border-[#FDBA74]/80 text-[9.5px] font-bold text-[#EA580C] shadow-[0_0_12px_rgba(249,115,22,0.28)] leading-none"
              >
                <Flame className="w-2.5 h-2.5 text-[#F97316] fill-[#F97316] animate-launchpad-flame" />
                <span>HOT</span>
              </span>
            )}
          </div>
        </div>

        {/* Bottom Row: Green Thumbs Up + Join Waitlist */}
        <div className="flex items-center justify-between gap-1.5 pt-0.5">
          <button
            type="button"
            onClick={(e) => toggleUpvote(item.id, e)}
            aria-label={`Upvote ${item.name}`}
            aria-pressed={isUpvoted}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all duration-200 active:scale-90 cursor-pointer ${
              isUpvoted
                ? "bg-[#16A34A] text-white shadow-[0_6px_16px_-4px_rgba(22,163,74,0.55)] scale-[1.03]"
                : "bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#15803D] border border-[#BBF7D0]"
            }`}
          >
            <ThumbsUp
              className={`w-3 h-3 transition-transform duration-300 ${
                isUpvoted
                  ? "fill-white text-white -rotate-6 scale-110"
                  : "text-[#16A34A] fill-[#16A34A]/20"
              }`}
            />
            <span>{getAnticipatedLabel(item)}</span>
          </button>

          <button
            type="button"
            onClick={(e) => toggleJoin(item.id, e)}
            aria-pressed={isJoined}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold shrink-0 transition-all duration-200 active:scale-90 cursor-pointer ${
              isJoined
                ? "bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white shadow-[0_6px_16px_-4px_rgba(124,58,237,0.5)]"
                : "bg-[#EFEAFF] hover:bg-[#E4DCFF] text-[#6D28D9]"
            }`}
          >
            {isJoined ? (
              <>
                <Check className="w-3 h-3" />
                <span>Joined</span>
              </>
            ) : (
              <>
                <Rocket className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>Join</span>
              </>
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#111827] pb-24 md:pb-28">
      {/* Top Plazza Navigation Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#ECEEF4]">
        <div className="max-w-[1380px] mx-auto px-4 md:px-7 h-14 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <AtlasLogo size="sm" />
            <span className="text-[19px] font-bold tracking-[-0.03em] text-[#111827]">
              Plazza
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-[13.5px] font-medium text-[#4B5563]">
            <Link href="/theatre" className="hover:text-[#111827] transition-colors">
              Discover
            </Link>
            <Link href="/magazines" className="hover:text-[#111827] transition-colors">
              Showcase
            </Link>
            <Link href="/rankings" className="hover:text-[#111827] transition-colors">
              Rankings
            </Link>
            <Link
              href="/launchpad"
              className="px-3.5 py-1.5 rounded-full bg-[#EFEAFF] text-[#6D28D9] font-semibold"
            >
              Launchpad
            </Link>
            <Link href="/advertise" className="hover:text-[#111827] transition-colors">
              Advertise
            </Link>
            <Link href="/submit" className="hover:text-[#111827] transition-colors">
              Developers
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            {searchOpen ? (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F4F6] border border-[#E5E7EB]">
                <Search className="w-3.5 h-3.5 text-[#6B7280]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search launches..."
                  autoFocus
                  className="w-32 sm:w-44 bg-transparent text-xs text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSearchOpen(false);
                  }}
                  aria-label="Close search"
                  className="text-[#6B7280] hover:text-[#111827] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search launches"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#4B5563] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setCalendarOpen(true)}
              aria-label="Upcoming launch alerts"
              className="relative w-8 h-8 rounded-full flex items-center justify-center text-[#4B5563] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#6D28D9] ring-2 ring-white" />
            </button>

            <Link
              href="/profile"
              className="w-8 h-8 rounded-full bg-[#0F172A] text-white text-[11px] font-bold flex items-center justify-center shadow-xs hover:bg-[#1E293B] transition-colors"
            >
              OL
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-[1380px] mx-auto px-4 md:px-7 pt-4 space-y-5">
        {/* Top 3 Most Anticipated Banner */}
        <section
          aria-label="Top 3 Most Anticipated"
          className="relative overflow-hidden rounded-[22px] bg-[#0B1230] p-5 md:p-6 lg:px-8 lg:py-6 shadow-[0_14px_40px_-12px_rgba(30,27,75,0.45)]"
        >
          {/* Animated Deep Indigo-Violet-Cyan Aurora */}
          <div
            aria-hidden="true"
            className="animate-launchpad-aurora pointer-events-none absolute -inset-6"
            style={{
              background:
                "radial-gradient(ellipse 68% 95% at 32% 110%, rgba(139,92,246,0.52) 0%, rgba(37,99,235,0.28) 45%, transparent 74%), radial-gradient(ellipse 52% 65% at 88% 10%, rgba(56,189,248,0.24) 0%, transparent 65%), radial-gradient(ellipse 35% 45% at 52% 95%, rgba(249,115,22,0.16) 0%, transparent 65%)",
            }}
          />
          <svg
            viewBox="0 0 1200 260"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
          >
            <path
              d="M0,260 Q430,220 620,0"
              fill="none"
              stroke="rgba(167,139,250,0.55)"
              strokeWidth="2"
            />
          </svg>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Left Title + Dual CTAs */}
            <div className="max-w-md space-y-2.5">
              <div className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#C4B5FD]">
                PLAZZA LAUNCHPAD
              </div>
              <h1 className="text-2xl md:text-[32px] font-extrabold tracking-[-0.03em] text-white leading-tight">
                Top 3 Most Anticipated
              </h1>
              <p className="text-[13px] md:text-[13.5px] text-[#CBD5E1] leading-relaxed">
                The upcoming launches with the highest demand on Plazza.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter("Most Anticipated");
                    document
                      .getElementById("launchpad-today")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-[12px] font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  <Rocket className="w-3.5 h-3.5 text-[#6D28D9]" />
                  <span>Explore Launchpad</span>
                </button>
                <Link
                  href="/submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.1] hover:bg-white/[0.16] border border-white/15 text-white text-[12px] font-semibold backdrop-blur-sm transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Submit a Launch</span>
                </Link>
              </div>
            </div>

            {/* Right 3 Podium Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 lg:w-[680px] shrink-0">
              {TOP_3_ANTICIPATED.map((item) => {
                const rank = item.podiumRank;
                const cardStyle =
                  rank === 1
                    ? "bg-gradient-to-b from-[#FFFDF4] to-[#FEF5DC] border-[#F6D27B]"
                    : rank === 2
                    ? "bg-gradient-to-b from-[#F5FAFF] to-[#E6F1FF] border-[#D5E6FB]"
                    : "bg-gradient-to-b from-[#FFFFFF] to-[#F4F1FE] border-[#E7E0FB]";

                const isJoined = Boolean(joinedIds[item.id]);
                const isUpvoted = Boolean(upvotedIds[item.id]);

                return (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedLaunch(item)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedLaunch(item);
                      }
                    }}
                    style={{ animationDelay: `${((rank ?? 1) - 1) * 0.6}s` }}
                    className={`animate-launchpad-float group relative rounded-[16px] border p-4 flex flex-col items-center text-center shadow-[0_10px_28px_-8px_rgba(15,23,42,0.32)] hover:-translate-y-2.5 hover:scale-[1.03] hover:shadow-[0_22px_42px_-10px_rgba(249,115,22,0.32)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer will-change-transform ${cardStyle}`}
                  >
                    {/* Rank Badge */}
                    <span
                      className={`absolute top-2.5 left-2.5 w-6 h-6 rounded-[7px] flex items-center justify-center text-[11px] font-bold ${
                        rank === 1
                          ? "bg-[#FACC15] text-[#422006] shadow-[0_2px_10px_rgba(250,204,21,0.6)]"
                          : "bg-white/90 text-[#475569] border border-[#E2E8F0]"
                      }`}
                    >
                      {rank === 1 ? <Crown className="w-3.5 h-3.5" /> : rank}
                    </span>

                    {/* Live Animated Fire Badge for Top 3 Most Anticipated */}
                    <span
                      title="Highly Anticipated"
                      className="absolute top-2.5 right-2.5 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-gradient-to-r from-[#FFF7ED] to-[#FFEDD5] border border-[#FDBA74] text-[10px] font-bold text-[#EA580C] shadow-[0_0_14px_rgba(249,115,22,0.35)]"
                    >
                      <Flame className="w-3 h-3 text-[#F97316] fill-[#F97316] animate-launchpad-flame" />
                    </span>

                    <div className="mt-1 mb-2.5 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-3">
                      <LaunchpadAppIcon iconKey={item.iconKey} size="lg" />
                    </div>

                    <div className="flex items-center gap-1">
                      <span className="text-[13.5px] font-bold text-[#0F172A]">
                        {item.name}
                      </span>
                      {item.verified && <VerifiedBadge />}
                    </div>

                    <span className="text-[11px] text-[#64748B] mt-0.5">
                      {item.category}
                    </span>

                    <div className="mt-2.5 flex items-center justify-center gap-1.5 w-full">
                      <button
                        type="button"
                        onClick={(e) => toggleUpvote(item.id, e)}
                        aria-label={`Upvote ${item.name}`}
                        aria-pressed={isUpvoted}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all active:scale-90 cursor-pointer ${
                          isUpvoted
                            ? "bg-[#16A34A] text-white shadow-[0_4px_14px_rgba(22,163,74,0.45)]"
                            : "bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#15803D] border border-[#BBF7D0]"
                        }`}
                      >
                        <ThumbsUp
                          className={`w-3 h-3 ${
                            isUpvoted
                              ? "fill-white text-white"
                              : "text-[#16A34A] fill-[#16A34A]/20"
                          }`}
                        />
                        <span>{getAnticipatedLabel(item)}</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => toggleJoin(item.id, e)}
                        aria-pressed={isJoined}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all active:scale-90 cursor-pointer ${
                          isJoined
                            ? "bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white"
                            : "bg-[#EFEAFF] hover:bg-[#E4DCFF] text-[#6D28D9]"
                        }`}
                      >
                        {isJoined ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Joined</span>
                          </>
                        ) : (
                          <span>Waitlist</span>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Filter Navigation Bar */}
        <section
          aria-label="Launchpad Filters"
          className="flex flex-wrap items-center justify-between gap-2.5"
        >
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            {LAUNCHPAD_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? "bg-[#111827] text-white shadow-xs"
                      : "bg-white text-[#374151] border border-[#E5E7EB] hover:border-[#D1D5DB] hover:bg-[#F9FAFB]"
                  }`}
                >
                  <FilterPillIcon filter={filter} />
                  <span>{filter}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setCalendarOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] hover:bg-[#F9FAFB] text-[12px] font-semibold text-[#111827] shadow-2xs transition-colors cursor-pointer shrink-0"
          >
            <Calendar className="w-3.5 h-3.5 text-[#4B5563]" />
            <span>Launch Calendar</span>
          </button>
        </section>

        {/* Section 1: Launching Today (6 compact cards) */}
        {showToday && (
          <section id="launchpad-today" className="space-y-2.5">
            <div className="flex items-end justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center mt-0.5 shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-[17px] font-bold tracking-[-0.02em] text-[#111827]">
                      Launching Today
                    </h2>
                    <span className="px-2 py-0.5 rounded-full bg-[#ECEEF4] text-[11px] font-bold text-[#374151]">
                      {todayCards.length}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#6B7280]">
                    The products going live on Plazza today.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveFilter("Today")}
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#374151] hover:text-[#6D28D9] transition-colors cursor-pointer shrink-0"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
              {todayCards.map((item) => renderLaunchCard(item, "standard"))}
            </div>
          </section>
        )}

        {/* Section 2: This Week (12 cards in 6x2 grid) */}
        {showWeek && (
          <section id="launchpad-week" className="space-y-2.5">
            <div className="flex items-end justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center mt-0.5 shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-[17px] font-bold tracking-[-0.02em] text-[#111827]">
                      This Week
                    </h2>
                    <span className="px-2 py-0.5 rounded-full bg-[#ECEEF4] text-[11px] font-bold text-[#374151]">
                      {weekCards.length}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#6B7280]">
                    Everything launching in the next 7 days.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveFilter("This Week")}
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#374151] hover:text-[#6D28D9] transition-colors cursor-pointer shrink-0"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
              {weekCards.map((item) => renderLaunchCard(item, "standard"))}
            </div>
          </section>
        )}

        {/* Section 3: Rising (6 cards) */}
        {showRising && (
          <section id="launchpad-rising" className="space-y-2.5">
            <div className="flex items-end justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center mt-0.5 shrink-0">
                  <BarChart2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-[17px] font-bold tracking-[-0.02em] text-[#111827]">
                      Rising
                    </h2>
                    <span className="px-2 py-0.5 rounded-full bg-[#ECEEF4] text-[11px] font-bold text-[#374151]">
                      {risingCards.length}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#6B7280]">
                    Launches gaining momentum fast.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveFilter("Rising")}
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#374151] hover:text-[#6D28D9] transition-colors cursor-pointer shrink-0"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
              {risingCards.map((item) => renderLaunchCard(item, "rising"))}
            </div>
          </section>
        )}
      </main>

      {/* Product Launch Detail Modal */}
      {selectedLaunch && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedLaunch(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <LaunchpadAppIcon iconKey={selectedLaunch.iconKey} size="lg" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-lg font-bold text-[#111827]">
                      {selectedLaunch.name}
                    </h3>
                    {selectedLaunch.verified && <VerifiedBadge />}
                  </div>
                  <p className="text-xs text-[#6B7280]">
                    {selectedLaunch.category} · {selectedLaunch.maker}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLaunch(null)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#374151] leading-relaxed">
              {selectedLaunch.tagline}
            </p>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] p-3">
                <div className="text-[11px] text-[#6B7280]">Anticipated</div>
                <div className="mt-0.5 flex items-center gap-1 text-base font-bold text-[#111827]">
                  <Flame className="w-4 h-4 text-[#F97316] fill-[#F97316]" />
                  {getAnticipatedLabel(selectedLaunch)}
                </div>
              </div>
              <div className="rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] p-3">
                <div className="text-[11px] text-[#6B7280]">Launch Window</div>
                <div className="mt-0.5 flex items-center gap-1 text-sm font-bold text-[#111827]">
                  <Clock className="w-3.5 h-3.5 text-[#6D28D9]" />
                  {selectedLaunch.scheduleLabel}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => toggleUpvote(selectedLaunch.id)}
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  upvotedIds[selectedLaunch.id]
                    ? "bg-[#16A34A] text-white shadow-[0_6px_16px_-4px_rgba(22,163,74,0.5)]"
                    : "bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#15803D] border border-[#BBF7D0]"
                }`}
              >
                <ThumbsUp
                  className={`w-3.5 h-3.5 ${
                    upvotedIds[selectedLaunch.id]
                      ? "fill-white text-white"
                      : "text-[#16A34A] fill-[#16A34A]/20"
                  }`}
                />
                <span>{getAnticipatedLabel(selectedLaunch)}</span>
              </button>
              <button
                type="button"
                onClick={() => toggleJoin(selectedLaunch.id)}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  joinedIds[selectedLaunch.id]
                    ? "bg-[#7C3AED] text-white"
                    : "bg-[#EFEAFF] hover:bg-[#E4DCFF] text-[#6D28D9]"
                }`}
              >
                {joinedIds[selectedLaunch.id] ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Joined Waitlist</span>
                  </>
                ) : (
                  <>
                    <Rocket className="w-4 h-4" />
                    <span>Join Waitlist</span>
                  </>
                )}
              </button>
              <a
                href={selectedLaunch.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#E5E7EB] hover:bg-[#F9FAFB] text-xs font-semibold text-[#111827]"
              >
                <span>Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Launch Calendar Modal */}
      {calendarOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setCalendarOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl p-6 space-y-4 max-h-[82vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#111827]">
                    Plazza Launch Calendar
                  </h3>
                  <p className="text-xs text-[#6B7280]">
                    Upcoming drops & launch windows
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCalendarOpen(false)}
                aria-label="Close calendar"
                className="w-8 h-8 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="divide-y divide-[#F1F5F9]">
              {[...LAUNCHING_TODAY, ...LAUNCHING_THIS_WEEK.slice(0, 6)].map(
                (item) => {
                  const isJoined = Boolean(joinedIds[item.id]);
                  return (
                    <div
                      key={`cal-${item.id}`}
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <LaunchpadAppIcon iconKey={item.iconKey} size="md" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="text-sm font-bold text-[#111827] truncate">
                              {item.name}
                            </span>
                            {item.verified && <VerifiedBadge />}
                          </div>
                          <div className="text-xs text-[#6B7280]">
                            {item.scheduleLabel} · {item.category}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleJoin(item.id)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                          isJoined
                            ? "bg-[#7C3AED] text-white"
                            : "bg-[#EFEAFF] hover:bg-[#E4DCFF] text-[#6D28D9]"
                        }`}
                      >
                        {isJoined ? "Joined" : "Notify me"}
                      </button>
                    </div>
                  );
                }
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
