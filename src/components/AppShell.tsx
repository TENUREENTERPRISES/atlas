"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Video,
  Trophy,
  Plus,
  Rocket,
  Droplets,
  User,
  CheckCircle2,
  Sparkles,
  ChevronUp,
  LogIn,
  BookOpen,
  Zap,
  Newspaper,
} from "lucide-react";
import { useAtlas } from "./AtlasProvider";
import { AtlasLogo } from "./AtlasLogo";
import { VideoFeed } from "./VideoFeed";
import WeeklyPage from "@/app/weekly/page";
import TrendingPage from "@/app/trending/page";
import RankingsPage from "@/app/rankings/page";
import LaunchpadPage from "@/app/launchpad/page";
import SubmitProductPage from "@/app/submit/page";
import MagazinesPage from "@/app/magazines/page";
import RaisePage from "@/app/raise/page";

const ISLAND_NAV = [
  { href: "/weekly", desktopHref: "/weekly", label: "Weekly", mobileLabel: "Weekly", icon: Newspaper },
  { href: "/theatre", desktopHref: "/theatre", label: "Theatre", mobileLabel: "Theatre", icon: Video },
  { href: "/trending", desktopHref: "/trending", label: "Trending", mobileLabel: "Trending", icon: Zap },
  { href: "/rankings", desktopHref: "/rankings", label: "Rankings", mobileLabel: "Rankings", icon: Trophy },
  { href: "/magazines", desktopHref: "/magazines", label: "Magazines", mobileLabel: "Magazines", icon: BookOpen },
  { href: "/submit", desktopHref: "/submit", label: "Submit", mobileLabel: "Submit", icon: Plus, isCircle: true },
  { href: "/launchpad", desktopHref: "/launchpad", label: "Launchpad", mobileLabel: "Launch", icon: Rocket },
  { href: "/raise", desktopHref: "/raise", label: "Raise", mobileLabel: "Raise", icon: Droplets },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, isHydrated, toastMessage, isSupabaseLive, theatreTheme } = useAtlas();
  const [islandExpanded, setIslandExpanded] = useState(false);

  const isPublicRoute =
    pathname === "/" || pathname === "/auth" || pathname.startsWith("/auth/");

  useEffect(() => {
    if (isHydrated && !currentUser && !isPublicRoute) {
      router.replace(`/auth?next=${encodeURIComponent(pathname)}`);
    }
  }, [isHydrated, currentUser, isPublicRoute, pathname, router]);

  const routeTabIndex = ISLAND_NAV.findIndex((item) => item.href === pathname);
  const isMainTabRoute = routeTabIndex !== -1;

  const [mobileTabIdx, setMobileTabIdx] = useState(
    routeTabIndex !== -1 ? routeTabIndex : 0
  );

  const deckRef = useRef<HTMLDivElement | null>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isSyncingScrollRef = useRef(false);

  useEffect(() => {
    setIslandExpanded(false);
    if (routeTabIndex !== -1) {
      setMobileTabIdx(routeTabIndex);
      const deck = deckRef.current;
      if (deck && deck.clientWidth > 0) {
        isSyncingScrollRef.current = true;
        deck.scrollTo({
          left: routeTabIndex * deck.clientWidth,
          behavior: "auto",
        });
        requestAnimationFrame(() => {
          isSyncingScrollRef.current = false;
        });
      }
    }
  }, [pathname, routeTabIndex]);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck || !isMainTabRoute) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isSyncingScrollRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-panel-index"));
            if (!Number.isNaN(idx)) {
              setMobileTabIdx(idx);
              const targetHref = ISLAND_NAV[idx]?.href;
              if (
                targetHref &&
                typeof window !== "undefined" &&
                window.location.pathname !== targetHref
              ) {
                window.history.replaceState(null, "", targetHref);
              }
            }
          }
        });
      },
      { root: deck, threshold: 0.6 }
    );

    panelRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isMainTabRoute]);

  const switchMobileTab = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(nextIdx, ISLAND_NAV.length - 1));
    setMobileTabIdx(clamped);
    const targetHref = ISLAND_NAV[clamped].href;
    if (typeof window !== "undefined" && window.location.pathname !== targetHref) {
      window.history.replaceState(null, "", targetHref);
    }
    const deck = deckRef.current;
    if (deck) {
      deck.scrollTo({
        left: clamped * deck.clientWidth,
        behavior: "smooth",
      });
    }
  };

  const isFeed = isMainTabRoute
    ? ISLAND_NAV[mobileTabIdx]?.href === "/theatre"
    : pathname === "/theatre" || pathname === "/discover";
  const isFeedDark = isFeed && theatreTheme === "dark";

  useEffect(() => {
    if (typeof document === "undefined") return;
    const html = document.documentElement;
    const body = document.body;
    const shouldLockViewport = pathname === "/" || isFeed;
    if (!shouldLockViewport) return;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverscroll = body.style.overscrollBehavior;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    body.style.overscrollBehavior = "none";

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overscrollBehavior = prevBodyOverscroll;
    };
  }, [pathname, isFeed]);

  if (!isPublicRoute && (!isHydrated || !currentUser)) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] text-[#202124] flex items-center justify-center px-4">
        <div className="w-full max-w-sm rounded-3xl bg-white border border-[#E6E8EE] p-7 text-center space-y-4 shadow-sm">
          <AtlasLogo size="md" className="mx-auto" />
          <div className="space-y-1">
            <h1 className="text-lg font-bold text-[#111827]">
              Sign in to continue
            </h1>
            <p className="text-xs text-[#6B7280]">
              Create an account or sign in to explore PLAZZA beyond the home page.
            </p>
          </div>
          <Link
            href={`/auth?next=${encodeURIComponent(pathname)}`}
            className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-5 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold transition-colors"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In / Create Account</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col relative overflow-x-clip ${
        pathname === "/" || isFeed
          ? "h-[100dvh] overflow-hidden overscroll-none"
          : "min-h-screen"
      } ${
        isFeedDark ? "bg-[#060608] text-white" : "bg-[#F8F9FA] text-[#202124]"
      }`}
    >
      {/* Subtle Google Blue/Green Ambient Top Glow (desktop & non-feed pages) */}
      {!isFeed && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 h-[360px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-15%,rgba(29,78,216,0.09),transparent)] z-0"
        />
      )}

      {/* MOBILE ONLY: Native 120Hz Compositor Scroll-Snap 4-Panel Deck */}
      {isMainTabRoute ? (
        <div className="md:hidden w-full h-[100dvh] pb-[calc(56px+env(safe-area-inset-bottom))] overflow-hidden relative z-10">
          <div
            ref={deckRef}
            className="flex w-full h-full overflow-x-auto snap-x snap-mandatory no-scrollbar overscroll-x-contain will-change-scroll [transform:translateZ(0)]"
          >
            {/* Panel 0: Weekly */}
            <div
              ref={(el) => {
                panelRefs.current[0] = el;
              }}
              data-panel-index={0}
              className="w-full shrink-0 snap-start snap-always h-full overflow-y-auto overscroll-y-contain pb-8 bg-[#F7F8FC] [contain:layout_paint]"
            >
              <WeeklyPage />
            </div>

            {/* Panel 1: Theatre */}
            <div
              ref={(el) => {
                panelRefs.current[1] = el;
              }}
              data-panel-index={1}
              className={`w-full shrink-0 snap-start snap-always h-full overflow-hidden [contain:layout_paint] ${
                isFeedDark ? "bg-[#060608]" : "bg-[#F8F9FA]"
              }`}
            >
              <VideoFeed isActive={mobileTabIdx === 1} />
            </div>

            {/* Panel 2: Trending */}
            <div
              ref={(el) => {
                panelRefs.current[2] = el;
              }}
              data-panel-index={2}
              className="w-full shrink-0 snap-start snap-always h-full overflow-y-auto overscroll-y-contain pb-8 bg-[#F5F7FC] [contain:layout_paint]"
            >
              <TrendingPage />
            </div>

            {/* Panel 3: Rankings */}
            <div
              ref={(el) => {
                panelRefs.current[3] = el;
              }}
              data-panel-index={3}
              className="w-full shrink-0 snap-start snap-always h-full overflow-y-auto overscroll-y-contain pb-8 bg-[#F8F9FA] [contain:layout_paint]"
            >
              <RankingsPage />
            </div>

            {/* Panel 4: Magazines */}
            <div
              ref={(el) => {
                panelRefs.current[4] = el;
              }}
              data-panel-index={4}
              className="w-full shrink-0 snap-start snap-always h-full overflow-y-auto overscroll-y-contain pb-8 bg-[#F4F7FC] [contain:layout_paint]"
            >
              <MagazinesPage />
            </div>

            {/* Panel 5: Submit */}
            <div
              ref={(el) => {
                panelRefs.current[5] = el;
              }}
              data-panel-index={5}
              className="w-full shrink-0 snap-start snap-always h-full overflow-y-auto overscroll-y-contain pb-8 bg-[#F8F9FA] [contain:layout_paint]"
            >
              <SubmitProductPage />
            </div>

            {/* Panel 6: Launchpad */}
            <div
              ref={(el) => {
                panelRefs.current[6] = el;
              }}
              data-panel-index={6}
              className="w-full shrink-0 snap-start snap-always h-full overflow-y-auto overscroll-y-contain pb-8 bg-[#F7F8FC]"
            >
              <LaunchpadPage />
            </div>

            {/* Panel 7: Raise */}
            <div
              ref={(el) => {
                panelRefs.current[7] = el;
              }}
              data-panel-index={7}
              className="w-full shrink-0 snap-start snap-always h-full overflow-y-auto overscroll-y-contain pb-8 bg-[#F8F9FA] [contain:layout_paint]"
            >
              <RaisePage />
            </div>
          </div>
        </div>
      ) : (
        /* Mobile home (/) & sub-routes (/product/..., /creators/..., /profile, /auth) */
        <main
          className={`md:hidden flex-1 w-full relative z-10 ${
            pathname === "/" ? "h-[100dvh] overflow-hidden" : "pb-20"
          }`}
        >
          {children}
        </main>
      )}

      {/* DESKTOP ONLY: Standard Next.js Router Canvas */}
      <main
        className={`hidden md:block flex-1 w-full relative z-10 ${
          pathname === "/" || pathname === "/discover" || pathname === "/theatre"
            ? "h-[100dvh] overflow-hidden"
            : "pb-36"
        }`}
      >
        {children}
      </main>

      {/* MOBILE ONLY: 100% Opacity Bottom Hotbar (hidden on mobile home page `/`) */}
      {pathname !== "/" && (
        <nav
          aria-label="Mobile Bottom Navigation"
          className={`md:hidden fixed bottom-0 inset-x-0 z-50 h-[calc(56px+env(safe-area-inset-bottom))] pb-[env(safe-area-inset-bottom)] opacity-100 border-t grid grid-cols-9 place-items-center transition-colors touch-none ${
            isFeedDark
              ? "bg-[#060608] border-white/[0.1]"
              : "bg-white border-[#E8EAED] shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
          }`}
        >
        {/* Gliding Active Indicator */}
        {(() => {
          const activeSlot = isMainTabRoute
            ? mobileTabIdx
            : pathname.startsWith("/profile") || pathname.startsWith("/auth")
            ? 8
            : -1;
          if (activeSlot === -1 || activeSlot === 5) return null;
          return (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-14 grid grid-cols-9"
            >
              <div
                className="h-full flex flex-col items-center justify-between py-1 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] will-change-transform"
                style={{ transform: `translate3d(${activeSlot * 100}%, 0, 0)` }}
              >
                <span
                  className={`w-7 h-[3px] -mt-1 rounded-full ${
                    isFeedDark
                      ? "bg-[#38BDF8] shadow-[0_0_12px_#38BDF8]"
                      : "bg-[#1D4ED8] shadow-[0_0_10px_rgba(29,78,216,0.75)]"
                  }`}
                />
                <span
                  className={`w-12 h-10 rounded-2xl transition-colors ${
                    isFeedDark ? "bg-white/[0.12]" : "bg-[#EEF2FF]/90"
                  }`}
                />
              </div>
            </div>
          );
        })()}

        {ISLAND_NAV.map((item, idx) => {
          const Icon = item.icon;
          const active = isMainTabRoute
            ? mobileTabIdx === idx
            : item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

          if (item.isCircle) {
            const content = (
              <div
                className={`w-11 h-11 rounded-full bg-[#1D4ED8] text-white flex items-center justify-center shadow-[0_4px_16px_rgba(29,78,216,0.5)] transition-transform duration-200 ${
                  active ? "scale-110 ring-2 ring-[#38BDF8]" : "hover:scale-105"
                }`}
              >
                <Plus className="w-5 h-5 stroke-[2.5]" />
              </div>
            );

            return isMainTabRoute ? (
              <button
                key={item.href}
                type="button"
                onClick={() => switchMobileTab(idx)}
                aria-label="Submit Product"
                className="relative z-10 w-full h-full flex items-center justify-center"
              >
                {content}
              </button>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-label="Submit Product"
                className="relative z-10 w-full h-full flex items-center justify-center"
              >
                {content}
              </Link>
            );
          }

          if (isMainTabRoute) {
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => switchMobileTab(idx)}
                className={`relative z-10 w-full h-full flex flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-semibold transition-colors duration-200 ${
                  isFeedDark
                    ? active
                      ? "text-white font-semibold"
                      : "text-zinc-500"
                    : active
                    ? "text-[#1D4ED8] font-semibold"
                    : "text-[#5F6368]"
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                    active ? "-translate-y-0.5 scale-110" : "scale-100"
                  }`}
                />
                <span>{item.mobileLabel}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative z-10 w-full h-full flex flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-semibold transition-all duration-300 ${
                active ? "text-[#1D4ED8] font-semibold" : "text-[#5F6368]"
              }`}
            >
              <Icon
                className={`w-5 h-5 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                  active ? "-translate-y-0.5 scale-110" : "scale-100"
                }`}
              />
              <span>{item.mobileLabel}</span>
            </Link>
          );
        })}

        <Link
          href={currentUser ? "/profile" : "/auth"}
          className={`relative z-10 w-full h-full flex flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-semibold transition-all duration-300 ${
            isFeedDark
              ? pathname.startsWith("/profile") || pathname.startsWith("/auth")
                ? "text-white font-semibold"
                : "text-zinc-500"
              : pathname.startsWith("/profile") || pathname.startsWith("/auth")
              ? "text-[#1D4ED8] font-semibold"
              : "text-[#5F6368]"
          }`}
        >
          <User
            className={`w-5 h-5 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
              pathname.startsWith("/profile") || pathname.startsWith("/auth")
                ? "-translate-y-0.5 scale-110"
                : "scale-100"
            }`}
          />
          <span>{currentUser ? "Profile" : "Sign In"}</span>
        </Link>
      </nav>
      )}

      {/* DESKTOP ONLY: Floating Apple Liquid Glass Dynamic Island (hidden on homepage `/`) */}
      {pathname !== "/" && (
        <div className="hidden md:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex-col items-center gap-2.5 max-w-[calc(100vw-20px)]">
        {islandExpanded && (
          <div className="w-[340px] p-4 rounded-3xl bg-white/95 backdrop-blur-xl border border-[#DADCE0] shadow-[0_24px_60px_-12px_rgba(60,64,67,0.28)] transition-[transform,opacity] duration-200 animate-in fade-in slide-in-from-bottom-3">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E8EAED]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#1D4ED8]" />
                <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#1D4ED8] font-semibold">
                  The home of digital discovery
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#5F6368]">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isSupabaseLive ? "bg-[#34A853]" : "bg-[#1D4ED8]"
                  }`}
                />
                {isSupabaseLive ? "Live DB" : "Preview"}
              </span>
            </div>

            {currentUser ? (
              <div className="space-y-3">
                <Link
                  href="/profile"
                  onClick={() => setIslandExpanded(false)}
                  className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#F8F9FA] hover:bg-[#F1F3F4] border border-[#E8EAED] transition-colors"
                >
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${currentUser.avatarColor} flex items-center justify-center text-xs font-bold text-white shrink-0`}
                  >
                    {currentUser.avatarInitials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-semibold text-[#202124] truncate">
                        {currentUser.displayName}
                      </span>
                      {currentUser.verified && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
                      )}
                    </div>
                    <div className="text-xs text-[#5F6368] truncate">
                      @{currentUser.username} · View Profile & Saved
                    </div>
                  </div>
                </Link>

                <Link
                  href="/profile?tab=Projects"
                  onClick={() => setIslandExpanded(false)}
                  className="flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-xl bg-[#F5F3FF] hover:bg-[#EDE9FE] text-xs font-semibold text-[#6D28D9] text-center transition-colors"
                >
                  <Rocket className="w-3.5 h-3.5" />
                  <span>Project</span>
                </Link>

                <Link
                  href="/profile?tab=Settings"
                  onClick={() => setIslandExpanded(false)}
                  className="block w-full py-2 px-3 rounded-xl bg-[#EEF2FF] hover:bg-[#D2E3FC] text-xs font-semibold text-[#1D4ED8] text-center transition-colors"
                >
                  Account Settings
                </Link>
              </div>
            ) : (
              <Link
                href="/auth"
                onClick={() => setIslandExpanded(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-2xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-xs transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In to PLAZZA</span>
              </Link>
            )}
          </div>
        )}

        <nav
          data-expanded={islandExpanded}
          aria-label="Primary Dynamic Island Navigation"
          className="apple-glass-island rounded-full px-2.5 py-1.5 grid grid-cols-[1fr_auto_1fr] items-center gap-2"
        >
          {/* Left Wing: PLAZZA Logo + Theatre + Rankings */}
          <div className="flex items-center justify-end gap-1">
            <Link
              href="/"
              className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full hover:bg-black/[0.04] transition-colors group shrink-0"
            >
              <AtlasLogo size="sm" className="group-hover:scale-105 transition-transform" />
              <span className="hidden lg:inline font-plazza font-extrabold tracking-[0.16em] text-xs text-[#202124]">
                PLAZZA
              </span>
            </Link>

            <div className="h-4 w-px bg-[#DADCE0] mx-0.5" />

            {ISLAND_NAV.slice(0, 5).map((item) => {
              const Icon = item.icon;
              const targetHref = item.desktopHref;
              const active = pathname.startsWith(targetHref);
              return (
                <Link
                  key={targetHref}
                  href={targetHref}
                  className={`relative flex items-center gap-1.5 px-2.5 lg:px-3 py-2 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
                    active
                      ? "bg-gradient-to-r from-[#9333EA] via-[#1D4ED8] to-[#0EA5E9] text-white font-semibold shadow-[0_4px_14px_rgba(29,78,216,0.38)]"
                      : "text-[#5F6368] hover:text-[#202124] hover:bg-black/[0.05]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Dead-Center: Blue Circle Submit (+) */}
          <Link
            href="/submit"
            aria-label="Submit Product"
            title="Submit Product"
            className={`w-9 h-9 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white flex items-center justify-center shadow-[0_4px_14px_rgba(29,78,216,0.4)] transition-all duration-200 justify-self-center ${
              pathname.startsWith("/submit")
                ? "scale-110 ring-2 ring-[#38BDF8]"
                : "hover:scale-105"
            }`}
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
          </Link>

          {/* Right Wing: Launchpad + Raise + Profile */}
          <div className="flex items-center justify-start gap-1">
            {ISLAND_NAV.slice(6, 8).map((item) => {
              const Icon = item.icon;
              const targetHref = item.desktopHref;
              const active = pathname.startsWith(targetHref);
              return (
                <Link
                  key={targetHref}
                  href={targetHref}
                  className={`relative flex items-center gap-1.5 px-2.5 lg:px-3 py-2 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
                    active
                      ? "bg-gradient-to-r from-[#9333EA] via-[#1D4ED8] to-[#0EA5E9] text-white font-semibold shadow-[0_4px_14px_rgba(29,78,216,0.38)]"
                      : "text-[#5F6368] hover:text-[#202124] hover:bg-black/[0.05]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            <div className="h-4 w-px bg-[#DADCE0] mx-0.5" />

            <button
              type="button"
              onClick={() => setIslandExpanded((v) => !v)}
              aria-label="Toggle PLAZZA account & status"
              className={`flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 rounded-full transition-all ${
                islandExpanded
                  ? "bg-[#EEF2FF] text-[#1D4ED8]"
                  : "hover:bg-black/[0.05] text-[#5F6368]"
              }`}
            >
              {currentUser ? (
                <div
                  className={`w-7 h-7 rounded-full bg-gradient-to-br ${currentUser.avatarColor} flex items-center justify-center text-xs font-bold text-white border border-white shadow-sm`}
                >
                  {currentUser.avatarInitials}
                </div>
              ) : (
                <div className="w-7 h-7 rounded-full bg-[#E8EAED] flex items-center justify-center text-[#5F6368]">
                  <User className="w-3.5 h-3.5" />
                </div>
              )}
              <ChevronUp
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  islandExpanded ? "rotate-180 text-[#1D4ED8]" : "text-[#5F6368]"
                }`}
              />
            </button>
          </div>
        </nav>
      </div>
      )}

      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-[100] flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/95 backdrop-blur-xl border border-[#DADCE0] shadow-lg text-xs sm:text-sm text-[#202124] animate-in fade-in slide-in-from-top-2">
          <span className="w-2 h-2 rounded-full bg-[#34A853]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
