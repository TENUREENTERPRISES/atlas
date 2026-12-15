"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Bell,
  Plus,
  Play,
  Layers,
  Users,
  Rocket,
  LayoutGrid,
  Smartphone,
  Monitor,
  Zap,
  Check,
  TrendingUp,
  Calendar,
  ArrowRight,
  CheckCircle2,
  X,
  ChevronDown,
} from "lucide-react";
import { useAtlas } from "@/components/AtlasProvider";
import { WaterRiseTank } from "@/components/WaterRiseTank";
import { CATEGORIES } from "@/lib/seed-data";
import { RaiseIdea } from "@/lib/types";

type RaiseFilter =
  | "All"
  | "Apps"
  | "Websites"
  | "Almost Funded"
  | "Funded"
  | "Trending";

type SortMode = "Most Backed" | "Closest to Goal" | "Ending Soon";

const IDEA_CATEGORIES = CATEGORIES.filter(
  (c): c is Exclude<typeof c, "All"> => c !== "All"
);

export default function RaisePage() {
  const { currentUser, raiseIdeas, donateToIdea, createRaiseIdea, showToast } =
    useAtlas();
  const [filter, setFilter] = useState<RaiseFilter>("All");
  const [sortBy, setSortBy] = useState<SortMode>("Most Backed");
  const [searchQuery, setSearchQuery] = useState("");
  const [pulseKeys, setPulseKeys] = useState<Record<string, number>>({});

  // Modals
  const [backingIdea, setBackingIdea] = useState<RaiseIdea | null>(null);
  const [backAmount, setBackAmount] = useState<number>(25);
  const [customBackAmount, setCustomBackAmount] = useState<string>("");
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [showPitchModal, setShowPitchModal] = useState(false);

  // Pitch modal form state
  const [title, setTitle] = useState("");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"app" | "website">("app");
  const [category, setCategory] = useState<RaiseIdea["category"]>("AI");
  const [goalUsd, setGoalUsd] = useState("25000");

  const initials = currentUser?.avatarInitials || "OL";

  const filteredIdeas = useMemo(() => {
    let list = raiseIdeas.filter((idea) => {
      if (filter === "Apps" && idea.type !== "app") return false;
      if (filter === "Websites" && idea.type !== "website") return false;
      if (filter === "Almost Funded") {
        const pct = (idea.raisedUsd / idea.goalUsd) * 100;
        if (!(pct >= 60 && pct < 100)) return false;
      }
      if (filter === "Funded" && idea.raisedUsd < idea.goalUsd) return false;
      if (filter === "Trending" && idea.backersCount < 300) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          idea.title.toLowerCase().includes(q) ||
          idea.tagline.toLowerCase().includes(q) ||
          idea.category.toLowerCase().includes(q)
        );
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sortBy === "Closest to Goal") {
        return b.raisedUsd / b.goalUsd - a.raisedUsd / a.goalUsd;
      }
      if (sortBy === "Ending Soon") {
        return a.daysLeft - b.daysLeft;
      }
      return b.raisedUsd - a.raisedUsd;
    });

    return list;
  }, [raiseIdeas, filter, sortBy, searchQuery]);

  const totalBacked = raiseIdeas.reduce((acc, i) => acc + i.raisedUsd, 0);
  const totalBackers = raiseIdeas.reduce((acc, i) => acc + i.backersCount, 0);
  const fundedCount = raiseIdeas.filter((i) => i.raisedUsd >= i.goalUsd).length;

  const confirmBackProject = () => {
    if (!backingIdea) return;
    const custom = Number(customBackAmount);
    const amount = custom > 0 ? custom : backAmount;
    donateToIdea(backingIdea.id, amount);
    setPulseKeys((prev) => ({
      ...prev,
      [backingIdea.id]: (prev[backingIdea.id] || 0) + 1,
    }));
    showToast(`Backed ${backingIdea.title} with £${amount}!`);
    setBackingIdea(null);
    setCustomBackAmount("");
  };

  const handleCreateIdea = (e: React.FormEvent) => {
    e.preventDefault();
    createRaiseIdea({
      title,
      tagline,
      description,
      type,
      category,
      goalUsd: Math.max(1000, Number(goalUsd) || 25000),
    });
    setShowPitchModal(false);
    setTitle("");
    setTagline("");
    setDescription("");
    setGoalUsd("25000");
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#0F172A] pb-32">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 pt-4">
        {/* Top Desktop/Mobile Navigation Header */}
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
                className="px-3.5 py-1.5 rounded-full hover:text-[#0F172A] hover:bg-white/70 transition-colors"
              >
                Theatre
              </Link>
              <Link
                href="/rankings"
                className="px-3.5 py-1.5 rounded-full hover:text-[#0F172A] hover:bg-white/70 transition-colors"
              >
                Rankings
              </Link>
              <Link
                href="/theatre"
                className="px-3.5 py-1.5 rounded-full hover:text-[#0F172A] hover:bg-white/70 transition-colors"
              >
                Discover
              </Link>
              <Link
                href="/magazines"
                className="px-3.5 py-1.5 rounded-full hover:text-[#0F172A] hover:bg-white/70 transition-colors"
              >
                Magazines
              </Link>
              <Link
                href="/raise"
                className="px-4 py-1.5 rounded-full bg-[#0A66FF] text-white font-semibold shadow-[0_6px_18px_-4px_rgba(10,102,255,0.45)]"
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
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search apps, websites and more..."
                className="w-full pl-9 pr-4 py-2 rounded-full bg-white/90 border border-white text-xs text-[#0F172A] placeholder:text-[#64748B] shadow-[0_4px_16px_-4px_rgba(15,23,42,0.06)] focus:outline-none focus:bg-white transition-colors"
              />
            </div>

            <button
              type="button"
              aria-label="Notifications"
              className="relative w-9 h-9 rounded-full bg-white/90 border border-white flex items-center justify-center text-[#334155] hover:bg-white shadow-xs transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2.5 w-1.5 h-1.5 rounded-full bg-[#0A66FF]" />
            </button>

            <Link
              href={currentUser ? "/profile" : "/auth"}
              className="w-9 h-9 rounded-full bg-[#0F172A] text-white text-xs font-bold flex items-center justify-center shadow-sm hover:opacity-90 transition-opacity"
            >
              {initials}
            </Link>
          </div>
        </header>

        {/* Blueprint Engineering Hero Banner */}
        <section
          className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#0A3D91] via-[#08327A] to-[#06245C] text-white p-6 sm:p-8 lg:p-9 shadow-[0_24px_60px_-16px_rgba(8,50,122,0.5)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(135deg, #0A3D91 0%, #08327A 55%, #06245C 100%)",
            backgroundSize: "28px 28px, 28px 28px, 100% 100%",
          }}
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.15fr_0.95fr_0.65fr] gap-6 lg:gap-8 items-center">
            {/* Left: Eyebrow, Title, Subtitle, CTAs */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 border border-white/20 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-sky-200">
                <span>PLAZZA RAISE // COMMUNITY BACKING</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.08] text-white">
                Fund the Next Wave of Digital Products
              </h1>

              <p className="text-xs sm:text-sm text-sky-100/85 max-w-md leading-relaxed">
                Back independent apps and websites. Turn early ideas into real
                products and help shape the future of digital.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#raise-projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-sky-50 text-[#08327A] text-xs sm:text-sm font-bold shadow-lg transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Back a Project</span>
                </a>

                <button
                  type="button"
                  onClick={() => setShowHowItWorks(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/30 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>How it Works</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowPitchModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0A66FF]/60 hover:bg-[#0A66FF] border border-sky-300/35 text-white text-xs font-semibold transition-colors"
                >
                  <span>Pitch Idea</span>
                </button>
              </div>
            </div>

            {/* Center: CAD Blueprint Wireframe Laptop & Tablet */}
            <div className="hidden md:flex items-center justify-center">
              <svg
                viewBox="0 0 380 220"
                className="w-full max-w-[360px] h-auto drop-shadow-[0_0_24px_rgba(56,189,248,0.28)]"
                fill="none"
                aria-hidden="true"
              >
                {/* Dimension lines */}
                <line x1="90" y1="16" x2="295" y2="16" stroke="rgba(186,230,253,0.45)" strokeWidth="1" strokeDasharray="3 3" />
                <text x="192" y="12" fill="rgba(224,242,254,0.85)" fontSize="9" fontFamily="monospace" textAnchor="middle">
                  1280
                </text>
                <line x1="48" y1="36" x2="48" y2="184" stroke="rgba(186,230,253,0.45)" strokeWidth="1" strokeDasharray="3 3" />
                <text x="36" y="114" fill="rgba(224,242,254,0.85)" fontSize="9" fontFamily="monospace" textAnchor="middle">
                  720
                </text>

                {/* Back Tablet Wireframe */}
                <rect x="175" y="28" width="138" height="150" rx="8" stroke="rgba(186,230,253,0.4)" strokeWidth="1.2" fill="rgba(255,255,255,0.03)" />

                {/* Main Tilted Blueprint Laptop Screen */}
                <polygon
                  points="86,44 268,32 252,176 72,184"
                  stroke="#E0F2FE"
                  strokeWidth="1.6"
                  fill="rgba(56,189,248,0.09)"
                />
                <polygon
                  points="96,52 258,42 244,166 84,174"
                  stroke="rgba(186,230,253,0.55)"
                  strokeWidth="1"
                  fill="rgba(10,61,145,0.45)"
                />

                {/* PLAZZA Logo on Blueprint Screen */}
                <path d="M178 76 L154 128 L166 128 L178 100 L190 128 L202 128 Z" fill="#BAE6FD" fillOpacity="0.9" />
                <path d="M178 106 L171 121 L178 129 L185 121 Z" fill="#FFFFFF" />

                {/* Laptop Base */}
                <polygon
                  points="72,184 252,176 286,196 42,202"
                  stroke="#E0F2FE"
                  strokeWidth="1.5"
                  fill="rgba(255,255,255,0.06)"
                />
                <line x1="125" y1="194" x2="195" y2="192" stroke="rgba(186,230,253,0.65)" strokeWidth="1.5" />
              </svg>
            </div>

            {/* Right: 3 Stacked Blueprint Telemetry Boxes */}
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-2.5">
              <div className="rounded-xl bg-white/8 border border-white/20 px-3.5 py-2.5 flex items-center gap-3">
                <Layers className="w-5 h-5 text-sky-200 shrink-0 hidden sm:block" />
                <div>
                  <div className="text-[9px] font-mono uppercase tracking-wider text-sky-200/80">
                    Total Backed
                  </div>
                  <div className="text-base sm:text-xl font-extrabold leading-tight">
                    £{totalBacked.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-white/8 border border-white/20 px-3.5 py-2.5 flex items-center gap-3">
                <Users className="w-5 h-5 text-sky-200 shrink-0 hidden sm:block" />
                <div>
                  <div className="text-[9px] font-mono uppercase tracking-wider text-sky-200/80">
                    Active Backers
                  </div>
                  <div className="text-base sm:text-xl font-extrabold leading-tight">
                    {totalBackers.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-white/8 border border-white/20 px-3.5 py-2.5 flex items-center gap-3">
                <Rocket className="w-5 h-5 text-sky-200 shrink-0 hidden sm:block" />
                <div>
                  <div className="text-[9px] font-mono uppercase tracking-wider text-sky-200/80">
                    Projects Funded
                  </div>
                  <div className="text-base sm:text-xl font-extrabold leading-tight">
                    {35 + fundedCount}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filter & Sort Controls Row */}
        <div
          data-no-page-swipe="true"
          className="mt-6 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 max-w-full">
            {(
              [
                { id: "All", icon: LayoutGrid },
                { id: "Apps", icon: Smartphone },
                { id: "Websites", icon: Monitor },
                { id: "Almost Funded", icon: Zap },
                { id: "Funded", icon: Check },
                { id: "Trending", icon: TrendingUp },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#0A66FF] text-white shadow-[0_6px_16px_-4px_rgba(10,102,255,0.45)]"
                      : "bg-white/90 border border-white text-[#334155] hover:bg-white shadow-xs"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.id}</span>
                </button>
              );
            })}
          </div>

          <div className="relative ml-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              aria-label="Sort projects"
              className="appearance-none pl-4 pr-9 py-2 rounded-full bg-white/90 border border-white text-xs font-semibold text-[#0F172A] shadow-xs focus:outline-none cursor-pointer"
            >
              <option value="Most Backed">Sort by: Most Backed</option>
              <option value="Closest to Goal">Sort by: Closest to Goal</option>
              <option value="Ending Soon">Sort by: Ending Soon</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#64748B] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* 3-Column Project Cards Grid */}
        <section
          id="raise-projects"
          className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filteredIdeas.length === 0 ? (
            <div className="col-span-full p-12 rounded-3xl bg-white border border-white text-center text-sm text-[#64748B] shadow-sm">
              No projects match this filter.
            </div>
          ) : (
            filteredIdeas.map((idea) => {
              const rawPct = Math.round((idea.raisedUsd / idea.goalUsd) * 100);
              const barPct = Math.min(100, rawPct);
              const isFunded = idea.raisedUsd >= idea.goalUsd;

              return (
                <article
                  key={idea.id}
                  className="rounded-[24px] bg-white border border-white p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-[0_12px_34px_-12px_rgba(15,23,42,0.09)] hover:-translate-y-0.5 transition-transform duration-150 will-change-transform"
                >
                  <div className="space-y-4">
                    {/* Rising Water Tank Visual */}
                    <WaterRiseTank
                      raisedUsd={idea.raisedUsd}
                      goalUsd={idea.goalUsd}
                      accentColor={idea.accentColor}
                      pulseKey={pulseKeys[idea.id] || 0}
                    />

                    {/* Badges Row */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#EEF4FF] text-[#0A66FF] text-[10px] font-mono uppercase font-bold tracking-wider">
                          {idea.category}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F1F5F9] text-[#475569] text-[10px] font-mono uppercase font-semibold">
                          {idea.type}
                        </span>
                      </div>

                      {isFunded && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E6F4EA] text-[#137333] text-[10px] font-semibold">
                          <CheckCircle2 className="w-3 h-3" />
                          Funded
                        </span>
                      )}
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h2 className="text-lg font-extrabold text-[#0F172A] leading-snug">
                        {idea.title}
                      </h2>
                      <p className="text-xs text-[#475569] mt-1 leading-relaxed line-clamp-2">
                        {idea.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Funding Progress & Footer */}
                  <div className="space-y-3 pt-1">
                    <div>
                      <div className="flex items-baseline justify-between text-xs mb-1.5">
                        <div>
                          <span className="text-base font-extrabold text-[#0F172A]">
                            £{idea.raisedUsd.toLocaleString()}
                          </span>{" "}
                          <span className="text-[#64748B]">
                            of £{idea.goalUsd.toLocaleString()}
                          </span>
                        </div>
                        <span className="font-mono font-bold text-[#0F172A]">
                          {rawPct}%
                        </span>
                      </div>

                      <div className="h-2 w-full rounded-full bg-[#E2E8F0] overflow-hidden">
                        <div
                          className="h-full w-full rounded-full origin-left transition-transform duration-700"
                          style={{
                            transform: `scaleX(${barPct / 100})`,
                            backgroundColor: isFunded
                              ? "#22C55E"
                              : idea.accentColor || "#0A66FF",
                          }}
                        />
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#F1F5F9] flex items-center justify-between gap-2 text-[11px] text-[#64748B]">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" />
                          {idea.backersCount.toLocaleString()} backers
                        </span>
                        <span className="inline-flex items-center gap-1">
                          {isFunded ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                              Funded
                            </>
                          ) : (
                            <>
                              <Calendar className="w-3.5 h-3.5" />
                              {idea.daysLeft}d left
                            </>
                          )}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setBackingIdea(idea);
                          setBackAmount(25);
                        }}
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#EEF4FF] hover:bg-[#0A66FF] text-[#0A66FF] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        <span>{isFunded ? "View Project" : "Back Project"}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </section>
      </div>

      {/* Back Project Modal */}
      {backingIdea && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setBackingIdea(null)}
        >
          <div
            className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-2xl border border-[#E2E8F0] space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#0A66FF] font-bold">
                  Back Project · {backingIdea.category}
                </span>
                <h3 className="text-xl font-extrabold text-[#0F172A] mt-0.5">
                  {backingIdea.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setBackingIdea(null)}
                className="p-2 rounded-full bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#475569] leading-relaxed">
              {backingIdea.description}
            </p>

            <div>
              <div className="text-xs font-mono uppercase text-[#64748B] mb-2">
                Select Backing Amount
              </div>
              <div className="grid grid-cols-5 gap-2">
                {[10, 25, 50, 100, 250].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setBackAmount(amt);
                      setCustomBackAmount("");
                    }}
                    className={`py-2 rounded-xl text-xs font-mono font-bold border transition-colors ${
                      !customBackAmount && backAmount === amt
                        ? "bg-[#0A66FF] text-white border-[#0A66FF]"
                        : "bg-[#F8FAFD] text-[#0F172A] border-[#E2E8F0]"
                    }`}
                  >
                    £{amt}
                  </button>
                ))}
              </div>
              <input
                type="number"
                min={1}
                value={customBackAmount}
                onChange={(e) => setCustomBackAmount(e.target.value)}
                placeholder="Or enter custom £ amount"
                className="mt-2.5 w-full px-3.5 py-2 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-xs text-[#0F172A] focus:outline-none focus:border-[#0A66FF]"
              />
            </div>

            <button
              type="button"
              onClick={confirmBackProject}
              className="w-full py-3 rounded-full bg-[#0A66FF] hover:bg-[#0952CC] text-white font-bold text-sm shadow-lg transition-colors"
            >
              Back with £
              {(Number(customBackAmount) > 0
                ? Number(customBackAmount)
                : backAmount
              ).toLocaleString()}
            </button>
          </div>
        </div>
      )}

      {/* How It Works Modal */}
      {showHowItWorks && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowHowItWorks(false)}
        >
          <div
            className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#0F172A]">
                How PLAZZA Raise Works
              </h3>
              <button
                type="button"
                onClick={() => setShowHowItWorks(false)}
                className="p-2 rounded-full bg-[#F1F5F9] text-[#475569]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ol className="space-y-3 text-xs sm:text-sm text-[#475569]">
              <li>
                <strong className="text-[#0F172A]">1. Discover Early Ideas:</strong>{" "}
                Browse independent apps and websites raising community backing.
              </li>
              <li>
                <strong className="text-[#0F172A]">2. Watch Progress Rise:</strong>{" "}
                Every pledge immediately raises the project&apos;s water tank
                toward its funding milestone.
              </li>
              <li>
                <strong className="text-[#0F172A]">3. Launch to Global Index:</strong>{" "}
                Funded projects graduate directly into PLAZZA Theatre and Global
                Rankings.
              </li>
            </ol>
          </div>
        </div>
      )}

      {/* Pitch New Idea Modal */}
      {showPitchModal && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowPitchModal(false)}
        >
          <form
            onSubmit={handleCreateIdea}
            className="w-full max-w-md rounded-[28px] bg-white p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#0F172A]">
                Pitch a New Idea
              </h3>
              <button
                type="button"
                onClick={() => setShowPitchModal(false)}
                className="p-2 rounded-full bg-[#F1F5F9] text-[#475569]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Project Name"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm"
            />
            <input
              type="text"
              required
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="One-line tagline"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm"
            />
            <textarea
              rows={2}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What are you building?"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm resize-none"
            />
            <div className="grid grid-cols-3 gap-2">
              <select
                value={type}
                onChange={(e) => setType(e.target.value as "app" | "website")}
                className="px-3 py-2 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-xs"
              >
                <option value="app">App</option>
                <option value="website">Website</option>
              </select>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as RaiseIdea["category"])
                }
                className="px-3 py-2 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-xs"
              >
                {IDEA_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={1000}
                value={goalUsd}
                onChange={(e) => setGoalUsd(e.target.value)}
                placeholder="Goal (£)"
                className="px-3 py-2 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#0A66FF] hover:bg-[#0952CC] text-white font-bold text-sm transition-colors"
            >
              Publish to PLAZZA Raise
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
