"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart2,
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

type FireTier = "ultra" | "high" | "low" | "none";

function getFireTier(anticipatedK: number): FireTier {
  if (anticipatedK >= 18) return "ultra";
  if (anticipatedK >= 10) return "high";
  if (anticipatedK >= 6) return "low";
  return "none";
}

function getFireIntensity(anticipatedK: number): number {
  if (anticipatedK < 6) return 0;
  return Math.max(0.22, Math.min(1, (anticipatedK - 5) / 20));
}

function CardFireAura({
  tier,
  anticipatedK,
  size = "card",
}: {
  tier: FireTier;
  anticipatedK: number;
  size?: "card" | "podium";
}) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const intensity = getFireIntensity(anticipatedK);
  if (tier === "none" || intensity <= 0) return null;

  const isUltra = tier === "ultra";
  const cOuter = "#C2410C";
  const cMid = "#F97316";
  const cCore = "#FDE68A";

  const mult = size === "podium" ? 1.2 : 1;
  const flameHeight = Math.round((34 + intensity * 66) * mult);
  const sideOut = Math.round((2 + intensity * 8) * mult);
  const bottomOut = Math.round((4 + intensity * 12) * mult);
  const emberCount = intensity >= 0.78 ? 5 : intensity >= 0.48 ? 3 : 1;

  return (
    <div
      aria-hidden="true"
      style={{
        left: `-${sideOut}px`,
        right: `-${sideOut}px`,
        bottom: `-${bottomOut}px`,
        height: `${flameHeight}px`,
        contain: "layout style paint",
      }}
      className="pointer-events-none absolute z-0"
    >
      {/* Static Feathered Radial Under-Glow (no CSS blur filter, zero repaint) */}
      <div
        className="absolute -inset-x-2 -bottom-2 rounded-full"
        style={{
          height: `${Math.round(20 + intensity * 32)}px`,
          opacity: 0.3 + intensity * 0.48,
          background: isUltra
            ? "radial-gradient(ellipse at 50% 70%, rgba(16,185,129,0.72) 0%, rgba(52,211,153,0.34) 45%, transparent 75%)"
            : "radial-gradient(ellipse at 50% 70%, rgba(249,115,22,0.7) 0%, rgba(234,88,12,0.32) 45%, transparent 75%)",
        }}
      />

      {/* Soft Ambient Aura Halo (radial-gradient, no blur filter) */}
      <div
        className="animate-fire-lick-b absolute inset-x-0 bottom-0 rounded-3xl"
        style={{
          top: "12%",
          opacity: 0.2 + intensity * 0.3,
          background: isUltra
            ? "radial-gradient(ellipse at 50% 90%, rgba(52,211,153,0.45) 0%, rgba(16,185,129,0.18) 52%, transparent 78%)"
            : "radial-gradient(ellipse at 50% 90%, rgba(251,146,60,0.45) 0%, rgba(234,88,12,0.18) 52%, transparent 78%)",
        }}
      />

      {/* Crisp GPU-Composited Multi-Tongue SVG Flames (no CSS filter:blur) */}
      <svg
        viewBox="0 0 220 120"
        preserveAspectRatio="none"
        className="w-full h-full overflow-visible"
        style={{ opacity: 0.5 + intensity * 0.38, animationDuration: `${2.2 - intensity * 0.65}s` }}
      >
        <defs>
          <linearGradient id={`${uid}-outer`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor={cOuter} stopOpacity="0.9" />
            <stop offset="45%" stopColor={cMid} stopOpacity="0.62" />
            <stop offset="82%" stopColor={cCore} stopOpacity="0.18" />
            <stop offset="100%" stopColor={cCore} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-inner`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor={cMid} stopOpacity="0.92" />
            <stop offset="52%" stopColor={cCore} stopOpacity="0.72" />
            <stop offset="88%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Outer flame tongues */}
        <g className="animate-fire-lick-a" style={{ animationDuration: `${2.1 - intensity * 0.65}s` }}>
          <path
            d={
              intensity >= 0.78
                ? "M4,115 C-8,76 2,42 14,6 C20,42 26,68 38,90 C50,58 60,44 74,84 C88,46 104,28 112,78 C124,28 140,48 154,84 C166,44 178,62 188,90 C198,64 204,38 208,6 C220,42 228,78 216,115 Q110,128 4,115 Z"
                : intensity >= 0.48
                ? "M8,114 C0,86 6,60 16,32 C22,60 28,78 38,94 C52,70 62,64 74,94 C90,68 104,58 112,92 C126,58 140,70 152,94 C166,66 176,76 186,94 C196,78 202,56 206,32 C216,62 222,88 212,114 Q110,124 8,114 Z"
                : "M16,114 C10,102 16,90 26,80 C34,92 46,98 58,106 C74,92 88,88 104,106 C118,88 132,92 146,106 C160,90 174,94 186,106 C196,96 200,88 204,80 C210,92 212,104 204,114 Q110,121 16,114 Z"
            }
            fill={`url(#${uid}-outer)`}
          />
        </g>

        {/* Inner bright core tongues */}
        <g className="animate-fire-lick-b" style={{ animationDuration: `${2.5 - intensity * 0.8}s` }}>
          <path
            d={
              intensity >= 0.78
                ? "M12,115 C4,86 12,62 22,36 C30,68 40,88 54,100 C70,74 84,66 98,96 C112,62 128,68 144,96 C158,70 172,78 184,100 C196,82 200,60 204,36 C212,64 216,90 208,115 Q110,124 12,115 Z"
                : "M18,114 C14,96 20,84 26,70 C32,86 44,96 58,104 C74,88 88,84 102,104 C116,84 130,88 144,104 C158,86 170,90 182,104 C192,94 196,82 198,70 C204,86 206,98 202,114 Q110,120 18,114 Z"
            }
            fill={`url(#${uid}-inner)`}
          />
        </g>
      </svg>

      {/* GPU-Only Rising Embers (radial-gradient, no boxShadow) */}
      <span
        className="animate-fire-ember absolute left-1.5 bottom-4 w-2 h-2 rounded-full"
        style={{
          background: `radial-gradient(circle, #FFFFFF 0%, ${cCore} 45%, transparent 75%)`,
        }}
      />
      {emberCount >= 3 && (
        <>
          <span
            className="animate-fire-ember absolute right-1.5 bottom-5 w-2 h-2 rounded-full"
            style={{
              background: `radial-gradient(circle, #FFFFFF 0%, ${cCore} 45%, transparent 75%)`,
              animationDelay: "0.7s",
            }}
          />
          <span
            className="animate-fire-ember absolute left-1/3 bottom-2 w-1.5 h-1.5 rounded-full"
            style={{
              background: `radial-gradient(circle, #FFFFFF 0%, ${cMid} 50%, transparent 75%)`,
              animationDelay: "1.2s",
            }}
          />
        </>
      )}
      {emberCount >= 4 && (
        <span
          className="animate-fire-ember absolute right-1/3 bottom-2 w-2 h-2 rounded-full"
          style={{
            background: `radial-gradient(circle, #FFFFFF 0%, ${cCore} 45%, transparent 75%)`,
            animationDelay: "1.7s",
          }}
        />
      )}
    </div>
  );
}

export default function LaunchpadPage() {
  const [activeFilter, setActiveFilter] = useState<LaunchFilter>("All");
  const [joinedIds, setJoinedIds] = useState<Record<string, boolean>>({});
  const [upvotedIds, setUpvotedIds] = useState<Record<string, boolean>>({});
  const [flashingLikeIds, setFlashingLikeIds] = useState<Record<string, boolean>>({});
  const [communityBonus, setCommunityBonus] = useState<Record<string, number>>({});
  const [selectedLaunch, setSelectedLaunch] = useState<LaunchItem | null>(null);
  const [viewAllSection, setViewAllSection] = useState<
    "Today" | "This Week" | "Rising" | null
  >(null);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const flashTimersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const channelRef = useRef<BroadcastChannel | null>(null);

  const triggerLikeFlash = (id: string) => {
    if (flashTimersRef.current[id]) {
      clearTimeout(flashTimersRef.current[id]);
    }
    setFlashingLikeIds((prev) => ({ ...prev, [id]: true }));
    flashTimersRef.current[id] = setTimeout(() => {
      setFlashingLikeIds((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }, 750);
  };

  useEffect(() => {
    const allIds = [
      ...TOP_3_ANTICIPATED,
      ...LAUNCHING_TODAY,
      ...LAUNCHING_THIS_WEEK,
      ...LAUNCHING_RISING,
    ].map((i) => i.id);

    if (typeof BroadcastChannel !== "undefined") {
      const ch = new BroadcastChannel("plazza_launchpad_likes");
      channelRef.current = ch;
      ch.onmessage = (event) => {
        const { id, delta } = (event.data || {}) as { id?: string; delta?: number };
        if (!id) return;
        if (delta && delta > 0) {
          setCommunityBonus((prev) => ({
            ...prev,
            [id]: (prev[id] || 0) + delta,
          }));
          triggerLikeFlash(id);
        }
      };
    }

    const pulseTimer = setInterval(() => {
      const randomId = allIds[Math.floor(Math.random() * allIds.length)];
      if (!randomId) return;
      setCommunityBonus((prev) => ({
        ...prev,
        [randomId]: (prev[randomId] || 0) + 0.1,
      }));
      triggerLikeFlash(randomId);
    }, 4200);

    return () => {
      clearInterval(pulseTimer);
      channelRef.current?.close();
      Object.values(flashTimersRef.current).forEach(clearTimeout);
    };
  }, []);

  const toggleJoin = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setJoinedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleUpvote = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const willLike = !upvotedIds[id];
    setUpvotedIds((prev) => ({ ...prev, [id]: willLike }));
    if (willLike) {
      triggerLikeFlash(id);
      channelRef.current?.postMessage({ id, delta: 0.1 });
    }
  };

  const getAnticipatedLabel = (item: LaunchItem) => {
    const bonus =
      (joinedIds[item.id] ? 0.1 : 0) +
      (upvotedIds[item.id] ? 0.1 : 0) +
      (communityBonus[item.id] || 0);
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
    const isFlashing = Boolean(flashingLikeIds[item.id]);
    const fireTier = getFireTier(item.anticipatedK);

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
        className={`group relative transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.99] cursor-pointer text-left will-change-transform ${
          isFlashing ? "animate-launchpad-like-bounce z-20" : ""
        }`}
      >
        <CardFireAura
          tier={fireTier}
          anticipatedK={
            item.anticipatedK +
            (joinedIds[item.id] ? 0.1 : 0) +
            (upvotedIds[item.id] ? 0.1 : 0) +
            (communityBonus[item.id] || 0)
          }
          size="card"
        />

        <div
          className={`relative z-10 h-full rounded-[12px] sm:rounded-[15px] border p-2 sm:p-3 flex flex-col justify-between gap-2 sm:gap-2.5 transition-all duration-300 ${
            isFlashing
              ? "bg-gradient-to-b from-[#ECFDF5] via-[#D1FAE5] to-[#A7F3D0] border-[#10B981] ring-2 ring-[#34D399]/65 shadow-[0_14px_36px_-8px_rgba(16,185,129,0.55)]"
              : fireTier === "ultra"
              ? "bg-gradient-to-b from-white via-[#F6FEF9] to-[#ECFDF5] border-[#6EE7B7] group-hover:border-[#10B981]"
              : fireTier === "high"
              ? "bg-gradient-to-b from-white via-[#FFFDF9] to-[#FFF7ED] border-[#FDBA74] group-hover:border-[#F97316]"
              : fireTier === "low"
              ? "bg-white border-[#FDE2C4]/75 group-hover:border-[#FB923C]"
              : "bg-white border-[#E6E8EE] group-hover:border-[#A78BFA] shadow-[0_1px_3px_rgba(16,24,40,0.04)]"
          }`}
        >
          {/* Top Row: Icon + Name/Category + Fire / Growth / Schedule */}
          <div className="flex items-start justify-between gap-1 sm:gap-2">
            <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
              <div className="transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-3 shrink-0">
                <LaunchpadAppIcon iconKey={item.iconKey} size="md" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-0.5 sm:gap-1">
                  <span className="text-xs sm:text-[12.5px] font-bold text-[#111827] truncate tracking-[-0.01em] group-hover:text-[#5B21B6] transition-colors">
                    {item.name}
                  </span>
                  {item.verified && <VerifiedBadge />}
                </div>
                <div className="text-xs sm:text-xs text-[#6B7280] truncate leading-tight">
                  {item.category}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end shrink-0 pt-0.5 gap-0.5 sm:gap-1">
              {variant === "rising" && item.growthPct ? (
                <span className="inline-flex items-center gap-0.5 px-1 sm:px-1.5 py-0.5 rounded-full bg-[#DCFCE7] text-xs sm:text-xs font-bold text-[#15803D] leading-none">
                  <span>↑</span>
                  <span>+{item.growthPct}%</span>
                </span>
              ) : (
                <span className="hidden sm:inline-flex items-center gap-0.5 text-xs font-semibold text-[#6B7280] leading-none">
                  <Calendar className="w-2.5 h-2.5 text-[#9CA3AF]" />
                  <span>{item.scheduleLabel}</span>
                </span>
              )}

              {fireTier === "ultra" && (
                <span
                  title="Ultra Anticipated (Green Fire)"
                  className="inline-flex items-center gap-0.5 px-1 sm:px-1.5 py-0.5 rounded-full bg-[#ECFDF5] border border-[#6EE7B7] text-xs sm:text-xs font-bold text-[#047857] shadow-[0_0_12px_rgba(16,185,129,0.38)] leading-none"
                >
                  <Flame className="w-2.5 h-2.5 text-[#10B981] fill-[#10B981] animate-launchpad-flame" />
                  <span className="hidden sm:inline">ULTRA</span>
                </span>
              )}
              {fireTier === "high" && (
                <span
                  title="Highly Anticipated"
                  className="inline-flex items-center gap-0.5 px-1 sm:px-1.5 py-0.5 rounded-full bg-gradient-to-r from-[#FFF7ED] to-[#FFEDD5] border border-[#FDBA74]/80 text-xs sm:text-xs font-bold text-[#EA580C] shadow-[0_0_10px_rgba(249,115,22,0.3)] leading-none"
                >
                  <Flame className="w-2.5 h-2.5 text-[#F97316] fill-[#F97316] animate-launchpad-flame" />
                  <span className="hidden sm:inline">HOT</span>
                </span>
              )}
              {fireTier === "low" && (
                <Flame className="w-3 h-3 text-[#FB923C]/85 fill-[#FB923C]/50" />
              )}
            </div>
          </div>

          {/* Mobile compact schedule line */}
          {variant !== "rising" && (
            <div className="sm:hidden flex items-center gap-1 text-xs text-[#6B7280] leading-none">
              <Calendar className="w-2.5 h-2.5 text-[#9CA3AF] shrink-0" />
              <span className="truncate">{item.scheduleLabel}</span>
            </div>
          )}

          {/* Bottom Row: Green Thumbs Up + Join Waitlist */}
          <div className="flex items-center justify-between gap-1 sm:gap-1.5 pt-0.5">
            <button
              type="button"
              onClick={(e) => toggleUpvote(item.id, e)}
              aria-label={`Upvote ${item.name}`}
              aria-pressed={isUpvoted}
              className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-xs sm:text-xs font-bold transition-all duration-200 active:scale-90 cursor-pointer ${
                isUpvoted
                  ? "bg-[#16A34A] text-white shadow-[0_6px_16px_-4px_rgba(22,163,74,0.55)] scale-[1.03]"
                  : "bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#15803D] border border-[#BBF7D0]"
              }`}
            >
              <ThumbsUp
                className={`w-2.5 h-2.5 sm:w-3 sm:h-3 transition-transform duration-300 ${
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
              className={`inline-flex items-center gap-1 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs sm:text-xs font-semibold shrink-0 transition-all duration-200 active:scale-90 cursor-pointer ${
                isJoined
                  ? "bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white shadow-[0_6px_16px_-4px_rgba(124,58,237,0.5)]"
                  : "bg-[#EFEAFF] hover:bg-[#E4DCFF] text-[#6D28D9]"
              }`}
            >
              {isJoined ? (
                <>
                  <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  <span>Joined</span>
                </>
              ) : (
                <>
                  <Rocket className="w-2.5 h-2.5 sm:w-3 sm:h-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span>Join</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#111827] pb-24 md:pb-28">
      <main className="max-w-[1380px] mx-auto px-3 sm:px-4 md:px-7 pt-5 sm:pt-6 space-y-4 sm:space-y-5">
        {/* Search Bar + Live Activity Indicator */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="w-full max-w-md">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search launches..."
                className="w-full pl-9 pr-9 py-2.5 rounded-full bg-white border border-[#E5E7EB] text-xs text-[#111827] placeholder:text-[#9CA3AF] shadow-xs focus:outline-none focus:border-[#6D28D9]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111827] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#ECFDF5] border border-[#BBF7D0] text-xs font-semibold text-[#15803D] shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span>Live Launchpad</span>
          </div>
        </div>

        {/* Top 3 Most Anticipated Banner */}
        <section
          aria-label="Top 3 Most Anticipated"
          className="relative overflow-hidden rounded-[18px] sm:rounded-[22px] bg-[#0B1230] p-3.5 sm:p-5 md:p-6 lg:px-8 lg:py-6 shadow-[0_14px_40px_-12px_rgba(30,27,75,0.45)]"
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

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
            {/* Left Title + Dual CTAs */}
            <div className="max-w-md space-y-1.5 sm:space-y-2.5">
              <div className="text-xs sm:text-xs font-bold tracking-[0.12em] uppercase text-[#C4B5FD]">
                PLAZZA LAUNCHPAD
              </div>
              <h1 className="text-[20px] sm:text-2xl md:text-[32px] font-extrabold tracking-[-0.03em] text-white leading-tight">
                Top 3 Most Anticipated
              </h1>
              <p className="text-xs sm:text-[13px] md:text-[13.5px] text-[#CBD5E1] leading-snug sm:leading-relaxed">
                The upcoming launches with the highest demand on Plazza.
              </p>

              <div className="pt-1.5 sm:pt-2 flex flex-wrap items-center gap-2 sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter("Most Anticipated");
                    document
                      .getElementById("launchpad-today")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white hover:bg-[#F8FAFC] text-[#0F172A] text-xs sm:text-[12px] font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  <Rocket className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#6D28D9]" />
                  <span>Explore Launchpad</span>
                </button>
                <Link
                  href="/submit"
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/[0.1] hover:bg-white/[0.16] border border-white/15 text-white text-xs sm:text-[12px] font-semibold backdrop-blur-sm transition-colors"
                >
                  <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <span>Submit a Launch</span>
                </Link>
              </div>
            </div>

            {/* Right 3 Podium Cards (Side-by-Side 3 Columns on Mobile + Desktop) */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3.5 lg:w-[680px] shrink-0">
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
                const isFlashing = Boolean(flashingLikeIds[item.id]);
                const podiumFireTier = getFireTier(item.anticipatedK);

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
                    style={
                      isFlashing
                        ? undefined
                        : { animationDelay: `${((rank ?? 1) - 1) * 0.6}s` }
                    }
                    className={`${
                      isFlashing
                        ? "animate-launchpad-like-bounce z-20"
                        : "animate-launchpad-float"
                    } group relative hover:-translate-y-2.5 hover:scale-[1.03] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer will-change-transform`}
                  >
                    <CardFireAura
                      tier={podiumFireTier}
                      anticipatedK={
                        item.anticipatedK +
                        (joinedIds[item.id] ? 0.1 : 0) +
                        (upvotedIds[item.id] ? 0.1 : 0) +
                        (communityBonus[item.id] || 0)
                      }
                      size="podium"
                    />

                    <div
                      className={`relative z-10 h-full rounded-[12px] sm:rounded-[16px] border px-1.5 py-2.5 sm:p-4 flex flex-col items-center text-center shadow-[0_10px_28px_-8px_rgba(15,23,42,0.32)] transition-all duration-300 ${
                        isFlashing
                          ? "bg-gradient-to-b from-[#ECFDF5] via-[#D1FAE5] to-[#A7F3D0] border-[#10B981] ring-2 ring-[#34D399]/70 shadow-[0_14px_36px_-8px_rgba(16,185,129,0.6)]"
                          : cardStyle
                      }`}
                    >
                      {/* Rank Badge */}
                      <span
                        className={`absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 w-4.5 h-4.5 sm:w-6 sm:h-6 rounded-[5px] sm:rounded-[7px] flex items-center justify-center text-xs sm:text-xs font-bold ${
                          rank === 1
                            ? "bg-[#FACC15] text-[#422006] shadow-[0_2px_10px_rgba(250,204,21,0.6)]"
                            : "bg-white/90 text-[#475569] border border-[#E2E8F0]"
                        }`}
                      >
                        {rank === 1 ? <Crown className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" /> : rank}
                      </span>

                      {/* Tiered Fire Badge */}
                      <span
                        title={
                          podiumFireTier === "ultra"
                            ? "Ultra Anticipated (Green Fire)"
                            : "Highly Anticipated"
                        }
                        className={`absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 inline-flex items-center gap-0.5 px-1 sm:px-1.5 py-0.5 rounded-full text-xs sm:text-xs font-bold ${
                          podiumFireTier === "ultra"
                            ? "bg-[#ECFDF5] border border-[#6EE7B7] text-[#047857] shadow-[0_0_14px_rgba(16,185,129,0.45)]"
                            : "bg-gradient-to-r from-[#FFF7ED] to-[#FFEDD5] border border-[#FDBA74] text-[#EA580C] shadow-[0_0_14px_rgba(249,115,22,0.38)]"
                        }`}
                      >
                        <Flame
                          className={`w-2.5 h-2.5 sm:w-3 sm:h-3 animate-launchpad-flame ${
                            podiumFireTier === "ultra"
                              ? "text-[#10B981] fill-[#10B981]"
                              : "text-[#F97316] fill-[#F97316]"
                          }`}
                        />
                      </span>

                      <div className="mt-2 sm:mt-1 mb-1.5 sm:mb-2.5 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:-rotate-3">
                        <LaunchpadAppIcon iconKey={item.iconKey} size="lg" />
                      </div>

                      <div className="flex items-center justify-center gap-0.5 sm:gap-1 max-w-full">
                        <span className="text-xs sm:text-[13.5px] font-bold text-[#0F172A] truncate">
                          {item.name}
                        </span>
                        {item.verified && <VerifiedBadge />}
                      </div>

                      <span className="text-xs sm:text-xs text-[#64748B] mt-0.5 truncate max-w-full">
                        {item.category}
                      </span>

                      <div className="mt-2 sm:mt-2.5 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 w-full">
                        <button
                          type="button"
                          onClick={(e) => toggleUpvote(item.id, e)}
                          aria-label={`Upvote ${item.name}`}
                          aria-pressed={isUpvoted}
                          className={`inline-flex items-center justify-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-xs sm:text-xs font-bold transition-all active:scale-90 cursor-pointer ${
                            isUpvoted
                              ? "bg-[#16A34A] text-white shadow-[0_4px_14px_rgba(22,163,74,0.45)]"
                              : "bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#15803D] border border-[#BBF7D0]"
                          }`}
                        >
                          <ThumbsUp
                            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 ${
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
                          className={`inline-flex items-center justify-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-xs sm:text-xs font-semibold transition-all active:scale-90 cursor-pointer ${
                            isJoined
                              ? "bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white"
                              : "bg-[#EFEAFF] hover:bg-[#E4DCFF] text-[#6D28D9]"
                          }`}
                        >
                          {isJoined ? (
                            <>
                              <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                              <span>Joined</span>
                            </>
                          ) : (
                            <span>Waitlist</span>
                          )}
                        </button>
                      </div>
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
                    <span className="px-2 py-0.5 rounded-full bg-[#ECEEF4] text-xs font-bold text-[#374151]">
                      {todayCards.length}
                    </span>
                  </div>
                  <p className="text-xs text-[#6B7280]">
                    The products going live on Plazza today.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setViewAllSection("Today")}
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#374151] hover:text-[#6D28D9] transition-colors cursor-pointer shrink-0"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2 sm:gap-3">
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
                    <span className="px-2 py-0.5 rounded-full bg-[#ECEEF4] text-xs font-bold text-[#374151]">
                      {weekCards.length}
                    </span>
                  </div>
                  <p className="text-xs text-[#6B7280]">
                    Everything launching in the next 7 days.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setViewAllSection("This Week")}
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#374151] hover:text-[#6D28D9] transition-colors cursor-pointer shrink-0"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2 sm:gap-3">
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
                    <span className="px-2 py-0.5 rounded-full bg-[#ECEEF4] text-xs font-bold text-[#374151]">
                      {risingCards.length}
                    </span>
                  </div>
                  <p className="text-xs text-[#6B7280]">
                    Launches gaining momentum fast.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setViewAllSection("Rising")}
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#374151] hover:text-[#6D28D9] transition-colors cursor-pointer shrink-0"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2 sm:gap-3">
              {risingCards.map((item) => renderLaunchCard(item, "rising"))}
            </div>
          </section>
        )}
      </main>

      {/* View All Launches Pop-up Modal */}
      {viewAllSection && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`All ${viewAllSection} Launches`}
          className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setViewAllSection(null)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl p-6 space-y-4 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#111827]">
                  {viewAllSection === "Today"
                    ? "All Launches Today"
                    : viewAllSection === "This Week"
                    ? "All Launches This Week"
                    : "All Rising Launches"}
                </h3>
                <p className="text-xs text-[#6B7280]">
                  Live launch schedule, category, and community likes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewAllSection(null)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="divide-y divide-[#F1F5F9]">
              {(viewAllSection === "Today"
                ? todayCards
                : viewAllSection === "This Week"
                ? weekCards
                : risingCards
              ).map((item) => (
                <div
                  key={item.id}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <LaunchpadAppIcon iconKey={item.iconKey} size="md" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-bold text-[#111827] truncate">
                          {item.name}
                        </span>
                        {item.verified && <VerifiedBadge />}
                      </div>
                      <p className="text-xs text-[#6B7280] truncate">
                        {item.category} · {item.maker} · {item.scheduleLabel}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#15803D] text-xs font-bold">
                      {getAnticipatedLabel(item)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setViewAllSection(null);
                        setSelectedLaunch(item);
                      }}
                      className="px-3 py-1.5 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold cursor-pointer"
                    >
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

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
                <div className="text-xs text-[#6B7280]">Anticipated</div>
                <div className="mt-0.5 flex items-center gap-1 text-base font-bold text-[#111827]">
                  <Flame className="w-4 h-4 text-[#F97316] fill-[#F97316]" />
                  {getAnticipatedLabel(selectedLaunch)}
                </div>
              </div>
              <div className="rounded-xl bg-[#F9FAFB] border border-[#E5E7EB] p-3">
                <div className="text-xs text-[#6B7280]">Launch Window</div>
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
