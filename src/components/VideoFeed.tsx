"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  ExternalLink,
  Download,
  Star,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Plus,
  Check,
  ChevronUp,
  ChevronDown,
  Trophy,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Landmark,
  Palette,
  Zap,
  GraduationCap,
  Gamepad2,
  Briefcase,
  Code2,
  Layers,
  Award,
  Sun,
  Moon,
  BookOpen,
} from "lucide-react";
import { useAtlas } from "./AtlasProvider";
import { AtlasLogo } from "./AtlasLogo";
import { CATEGORIES } from "@/lib/seed-data";
import { Category } from "@/lib/types";
import { VideoMotionStage } from "./VideoMotionStage";
import { CommentDrawer } from "./CommentDrawer";

const CATEGORY_ICONS: Record<Category, React.ComponentType<{ className?: string }>> = {
  All: Layers,
  AI: Cpu,
  Finance: Landmark,
  Design: Palette,
  Productivity: Zap,
  Education: GraduationCap,
  Games: Gamepad2,
  Business: Briefcase,
  "Developer Tools": Code2,
};

const LIVE_MEDIA_POSTS: { app: string; color: string; time: string }[] = [
  { app: "Notion", color: "#E2E8F0", time: "just now" },
  { app: "Figma", color: "#A259FF", time: "12s ago" },
  { app: "Duolingo", color: "#58CC02", time: "28s ago" },
  { app: "ChatGPT", color: "#10A37F", time: "45s ago" },
  { app: "Spotify", color: "#1ED760", time: "1m ago" },
  { app: "Canva", color: "#00C4CC", time: "2m ago" },
  { app: "Cursor", color: "#6366F1", time: "3m ago" },
  { app: "Linear", color: "#5E6AD2", time: "4m ago" },
  { app: "CapCut", color: "#38BDF8", time: "5m ago" },
  { app: "Raycast", color: "#FF6363", time: "6m ago" },
];

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return String(n);
}

export function VideoFeed({ isActive = true }: { isActive?: boolean }) {
  const {
    videos,
    products,
    profiles,
    likedVideoIds,
    savedProductIds,
    followedProfileIds,
    toggleLike,
    toggleSave,
    toggleFollow,
    showToast,
    theatreTheme,
    toggleTheatreTheme,
  } = useAtlas();
  const isDark = theatreTheme === "dark";

  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [pausedMap, setPausedMap] = useState<Record<string, boolean>>({});
  const [isMuted, setIsMuted] = useState(true);
  const progressBarRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [commentVideoId, setCommentVideoId] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wheelTouchStartX = useRef<number | null>(null);

  const activeCategoryIndex = CATEGORIES.indexOf(activeCategory);

  const stepCategoryWheel = (delta: -1 | 1) => {
    const nextIdx = (activeCategoryIndex + delta + CATEGORIES.length) % CATEGORIES.length;
    setActiveCategory(CATEGORIES[nextIdx]);
  };

  const handleSelectCategory = (cat: Category) => {
    setActiveCategory(cat);
  };

  const getWheelOffset = (idx: number) => {
    const len = CATEGORIES.length;
    let offset = idx - activeCategoryIndex;
    if (offset > len / 2) offset -= len;
    if (offset < -len / 2) offset += len;
    return offset;
  };

  const approvedProductsMap = useMemo(() => {
    return new Map(
      products.filter((p) => p.status === "approved").map((p) => [p.id, p])
    );
  }, [products]);

  const filteredVideos = useMemo(() => {
    return videos.filter((v) => {
      const prod = approvedProductsMap.get(v.productId);
      if (!prod) return false;
      if (activeCategory !== "All" && prod.category !== activeCategory) {
        return false;
      }
      return true;
    });
  }, [videos, approvedProductsMap, activeCategory]);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-index"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      { root, threshold: 0.65 }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [filteredVideos]);

  useEffect(() => {
    setActiveIndex(0);
    containerRef.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [activeCategory]);

  const scrollToCard = (idx: number) => {
    const clamped = Math.max(0, Math.min(idx, filteredVideos.length - 1));
    cardRefs.current[clamped]?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (commentVideoId) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        scrollToCard(activeIndex + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        scrollToCard(activeIndex - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const activeCommentVideo =
    videos.find((v) => v.id === commentVideoId) || null;
  const activeCommentProduct = activeCommentVideo
    ? approvedProductsMap.get(activeCommentVideo.productId)
    : null;

  const activeVideo = filteredVideos[activeIndex];
  const activeProduct = activeVideo
    ? approvedProductsMap.get(activeVideo.productId)
    : null;

  return (
    <div
      className={`relative h-full md:h-[100dvh] w-full flex flex-col overflow-hidden transition-colors duration-300 ${
        isDark ? "bg-[#060608]" : "bg-[#F8F9FA]"
      }`}
    >
      {/* Subtle Ambient Color Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: activeProduct
            ? `radial-gradient(circle at 50% 48%, ${activeProduct.accentColor}${
                isDark ? "22" : "18"
              } 0%, transparent 62%)`
            : undefined,
        }}
      />

      {/* DESKTOP ONLY: Left-Edge Full-Height Portrait Bar with Sideways Scrolling Feed ("<App> posted media!") */}
      <aside
        aria-label="Live app media activity"
        className={`hidden lg:flex fixed left-0 inset-y-0 z-30 w-11 h-[100dvh] border-r flex-col items-center py-4 pointer-events-none select-none overflow-hidden backdrop-blur-xl ${
          isDark
            ? "bg-white/[0.04] border-white/10 text-zinc-200"
            : "bg-white/85 border-[#DADCE0] text-[#0F172A] shadow-sm"
        }`}
      >
        <span
          className="w-2 h-2 rounded-full bg-[#34A853] animate-pulse shrink-0 mb-2"
          aria-hidden="true"
        />

        <div className="flex-1 w-full overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]">
          <div className="flex flex-col items-center animate-theatre-ticker">
            {[...LIVE_MEDIA_POSTS, ...LIVE_MEDIA_POSTS].map((entry, i) => (
              <div
                key={`${entry.app}-${i}`}
                style={{ writingMode: "vertical-rl" }}
                className="rotate-180 flex items-center gap-2.5 py-6 whitespace-nowrap text-[13px] tracking-wide"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: entry.color }}
                />
                <span>
                  <strong className="font-semibold">{entry.app}</strong>{" "}
                  <span className={isDark ? "text-zinc-400" : "text-[#475569]"}>
                    posted media!
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Futuristic Frosted Glass Top HUD Header */}
      <header className="absolute top-0 inset-x-0 z-40 pointer-events-none [transform:translate3d(0,0,2px)]">
        <div
          className={`pt-[calc(env(safe-area-inset-top)+6px)] pb-1 px-2 md:pt-4 md:pb-7 md:px-8 pointer-events-auto transition-colors duration-300 ${
            isDark
              ? "bg-transparent md:bg-gradient-to-b md:from-black/75 md:via-black/30 md:to-transparent"
              : "bg-gradient-to-b from-[#F8F9FA]/90 via-[#F8F9FA]/55 to-transparent"
          }`}
        >
          <div className="max-w-5xl mx-auto flex flex-col gap-1 md:gap-2.5">
            {/* Top Telemetry Row */}
            <div className="flex items-center justify-between gap-2">
              {/* Brand Wordmark + Live Pulse */}
              <Link
                href="/"
                className={`flex items-center gap-2 px-2.5 py-1 md:px-3 md:py-1.5 rounded-full backdrop-blur-xl shadow-xs group transition-colors ${
                  isDark
                    ? "bg-white/[0.08] hover:bg-white/[0.14]"
                    : "bg-white/85 hover:bg-white border border-[#DADCE0]/70"
                }`}
              >
                <AtlasLogo size="xs" className="md:w-6 md:h-6" />
                <span
                  className={`font-plazza font-extrabold tracking-[0.16em] text-[10px] md:text-xs ${
                    isDark ? "text-white" : "text-[#202124]"
                  }`}
                >
                  <span className="md:hidden">THEATRE</span>
                  <span className="hidden md:inline">PLAZZA</span>
                </span>
                <span
                  className={`inline-flex items-center gap-1 pl-1.5 border-l text-[9px] md:text-[10px] font-mono ${
                    isDark
                      ? "border-white/15 text-[#81C995]"
                      : "border-[#E8EAED] text-[#137333]"
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34A853] animate-pulse" />
                  LIVE
                </span>
              </Link>

              {/* Right Controls: Theme Toggle + Top 100 */}
              <div className="flex items-center gap-2">
                <Link
                  href="/magazines"
                  aria-label="Open PLAZZA Magazines"
                  title="Magazines"
                  className={`w-7 h-7 md:w-8 md:h-8 rounded-full backdrop-blur-xl flex items-center justify-center transition-all ${
                    isDark
                      ? "bg-white/[0.1] hover:bg-white/[0.18] text-white"
                      : "bg-white/90 hover:bg-white border border-[#DADCE0] text-[#202124] shadow-xs"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5 md:w-4 md:h-4" />
                </Link>

                <button
                  type="button"
                  onClick={toggleTheatreTheme}
                  aria-label={isDark ? "Switch Theatre to light mode" : "Switch Theatre to dark mode"}
                  title={isDark ? "Light mode" : "Dark mode"}
                  className={`w-7 h-7 md:w-8 md:h-8 rounded-full backdrop-blur-xl flex items-center justify-center transition-all cursor-pointer ${
                    isDark
                      ? "bg-white/[0.1] hover:bg-white/[0.18] text-amber-300"
                      : "bg-white/90 hover:bg-white border border-[#DADCE0] text-[#202124] shadow-xs"
                  }`}
                >
                  {isDark ? (
                    <Sun className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  )}
                </button>

                <Link
                  href="/rankings"
                  className="group relative inline-flex items-center gap-1.5 px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-full bg-gradient-to-r from-[#9333EA] via-[#1D4ED8] to-[#00D4FF] p-[1.5px] shadow-[0_0_20px_-3px_rgba(147,51,234,0.55)] hover:shadow-[0_0_26px_-2px_rgba(0,212,255,0.75)] transition-all"
                >
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 md:px-2.5 md:py-0.5 rounded-full backdrop-blur-xl text-[10px] md:text-xs font-semibold transition-colors ${
                      isDark
                        ? "bg-[#090B10]/90 text-white"
                        : "bg-white/95 text-[#202124]"
                    }`}
                  >
                    <Trophy className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#00D4FF] fill-[#00D4FF]/20 group-hover:scale-110 transition-transform" />
                    <span className="tracking-wide">TOP 100</span>
                    <span className="text-[9px] font-mono text-[#A855F7] font-bold">▲</span>
                  </span>
                </Link>
              </div>
            </div>

            {/* Apple Scroll Wheel 5-Item Category Carousel */}
            <div
              data-no-page-swipe="true"
              onWheel={(e) => {
                const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
                if (Math.abs(delta) > 12) {
                  stepCategoryWheel(delta > 0 ? 1 : -1);
                }
              }}
              onTouchStart={(e) => {
                wheelTouchStartX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (wheelTouchStartX.current === null) return;
                const dx = e.changedTouches[0].clientX - wheelTouchStartX.current;
                wheelTouchStartX.current = null;
                if (Math.abs(dx) > 28) {
                  stepCategoryWheel(dx < 0 ? 1 : -1);
                }
              }}
              className="relative flex items-center justify-center gap-1.5 max-w-3xl mx-auto w-full select-none"
            >
              <button
                type="button"
                onClick={() => stepCategoryWheel(-1)}
                aria-label="Previous category"
                className={`hidden sm:flex w-7 h-7 shrink-0 rounded-full backdrop-blur-xl items-center justify-center transition-all cursor-pointer ${
                  isDark
                    ? "bg-white/[0.08] text-zinc-300 hover:text-white hover:bg-white/[0.16]"
                    : "bg-white/85 border border-[#DADCE0] text-[#5F6368] hover:text-[#202124] hover:bg-white shadow-xs"
                }`}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              <div
                style={{ perspective: "820px" }}
                className="relative flex-1 h-10 md:h-11 overflow-hidden [--wheel-step:92px] sm:[--wheel-step:116px] md:[--wheel-step:132px] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
              >
                {CATEGORIES.map((cat, idx) => {
                  const offset = getWheelOffset(idx);
                  const active = offset === 0;
                  const absOffset = Math.abs(offset);
                  const isHiddenBack = absOffset >= 4;
                  const CatIcon = CATEGORY_ICONS[cat];

                  const arcX =
                    offset === 0
                      ? 0
                      : offset - Math.sign(offset) * (absOffset >= 2 ? 0.14 : 0);
                  const z =
                    offset === 0
                      ? 24
                      : absOffset === 1
                      ? -10
                      : absOffset === 2
                      ? -34
                      : -60;
                  const scale =
                    offset === 0
                      ? 1.08
                      : absOffset === 1
                      ? 0.91
                      : absOffset === 2
                      ? 0.76
                      : 0.62;
                  const rotY = offset * -18;
                  const opacity =
                    offset === 0
                      ? 1
                      : absOffset === 1
                      ? 0.78
                      : absOffset === 2
                      ? 0.45
                      : 0;

                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleSelectCategory(cat)}
                      aria-hidden={absOffset > 2}
                      tabIndex={absOffset <= 2 ? 0 : -1}
                      style={{
                        left: "50%",
                        top: "50%",
                        transform: `translate3d(calc(-50% + ${arcX} * var(--wheel-step)), -50%, ${z}px) scale(${scale}) rotateY(${rotY}deg)`,
                        zIndex: 30 - absOffset * 5,
                        opacity,
                        visibility: isHiddenBack ? "hidden" : "visible",
                        pointerEvents: absOffset <= 2 ? "auto" : "none",
                        transition: isHiddenBack
                          ? "none"
                          : "transform 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 340ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 340ms ease",
                      }}
                      className={`absolute inline-flex items-center gap-1.5 px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[10px] md:text-xs font-medium backdrop-blur-xl cursor-pointer whitespace-nowrap will-change-transform ${
                        active
                          ? "bg-gradient-to-r from-[#9333EA] via-[#1D4ED8] to-[#00D4FF] text-white shadow-[0_6px_22px_rgba(29,78,216,0.48)] font-semibold"
                          : isDark
                          ? "bg-white/[0.08] text-zinc-300 hover:bg-white/[0.16] hover:text-white"
                          : "bg-white/85 text-[#5F6368] border border-[#DADCE0]/70 hover:bg-white hover:text-[#202124] shadow-xs"
                      }`}
                    >
                      <CatIcon
                        className={`w-3 h-3 md:w-3.5 md:h-3.5 ${
                          active
                            ? "text-white"
                            : isDark
                            ? "text-[#38BDF8]"
                            : "text-[#1D4ED8]"
                        }`}
                      />
                      <span>{cat}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => stepCategoryWheel(1)}
                aria-label="Next category"
                className={`hidden sm:flex w-7 h-7 shrink-0 rounded-full backdrop-blur-xl items-center justify-center transition-all cursor-pointer ${
                  isDark
                    ? "bg-white/[0.08] text-zinc-300 hover:text-white hover:bg-white/[0.16]"
                    : "bg-white/85 border border-[#DADCE0] text-[#5F6368] hover:text-[#202124] hover:bg-white shadow-xs"
                }`}
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Snap-Scrolling Vertical Video Container */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-scroll snap-y snap-mandatory no-scrollbar relative z-10"
      >
        {filteredVideos.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center px-6 text-center">
            <Sparkles className="w-8 h-8 text-[#38BDF8] md:text-[#1D4ED8] mb-3" />
            <h2 className="text-lg font-serif text-white md:text-[#202124]">
              No showcases match this filter
            </h2>
            <p className="text-sm text-zinc-400 md:text-[#5F6368] mt-1 max-w-sm">
              Try switching back to All categories or explore the Global Rankings.
            </p>
            <button
              onClick={() => {
                setActiveCategory("All");
              }}
              className="mt-4 px-4 py-2 rounded-full bg-[#1D4ED8] text-white text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredVideos.map((video, idx) => {
            const product = approvedProductsMap.get(video.productId);
            if (!product) return null;
            const creator = profiles.find((p) => p.id === video.creatorId);
            const isCurrent = idx === activeIndex;
            const isPaused = Boolean(pausedMap[video.id]);
            const isPlaying = isActive && isCurrent && !isPaused;
            const isLiked = likedVideoIds.includes(video.id);
            const isSaved = savedProductIds.includes(product.id);
            const isFollowing = followedProfileIds.includes(video.creatorId);
            const isNearActive = Math.abs(idx - activeIndex) <= 1;

            return (
              <section
                key={video.id}
                ref={(el) => {
                  cardRefs.current[idx] = el as HTMLDivElement | null;
                }}
                data-index={idx}
                className="relative h-full md:h-[100dvh] w-full snap-start snap-always flex items-center justify-center px-0 md:px-6"
              >
                {/* Centered Cinema Wrapper */}
                <div className="relative w-full h-full md:w-auto md:h-auto flex items-center justify-center md:mt-8">
                  {/* Borderless Cinema Video Frame on Desktop with Dynamic Video-Matched Shadow */}
                  <div
                    style={
                      {
                        "--video-glow": `${product.accentColor}66`,
                        "--video-glow-soft": `${product.accentColor}38`,
                      } as React.CSSProperties
                    }
                    className={`relative isolate w-full h-full md:w-[420px] lg:w-[440px] md:h-[calc(100dvh-204px)] md:rounded-[28px] overflow-hidden border-0 md:shadow-[0_0_52px_-8px_var(--video-glow),0_22px_68px_-14px_var(--video-glow-soft)] bg-[#090A0E] md:transition-[transform,opacity] md:duration-300 md:ease-out ${
                      isCurrent ? "opacity-100 md:scale-100" : "opacity-65 md:scale-[0.98]"
                    }`}
                  >
                  {/* Tap to Pause / Play */}
                  <div
                    className="absolute inset-0 z-0 cursor-pointer [transform:translate3d(0,0,0)]"
                    onClick={() =>
                      setPausedMap((prev) => ({
                        ...prev,
                        [video.id]: !prev[video.id],
                      }))
                    }
                  >
                    {isNearActive ? (
                      <VideoMotionStage
                        video={video}
                        product={product}
                        isPlaying={isPlaying}
                        isMuted={isMuted}
                        onProgress={(pct) => {
                          const bar = progressBarRefs.current[video.id];
                          if (bar) {
                            bar.style.transform = `scaleX(${Math.max(0, Math.min(1, pct / 100))})`;
                          }
                        }}
                      />
                    ) : (
                      <div
                        className="w-full h-full"
                        style={{
                          background: `radial-gradient(circle at 50% 35%, ${product.accentColor}26, #0B0D13 55%, #050608 100%)`,
                        }}
                      />
                    )}
                  </div>

                  {/* Center Pause Indicator */}
                  {isPaused && (
                    <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-white/90 backdrop-blur-md shadow-xl flex items-center justify-center">
                        <Play className="w-7 h-7 text-[#202124] fill-[#202124] ml-0.5" />
                      </div>
                    </div>
                  )}

                  {/* Bottom Gradient Scrim for crisp white text */}
                  <div className="absolute inset-x-0 bottom-0 h-[360px] bg-gradient-to-t from-black/95 via-black/65 to-transparent z-10 pointer-events-none [transform:translate3d(0,0,1px)]" />

                  {/* Right Vertical Action Rail */}
                  <div className="absolute right-2.5 bottom-3 md:right-3.5 md:bottom-6 z-30 flex flex-col items-center gap-2.5 md:gap-3.5 [transform:translate3d(0,0,2px)]">
                    <div className="relative mb-1">
                      <Link
                        href={`/creators/${product.developerUsername}`}
                        className={`w-11 h-11 rounded-full bg-gradient-to-br ${
                          creator?.avatarColor || "from-[#4285F4] to-[#1D4ED8]"
                        } ring-2 ring-white/25 flex items-center justify-center text-xs font-bold text-white shadow-lg`}
                      >
                        {creator?.avatarInitials || product.logoText}
                      </Link>
                      <button
                        onClick={() => toggleFollow(video.creatorId)}
                        aria-label={isFollowing ? "Unfollow creator" : "Follow creator"}
                        className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-[#090A0E] transition-colors ${
                          isFollowing
                            ? "bg-[#34A853] text-white"
                            : "bg-[#1D4ED8] text-white"
                        }`}
                      >
                        {isFollowing ? (
                          <Check className="w-3 h-3 stroke-[3]" />
                        ) : (
                          <Plus className="w-3 h-3 stroke-[3]" />
                        )}
                      </button>
                    </div>

                    <button
                      onClick={() => toggleLike(video.id)}
                      className="flex flex-col items-center gap-1 group"
                      aria-label="Like video"
                    >
                      <div
                        className={`w-11 h-11 rounded-full flex items-center justify-center transition-[transform,background-color] duration-150 ${
                          isLiked
                            ? "bg-[#EA4335]/25 text-[#EA4335] scale-105"
                            : "bg-black/55 text-white group-hover:bg-white/15"
                        }`}
                      >
                        <Heart
                          className={`w-5 h-5 ${isLiked ? "fill-[#EA4335]" : ""}`}
                        />
                      </div>
                      <span className="text-[11px] font-mono text-zinc-200">
                        {formatCount(video.likesCount)}
                      </span>
                    </button>

                    <button
                      onClick={() => setCommentVideoId(video.id)}
                      className="flex flex-col items-center gap-1 group"
                      aria-label="Open comments"
                    >
                      <div className="w-11 h-11 rounded-full bg-black/55 text-white flex items-center justify-center group-hover:bg-white/15 transition-colors">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono text-zinc-200">
                        {formatCount(video.commentsCount)}
                      </span>
                    </button>

                    <button
                      onClick={() => toggleSave(product.id)}
                      className="flex flex-col items-center gap-1 group"
                      aria-label="Save product"
                    >
                      <div
                        className={`w-11 h-11 rounded-full flex items-center justify-center transition-[transform,background-color] duration-150 ${
                          isSaved
                            ? "bg-[#FBBC04]/25 text-[#FBBC04]"
                            : "bg-black/55 text-white group-hover:bg-white/15"
                        }`}
                      >
                        <Bookmark
                          className={`w-5 h-5 ${isSaved ? "fill-[#FBBC04]" : ""}`}
                        />
                      </div>
                      <span className="text-[11px] font-mono text-zinc-200">
                        {formatCount(product.savesCount)}
                      </span>
                    </button>

                    <button
                      onClick={() => {
                        const url = `${window.location.origin}/product/${product.slug}`;
                        navigator.clipboard?.writeText(url).catch(() => {});
                        showToast(`Link copied for ${product.name}`);
                      }}
                      className="flex flex-col items-center gap-1 group"
                      aria-label="Share product"
                    >
                      <div className="w-11 h-11 rounded-full bg-black/55 text-white flex items-center justify-center group-hover:bg-white/15 transition-colors">
                        <Share2 className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono text-zinc-200">
                        {formatCount(video.sharesCount)}
                      </span>
                    </button>

                    <button
                      onClick={() => setIsMuted((m) => !m)}
                      className="w-9 h-9 rounded-full bg-black/55 text-zinc-200 hover:text-white flex items-center justify-center transition-colors"
                      aria-label={isMuted ? "Unmute" : "Mute"}
                    >
                      {isMuted ? (
                        <VolumeX className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Bottom-Left Product Overlay */}
                  <div className="absolute left-3.5 right-16 bottom-3 md:left-5 md:right-20 md:bottom-6 z-30 flex flex-col gap-2 md:gap-2.5 [transform:translate3d(0,0,2px)]">
                    <div className="flex flex-wrap items-center gap-2">
                      {video.isSponsored && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FBBC04] text-[#202124] text-[10px] font-bold tracking-wider uppercase">
                          Sponsored
                        </span>
                      )}
                      <Link
                        href="/rankings"
                        className="inline-flex items-center p-[1px] rounded-full bg-gradient-to-r from-[#FBBC04]/80 via-[#1D4ED8]/80 to-[#34A853]/80 shadow-[0_0_16px_-3px_rgba(29,78,216,0.55)] hover:scale-105 transition-transform"
                      >
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#090B10]/92 text-[10px] font-mono uppercase tracking-wider">
                          <Award
                            className={`w-3 h-3 ${
                              product.rankPosition === 1
                                ? "text-[#FBBC04]"
                                : product.rankPosition === 2
                                ? "text-slate-200"
                                : "text-amber-400"
                            }`}
                          />
                          <span className="font-bold text-white">
                            #{product.rankPosition}
                          </span>
                          <span className="text-zinc-300">
                            {product.category}
                          </span>
                        </span>
                      </Link>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/45 border border-white/15 text-[#FBBC04] text-[11px] font-mono">
                        <Star className="w-3 h-3 fill-[#FBBC04] text-[#FBBC04]" />
                        {product.ratingAvg.toFixed(2)}
                      </span>
                    </div>

                    <Link
                      href={`/product/${product.slug}`}
                      className="flex items-center gap-3 group"
                    >
                      <div
                        className={`w-11 h-11 rounded-xl ${product.logoBg} flex items-center justify-center font-serif font-bold text-white text-sm shadow-lg shrink-0 border border-white/25`}
                      >
                        {product.logoText}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h2 className="text-base font-semibold text-white group-hover:text-[#38BDF8] transition-colors truncate">
                            {product.name}
                          </h2>
                          <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/15 text-zinc-200">
                            {product.type}
                          </span>
                        </div>
                        <p className="text-[11px] sm:text-xs text-zinc-200 line-clamp-2 leading-snug">
                          {product.tagline}
                        </p>
                      </div>
                    </Link>

                    <p className="text-[11px] sm:text-xs text-zinc-200 leading-relaxed line-clamp-3">
                      {video.caption}
                    </p>

                    <div className="flex items-center gap-2 pt-0.5">
                      <a
                        href={product.downloadUrl || product.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 md:py-2.5 px-3 md:px-4 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-[11px] sm:text-xs transition-colors shadow-lg whitespace-nowrap"
                      >
                        {product.type === "app" ? (
                          <>
                            <Download className="w-3.5 h-3.5" />
                            <span>Download App</span>
                          </>
                        ) : (
                          <>
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Visit Website</span>
                          </>
                        )}
                      </a>
                      <Link
                        href={`/product/${product.slug}`}
                        className="px-3 md:px-4 py-2 md:py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 backdrop-blur-md text-[11px] sm:text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        Reviews ({formatCount(product.reviewCount)})
                      </Link>
                    </div>
                  </div>

                  {/* Playback Progress Bar */}
                  <div className="absolute bottom-0 inset-x-0 h-1 bg-white/15 z-40 overflow-hidden [transform:translate3d(0,0,3px)]">
                    <div
                      ref={(el) => {
                        progressBarRefs.current[video.id] = el;
                      }}
                      className="h-full w-full bg-[#1D4ED8] origin-left will-change-transform"
                      style={{ transform: "scaleX(0)" }}
                    />
                  </div>
                </div>

                {/* Desktop Prev/Next Controls (floating beside centered video) */}
                <div className="hidden md:flex flex-col gap-2.5 md:absolute md:-right-16 md:top-1/2 md:-translate-y-1/2 z-20">
                  <button
                    onClick={() => scrollToCard(idx - 1)}
                    disabled={idx === 0}
                    className={`w-11 h-11 rounded-full backdrop-blur-xl shadow-sm flex items-center justify-center disabled:opacity-30 transition-all ${
                      isDark
                        ? "bg-white/[0.08] border border-white/15 text-white hover:bg-white/[0.16]"
                        : "bg-white/90 border border-[#DADCE0] text-[#202124] hover:bg-white"
                    }`}
                    aria-label="Previous video"
                  >
                    <ChevronUp className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() =>
                      setPausedMap((prev) => ({
                        ...prev,
                        [video.id]: !prev[video.id],
                      }))
                    }
                    className={`w-11 h-11 rounded-full backdrop-blur-xl shadow-sm flex items-center justify-center transition-all ${
                      isDark
                        ? "bg-white/[0.08] border border-white/15 text-white hover:bg-white/[0.16]"
                        : "bg-white/90 border border-[#DADCE0] text-[#202124] hover:bg-white"
                    }`}
                    aria-label={isPaused ? "Play" : "Pause"}
                  >
                    {isPaused ? (
                      <Play className="w-4 h-4" />
                    ) : (
                      <Pause className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={() => scrollToCard(idx + 1)}
                    disabled={idx === filteredVideos.length - 1}
                    className={`w-11 h-11 rounded-full backdrop-blur-xl shadow-sm flex items-center justify-center disabled:opacity-30 transition-all ${
                      isDark
                        ? "bg-white/[0.08] border border-white/15 text-white hover:bg-white/[0.16]"
                        : "bg-white/90 border border-[#DADCE0] text-[#202124] hover:bg-white"
                    }`}
                    aria-label="Next video"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </button>
                  <div
                    className={`text-[10px] font-mono text-center mt-0.5 ${
                      isDark ? "text-zinc-400" : "text-[#5F6368]"
                    }`}
                  >
                    {idx + 1}/{filteredVideos.length}
                  </div>
                </div>
                </div>
              </section>
            );
          })
        )}
      </div>

      {/* Comment Drawer */}
      <CommentDrawer
        video={activeCommentVideo}
        productName={activeCommentProduct?.name || "Product"}
        onClose={() => setCommentVideoId(null)}
      />
    </div>
  );
}
