"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Bookmark,
  ChevronRight,
  Layers,
  Play,
  Rocket,
  Search,
  Sparkles,
  Box,
  X,
  Check,
} from "lucide-react";

type WeeklyCategory =
  | "Home"
  | "News"
  | "Features"
  | "Launches"
  | "Startups"
  | "AI"
  | "Apps"
  | "Websites"
  | "Opinion";

const WEEKLY_NAV_TABS: WeeklyCategory[] = [
  "Home",
  "News",
  "Features",
  "Launches",
  "Startups",
  "AI",
  "Apps",
  "Websites",
  "Opinion",
];

interface CoverSlide {
  id: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  image: string;
  body: string[];
  author: string;
  readTime: string;
}

const COVER_SLIDES: CoverSlide[] = [
  {
    id: "cover-1",
    eyebrow: "THIS WEEK'S COVER STORY",
    titlePrefix: "The next wave of technology starts",
    titleHighlight: "here.",
    subtitle:
      "The people, products and ideas shaping apps, AI, startups and digital culture right now.",
    image: "/trending-hq.jpg",
    author: "PLAZZA Editorial",
    readTime: "8 min read",
    body: [
      "Across AI labs, indie design studios, and fast-moving startup teams, software is shifting from static menus to living, adaptive canvases that understand intent before you click.",
      "This week in PLAZZA Weekly, we unpack the biggest launches, the tools gaining breakout organic velocity, and the founders redefining how millions discover and adopt apps every day.",
    ],
  },
  {
    id: "cover-2",
    eyebrow: "SPECIAL REPORT",
    titlePrefix: "Inside the rise of AI-native",
    titleHighlight: "apps.",
    subtitle:
      "How lean five-person teams are out-shipping legacy software giants with focused agentic workflows.",
    image: "/weekly-ai.jpg",
    author: "PLAZZA AI Desk",
    readTime: "6 min read",
    body: [
      "Distribution has changed forever. The most exciting launches this quarter combine crisp consumer-grade craft with fast, invisible AI orchestration under the hood.",
      "We spoke with twelve founders building breakout tools across writing, video, research, and developer productivity.",
    ],
  },
  {
    id: "cover-3",
    eyebrow: "FOUNDERS & CAPITAL",
    titlePrefix: "The cities powering 2027's",
    titleHighlight: "startups.",
    subtitle:
      "From London to San Francisco, a new generation of builders is launching global products on day one.",
    image: "/weekly-startups.jpg",
    author: "PLAZZA Ventures",
    readTime: "7 min read",
    body: [
      "With cloud deployment, global payments, and instant discovery platforms, geography is no longer a moat — taste, speed, and community are.",
      "Explore our curated watchlist of high-conviction teams gaining rapid traction ahead of 2027.",
    ],
  },
];

interface BriefItem {
  id: string;
  brand: "google" | "apple" | "openai" | "roblox";
  title: string;
  timeAgo: string;
  category: WeeklyCategory | "Mobile" | "Platforms";
  summary: string;
}

const BRIEF_ITEMS: BriefItem[] = [
  {
    id: "brief-google",
    brand: "google",
    title: "Google announces Gemini 3 with major new capabilities",
    timeAgo: "2h ago",
    category: "AI",
    summary:
      "Google unveiled its next flagship Gemini model family featuring stronger multimodal reasoning, faster coding loops, and expanded developer APIs across mobile and web.",
  },
  {
    id: "brief-apple",
    brand: "apple",
    title: "Apple teases iOS 18 with new AI features and customisation",
    timeAgo: "4h ago",
    category: "Mobile",
    summary:
      "A closer look at Apple's upcoming home screen personalisation, smarter on-device intelligence, and tighter app-to-app actions rolling out to developers.",
  },
  {
    id: "brief-openai",
    brand: "openai",
    title: "OpenAI launches new creator tools for ChatGPT",
    timeAgo: "6h ago",
    category: "AI",
    summary:
      "Creators can now package richer interactive workflows, custom visual cards, and monetisable assistants directly inside the ChatGPT ecosystem.",
  },
  {
    id: "brief-roblox",
    brand: "roblox",
    title: "Roblox reveals next phase for UGC and creators",
    timeAgo: "8h ago",
    category: "Platforms",
    summary:
      "New creator tooling, improved revenue share tiers, and discovery upgrades aim to help independent studios reach global audiences faster.",
  },
];

interface StoryItem {
  id: string;
  badge: string;
  category: WeeklyCategory;
  title: string;
  excerpt: string;
  source: string;
  sourceType: "openai" | "apps" | "startups" | "plazza";
  readTime: string;
  image: string;
  fullText: string[];
}

const TOP_STORIES: StoryItem[] = [
  {
    id: "story-ai",
    badge: "AI",
    category: "AI",
    title: "The next era of AI: what's coming in 2027",
    excerpt:
      "New models, real-world tools and the key trends shaping the next generation of AI.",
    source: "OpenAI",
    sourceType: "openai",
    readTime: "6 min read",
    image: "/weekly-ai.jpg",
    fullText: [
      "As reasoning models become faster and cheaper, AI is fading into the background of everyday software. The winners of 2027 won't just expose a chat box — they'll deliver complete, trustworthy outcomes.",
      "From local-first creative suites to autonomous engineering copilots, we break down the five shifts founders and builders should watch closely.",
    ],
  },
  {
    id: "story-apps",
    badge: "APPS",
    category: "Apps",
    title: "The 10 best new apps to try this month",
    excerpt:
      "From productivity to creativity, these are the standout apps gaining traction right now.",
    source: "Apps",
    sourceType: "apps",
    readTime: "5 min read",
    image: "/weekly-apps.jpg",
    fullText: [
      "Every month thousands of new apps launch across iOS, macOS, and the web. We tested dozens to spotlight the ten with the sharpest design, fastest workflows, and strongest community love.",
      "Top picks span spatial note-taking, instant 3D mockups, focused daily planners, and lightweight creator studios.",
    ],
  },
  {
    id: "story-startups",
    badge: "STARTUPS",
    category: "Startups",
    title: "Startups to watch in 2027",
    excerpt:
      "The emerging companies, founders and ideas set to make a real impact next year.",
    source: "Startups",
    sourceType: "startups",
    readTime: "7 min read",
    image: "/weekly-startups.jpg",
    fullText: [
      "A new cohort of nimble, product-obsessed startups is rewriting the playbook on growth — reaching millions of users with crisp brand storytelling and community-led launches.",
      "Here are the rising teams across AI infrastructure, consumer media, developer tools, and modern commerce.",
    ],
  },
  {
    id: "story-platforms",
    badge: "PLATFORMS",
    category: "Websites",
    title: "The rise of discovery platforms",
    excerpt:
      "How platforms like PLAZZA are changing the way people find, compare and use apps online.",
    source: "PLAZZA",
    sourceType: "plazza",
    readTime: "5 min read",
    image: "/weekly-platforms.jpg",
    fullText: [
      "Traditional app stores are crowded and slow to reflect cultural momentum. Curated visual discovery networks bring video demos, editorial magazines, rankings, and live launchpads together in one place.",
      "For creators, that means great craft can earn real discovery on day one — without spending millions on legacy ad networks.",
    ],
  },
];

const EXPLORE_TOPICS: {
  id: string;
  label: string;
  filter: WeeklyCategory;
  subtitle: string;
  iconBg: string;
  iconColor: string;
  icon: "ai" | "apps" | "websites" | "startups" | "launches";
}[] = [
  {
    id: "exp-ai",
    label: "AI",
    filter: "AI",
    subtitle: "Models, tools and real-world impact",
    iconBg: "bg-[#F3E8FF]",
    iconColor: "text-[#7C3AED]",
    icon: "ai",
  },
  {
    id: "exp-apps",
    label: "Apps",
    filter: "Apps",
    subtitle: "The latest and most useful apps",
    iconBg: "bg-[#E0F2FE]",
    iconColor: "text-[#0284C7]",
    icon: "apps",
  },
  {
    id: "exp-websites",
    label: "Websites",
    filter: "Websites",
    subtitle: "Platforms, tools and online products",
    iconBg: "bg-[#DBEAFE]",
    iconColor: "text-[#2563EB]",
    icon: "websites",
  },
  {
    id: "exp-startups",
    label: "Startups",
    filter: "Startups",
    subtitle: "Founders, funding and new ideas",
    iconBg: "bg-[#F3E8FF]",
    iconColor: "text-[#7C3AED]",
    icon: "startups",
  },
  {
    id: "exp-launches",
    label: "Launches",
    filter: "Launches",
    subtitle: "Major releases and what's next",
    iconBg: "bg-[#EDE9FE]",
    iconColor: "text-[#6D28D9]",
    icon: "launches",
  },
];

function BriefBrandIcon({ brand }: { brand: BriefItem["brand"] }) {
  if (brand === "google") {
    return (
      <div className="w-9 h-9 rounded-xl bg-white border border-[#ECEEF4] flex items-center justify-center shrink-0 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
          <path fill="#4285F4" d="M21.8 12.23c0-.68-.06-1.36-.18-2.02H12v3.83h5.5a4.71 4.71 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.46Z" />
          <path fill="#34A853" d="M12 22c2.76 0 5.07-.91 6.76-2.47l-3.3-2.56c-.91.61-2.08.97-3.46.97-2.66 0-4.91-1.8-5.72-4.21H2.87v2.64A10 10 0 0 0 12 22Z" />
          <path fill="#FBBC05" d="M6.28 13.73a6.03 6.03 0 0 1 0-3.46V7.63H2.87a10 10 0 0 0 0 8.74l3.41-2.64Z" />
          <path fill="#EA4335" d="M12 6.06c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 3.01 14.76 2 12 2A10 10 0 0 0 2.87 7.63l3.41 2.64C7.09 7.86 9.34 6.06 12 6.06Z" />
        </svg>
      </div>
    );
  }
  if (brand === "apple") {
    return (
      <div className="w-9 h-9 rounded-xl bg-white border border-[#ECEEF4] flex items-center justify-center shrink-0 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#111827]" aria-hidden="true">
          <path d="M16.365 12.668c-.022-2.208 1.803-3.268 1.885-3.321-1.028-1.503-2.625-1.709-3.192-1.732-1.358-.138-2.651.801-3.341.801-.691 0-1.758-.781-2.89-.76-1.487.022-2.858.864-3.624 2.195-1.546 2.681-.395 6.652 1.111 8.828.736 1.064 1.613 2.26 2.765 2.217 1.111-.044 1.53-.718 2.872-.718 1.341 0 1.717.718 2.89.696 1.194-.022 1.951-1.086 2.682-2.154.846-1.235 1.194-2.431 1.215-2.493-.027-.012-2.351-.903-2.373-3.559ZM14.17 6.19c.612-.742 1.025-1.773.912-2.801-.882.036-1.95.588-2.583 1.329-.566.655-1.063 1.706-.93 2.713.984.076 1.988-.499 2.601-1.241Z" />
        </svg>
      </div>
    );
  }
  if (brand === "openai") {
    return (
      <div className="w-9 h-9 rounded-xl bg-white border border-[#ECEEF4] flex items-center justify-center shrink-0 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-[#111827] fill-none" strokeWidth="1.7" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3a4.5 4.5 0 0 1 4.24 3 4.5 4.5 0 0 1 4.26 4.5A4.5 4.5 0 0 1 18.7 15a4.5 4.5 0 0 1-4.5 4.5A4.5 4.5 0 0 1 12 21a4.5 4.5 0 0 1-4.24-3 4.5 4.5 0 0 1-4.26-4.5A4.5 4.5 0 0 1 5.3 9a4.5 4.5 0 0 1 4.5-4.5A4.5 4.5 0 0 1 12 3Z" />
        </svg>
      </div>
    );
  }
  return (
    <div className="w-9 h-9 rounded-xl bg-white border border-[#ECEEF4] flex items-center justify-center shrink-0 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="w-4.5 h-4.5 bg-[#111827] rounded-[3px] rotate-12 flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-white rounded-[1px]" />
      </div>
    </div>
  );
}

function SourceMiniIcon({ type }: { type: StoryItem["sourceType"] }) {
  if (type === "openai") {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-[#111827] fill-none shrink-0" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3a4.5 4.5 0 0 1 4.24 3 4.5 4.5 0 0 1 4.26 4.5A4.5 4.5 0 0 1 18.7 15a4.5 4.5 0 0 1-4.5 4.5A4.5 4.5 0 0 1 12 21a4.5 4.5 0 0 1-4.24-3 4.5 4.5 0 0 1-4.26-4.5A4.5 4.5 0 0 1 5.3 9a4.5 4.5 0 0 1 4.5-4.5A4.5 4.5 0 0 1 12 3Z" />
      </svg>
    );
  }
  if (type === "apps") {
    return (
      <span className="w-4 h-4 rounded-[4px] bg-[#0EA5E9] text-white inline-flex items-center justify-center text-[10px] font-black shrink-0">
        A
      </span>
    );
  }
  if (type === "startups") {
    return <Rocket className="w-3.5 h-3.5 text-[#111827] shrink-0" />;
  }
  return (
    <img
      src="/plazza-icon.png"
      alt="PLAZZA"
      className="w-4 h-4 object-contain shrink-0"
    />
  );
}

function TopicBadgeIcon({ kind, className }: { kind: "ai" | "apps" | "websites" | "startups" | "launches"; className: string }) {
  if (kind === "ai") return <Sparkles className={className} />;
  if (kind === "apps") {
    return <span className={`font-extrabold text-sm leading-none ${className}`}>A</span>;
  }
  if (kind === "websites") return <Layers className={className} />;
  if (kind === "startups") return <Rocket className={className} />;
  return <Box className={className} />;
}

export default function WeeklyPage() {
  const [activeTab, setActiveTab] = useState<WeeklyCategory>("Home");
  const [coverIdx, setCoverIdx] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({});
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [readerModal, setReaderModal] = useState<{
    eyebrow: string;
    title: string;
    meta: string;
    image?: string;
    paragraphs: string[];
  } | null>(null);

  const activeCover = COVER_SLIDES[coverIdx];

  const filteredStories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TOP_STORIES.filter((s) => {
      const matchesTab =
        activeTab === "Home" ||
        activeTab === "News" ||
        activeTab === "Features" ||
        activeTab === "Opinion" ||
        activeTab === "Launches"
          ? true
          : s.category === activeTab;
      const matchesQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.excerpt.toLowerCase().includes(q) ||
        s.badge.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }, [activeTab, searchQuery]);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#111827] pb-28">
      {/* Top Editorial Navigation Bar (1:1 match) */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-xl border-b border-[#EBEEF5]">
        <div className="max-w-[1380px] mx-auto px-3 sm:px-6 h-[62px] flex items-center justify-between gap-3">
          {/* Left: PLAZZA | Weekly */}
          <button
            type="button"
            onClick={() => {
              setActiveTab("Home");
              setSearchQuery("");
            }}
            className="flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <img
              src="/plazza-icon.png"
              alt="PLAZZA"
              className="w-7 h-7 object-contain"
            />
            <span className="flex items-center gap-2 text-[17px] sm:text-[18px] tracking-[-0.02em] font-extrabold leading-none">
              <span className="text-[#0B1224]">PLAZZA</span>
              <span className="text-[#CBD5E1] font-light">|</span>
              <span className="text-[#6D4AFF] font-bold">Weekly</span>
            </span>
          </button>

          {/* Center: Category Pills */}
          <nav
            aria-label="PLAZZA Weekly categories"
            className="hidden lg:flex items-center gap-1"
          >
            {WEEKLY_NAV_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#ECE7FF] text-[#5B21B6]"
                      : "text-[#1F2937] hover:bg-[#F3F4F8]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </nav>

          {/* Right: Search + Subscribe */}
          <div className="flex items-center gap-2 shrink-0">
            {searchOpen ? (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F3F4F8] border border-[#E2E6EE]">
                <Search className="w-3.5 h-3.5 text-[#6B7280]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Weekly..."
                  className="w-28 sm:w-40 bg-transparent text-xs text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none"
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
                aria-label="Search stories"
                className="w-9 h-9 rounded-full bg-[#F7F8FC] hover:bg-[#ECEFF5] border border-[#E6E8EE] flex items-center justify-center text-[#111827] transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setSubscribeOpen(true)}
              className="px-4 sm:px-5 py-2 rounded-full bg-gradient-to-r from-[#6D4AFF] to-[#7C3AED] hover:from-[#5B35F5] hover:to-[#6D28D9] text-white text-[13px] font-semibold shadow-[0_6px_18px_-6px_rgba(109,74,255,0.6)] transition-all cursor-pointer"
            >
              Subscribe
            </button>
          </div>
        </div>

        {/* Mobile Category Scroll Strip */}
        <div className="lg:hidden overflow-x-auto no-scrollbar px-3 pb-2.5 flex items-center gap-1.5">
          {WEEKLY_NAV_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#ECE7FF] text-[#5B21B6]"
                    : "bg-[#F3F4F8] text-[#374151]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </header>

      <main className="max-w-[1380px] mx-auto px-3 sm:px-6 pt-4 sm:pt-5 space-y-5 sm:space-y-6">
        {/* HERO ROW: Cover Story + This week in brief */}
        <section className="grid grid-cols-1 lg:grid-cols-[1fr_310px] xl:grid-cols-[1fr_330px] gap-4">
          {/* Left Cover Story Card */}
          <div className="relative overflow-hidden rounded-[22px] bg-[#EBF2FE] border border-[#E5E9F4] min-h-[290px] sm:min-h-[310px] shadow-[0_6px_26px_-12px_rgba(30,41,59,0.12)] flex items-center">
            {/* Right-aligned Building Photo */}
            <img
              src={activeCover.image}
              alt="PLAZZA Weekly cover story"
              className="absolute inset-y-0 right-0 w-full sm:w-[72%] h-full object-cover object-center transition-opacity duration-500"
            />
            {/* Smooth White-to-Transparent Editorial Gradient Mask */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, #F4F7FF 0%, #F4F7FF 30%, rgba(244,247,255,0.92) 44%, rgba(244,247,255,0.45) 60%, rgba(244,247,255,0.0) 80%)",
              }}
            />

            {/* Cover Story Copy */}
            <div className="relative z-10 max-w-[540px] px-6 py-7 sm:px-9 sm:py-8 space-y-3.5">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.09em] text-[#6D4AFF]">
                <span className="w-2 h-2 rounded-full bg-[#6D4AFF]" />
                <span>{activeCover.eyebrow}</span>
              </div>

              <h1 className="text-[28px] sm:text-[38px] md:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B1224]">
                {activeCover.titlePrefix}{" "}
                <span className="text-[#6D4AFF]">{activeCover.titleHighlight}</span>
              </h1>

              <p className="text-[13.5px] sm:text-[14.5px] text-[#374151] leading-relaxed max-w-[410px]">
                {activeCover.subtitle}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setReaderModal({
                      eyebrow: activeCover.eyebrow,
                      title: `${activeCover.titlePrefix} ${activeCover.titleHighlight}`,
                      meta: `${activeCover.author} • ${activeCover.readTime}`,
                      image: activeCover.image,
                      paragraphs: activeCover.body,
                    })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#6D4AFF] to-[#7C3AED] hover:from-[#5B35F5] hover:to-[#6D28D9] text-white text-[13px] font-semibold shadow-[0_8px_20px_-6px_rgba(109,74,255,0.65)] transition-all cursor-pointer"
                >
                  <span>Read the story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById("weekly-top-stories")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/95 hover:bg-white border border-[#E2E6EE] text-[#0F172A] text-[13px] font-semibold shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition-all cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-[#0F172A]" />
                  <span>Explore this week</span>
                </button>
              </div>

              {/* Reader Avatar Stack */}
              <div className="flex items-center gap-2.5 pt-1">
                <div className="flex -space-x-2">
                  {[
                    { init: "AL", bg: "bg-[#111827]" },
                    { init: "MK", bg: "bg-[#2563EB]" },
                    { init: "SR", bg: "bg-[#7C3AED]" },
                    { init: "JD", bg: "bg-[#10B981]" },
                    { init: "OL", bg: "bg-[#0F172A]" },
                  ].map((av) => (
                    <span
                      key={av.init}
                      className={`w-7 h-7 rounded-full ${av.bg} border-2 border-white flex items-center justify-center text-[10px] font-bold text-white`}
                    >
                      {av.init}
                    </span>
                  ))}
                </div>
                <p className="text-[12.5px] text-[#374151]">
                  <span className="font-bold text-[#0F172A]">1.2M+</span> people reading Weekly
                </p>
              </div>
            </div>

            {/* Carousel Dots */}
            <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5">
              {COVER_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCoverIdx(idx)}
                  aria-label={`Show cover story ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === coverIdx ? "w-5 bg-white shadow-sm" : "w-1.5 bg-white/65 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Card: This week in brief */}
          <aside className="rounded-[22px] bg-white border border-[#E6E9F2] p-5 shadow-[0_6px_26px_-14px_rgba(15,23,42,0.08)] flex flex-col">
            <h2 className="flex items-center gap-2.5 text-[16px] font-extrabold text-[#0B1224] tracking-[-0.02em] mb-3.5">
              <span className="w-1 h-4.5 rounded-full bg-[#6D4AFF]" />
              <span>This week in brief</span>
            </h2>

            <div className="flex-1 flex flex-col divide-y divide-[#F0F2F7]">
              {BRIEF_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setReaderModal({
                      eyebrow: "THIS WEEK IN BRIEF",
                      title: item.title,
                      meta: `${item.timeAgo} • ${item.category}`,
                      paragraphs: [item.summary],
                    })
                  }
                  className="py-3 first:pt-1 last:pb-0.5 flex items-start gap-3 text-left hover:bg-[#F9FAFE] -mx-2 px-2 rounded-xl transition-colors cursor-pointer"
                >
                  <BriefBrandIcon brand={item.brand} />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="text-[12.5px] font-bold text-[#0F172A] leading-snug line-clamp-2">
                      {item.title}
                    </p>
                    <p className="text-[11.5px] text-[#6B7280] font-medium">
                      {item.timeAgo} <span className="mx-1">•</span> {item.category}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </aside>
        </section>

        {/* TOP STORIES SECTION */}
        <section id="weekly-top-stories" className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <h2 className="flex items-center gap-2.5 text-[19px] font-extrabold text-[#0B1224] tracking-[-0.02em]">
                <span className="w-1 h-4.5 rounded-full bg-[#6D4AFF]" />
                <span>Top stories</span>
              </h2>
              <p className="text-[13px] text-[#4B5563]">
                The biggest launches, updates and stories from across the internet.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveTab("Home");
                setSearchQuery("");
              }}
              className="inline-flex items-center gap-1 text-[13px] font-bold text-[#0B1224] hover:text-[#6D4AFF] transition-colors cursor-pointer"
            >
              <span>View all stories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredStories.map((story) => {
              const isSaved = Boolean(bookmarked[story.id]);
              return (
                <article
                  key={story.id}
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    setReaderModal({
                      eyebrow: story.badge,
                      title: story.title,
                      meta: `${story.source} • ${story.readTime}`,
                      image: story.image,
                      paragraphs: story.fullText,
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setReaderModal({
                        eyebrow: story.badge,
                        title: story.title,
                        meta: `${story.source} • ${story.readTime}`,
                        image: story.image,
                        paragraphs: story.fullText,
                      });
                    }
                  }}
                  className="group rounded-[18px] bg-white border border-[#E6E9F2] overflow-hidden shadow-[0_4px_20px_-10px_rgba(15,23,42,0.08)] hover:shadow-[0_12px_30px_-10px_rgba(109,74,255,0.18)] hover:-translate-y-0.5 transition-all flex flex-col cursor-pointer"
                >
                  {/* Thumbnail */}
                  <div className="relative h-[138px] w-full overflow-hidden bg-[#EEF2FF]">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-sm text-[10px] font-extrabold uppercase tracking-[0.06em] text-[#4C1D95] shadow-sm">
                      {story.badge}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                    <div className="space-y-1.5">
                      <h3 className="text-[16px] font-extrabold text-[#0B1224] leading-snug tracking-[-0.015em] group-hover:text-[#5B21B6] transition-colors">
                        {story.title}
                      </h3>
                      <p className="text-[12.5px] text-[#4B5563] leading-relaxed line-clamp-2">
                        {story.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#F1F3F9]">
                      <div className="flex items-center gap-2 text-[12px] text-[#374151] font-medium">
                        <SourceMiniIcon type={story.sourceType} />
                        <span className="font-semibold text-[#111827]">{story.source}</span>
                        <span className="text-[#9CA3AF]">•</span>
                        <span className="text-[#6B7280]">{story.readTime}</span>
                      </div>
                      <button
                        type="button"
                        aria-label={`Bookmark ${story.title}`}
                        onClick={(e) => toggleBookmark(story.id, e)}
                        className={`p-1 rounded-lg transition-colors cursor-pointer ${
                          isSaved
                            ? "text-[#6D4AFF] bg-[#F3F0FF]"
                            : "text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F8]"
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? "fill-[#6D4AFF]" : ""}`} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* EXPLORE THE ISSUE SECTION */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h2 className="flex items-center gap-2.5 text-[19px] font-extrabold text-[#0B1224] tracking-[-0.02em]">
              <span className="w-1 h-4.5 rounded-full bg-[#6D4AFF]" />
              <span>Explore the issue</span>
            </h2>
            <p className="text-[13px] text-[#4B5563]">
              Dive deeper into this week&apos;s biggest topics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {EXPLORE_TOPICS.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => {
                  setActiveTab(topic.filter);
                  document
                    .getElementById("weekly-top-stories")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group rounded-[16px] bg-white border border-[#E6E9F2] px-3.5 py-3 flex items-center gap-3 text-left shadow-[0_2px_10px_-6px_rgba(15,23,42,0.06)] hover:border-[#C4B5FD] hover:shadow-[0_8px_20px_-10px_rgba(109,74,255,0.2)] transition-all cursor-pointer"
              >
                <div
                  className={`w-10 h-10 rounded-xl ${topic.iconBg} flex items-center justify-center shrink-0`}
                >
                  <TopicBadgeIcon kind={topic.icon} className={`w-4.5 h-4.5 ${topic.iconColor}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-bold text-[#0B1224] leading-tight">
                    {topic.label}
                  </div>
                  <div className="text-[11px] text-[#6B7280] leading-tight truncate mt-0.5">
                    {topic.subtitle}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#6B7280] group-hover:translate-x-0.5 group-hover:text-[#6D4AFF] transition-all shrink-0" />
              </button>
            ))}
          </div>
        </section>

        {/* THE LATEST ISSUE BOTTOM BANNER */}
        <section className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-[#E9ECF9] via-[#F7F6FC] to-[#F3F1FC] border border-[#E4E7F2] px-6 sm:px-10 py-6 sm:py-7 shadow-[0_6px_26px_-14px_rgba(15,23,42,0.08)] flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left tilted magazine mockup */}
          <div className="relative w-full md:w-[320px] h-[112px] sm:h-[124px] shrink-0 flex items-center justify-center md:justify-start">
            <div className="w-[260px] h-[175px] rounded-[12px] bg-white shadow-[0_18px_40px_-12px_rgba(15,23,42,0.28)] border border-white/80 overflow-hidden -rotate-[11deg] translate-y-5 flex flex-col">
              <div className="px-4 pt-3.5 pb-2 flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src="/plazza-icon.png"
                    alt="PLAZZA"
                    className="w-6 h-6 object-contain"
                  />
                  <div className="leading-tight">
                    <div className="text-[13px] font-extrabold text-[#0B1224] tracking-[-0.02em]">
                      PLAZZA
                    </div>
                    <div className="text-[12px] font-bold text-[#1F2937] -mt-0.5">
                      Weekly
                    </div>
                  </div>
                </div>
                <span className="text-[9px] font-extrabold tracking-[0.08em] text-[#475569] uppercase">
                  ISSUE 024
                </span>
              </div>
              <div className="flex-1 bg-gradient-to-br from-[#3B82F6] via-[#6366F1] to-[#1E3A8A] relative overflow-hidden">
                <img
                  src="/trending-hq.jpg"
                  alt="Issue 024 cover"
                  className="w-full h-full object-cover opacity-85"
                />
              </div>
            </div>
          </div>

          {/* Center Copy */}
          <div className="flex-1 text-center md:text-left space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#6B7280]">
              THE LATEST ISSUE
            </div>
            <h2 className="text-[22px] sm:text-[26px] font-extrabold tracking-[-0.025em] text-[#0B1224]">
              PLAZZA Weekly — Issue 024
            </h2>
            <p className="text-[13px] sm:text-[13.5px] text-[#4B5563] max-w-[460px]">
              Major launches, AI breakthroughs, standout apps and the people building what&apos;s next.
            </p>
          </div>

          {/* Right CTA */}
          <button
            type="button"
            onClick={() =>
              setReaderModal({
                eyebrow: "THE LATEST ISSUE • ISSUE 024",
                title: "PLAZZA Weekly — Issue 024",
                meta: "Full Digital Edition • 18 min read",
                image: "/trending-hq.jpg",
                paragraphs: [
                  "Welcome to Issue 024 of PLAZZA Weekly — our deep-dive roundup of the biggest launches, AI breakthroughs, standout apps, and breakout founders shaping the internet.",
                  "Browse the Top Stories above or click any brief to read the full summary.",
                ],
              })
            }
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#F9FAFE] border border-[#E2E6EE] text-[#0B1224] text-[13px] font-bold shadow-[0_4px_14px_-4px_rgba(15,23,42,0.1)] transition-all shrink-0 cursor-pointer"
          >
            <span>Read the issue</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </section>
      </main>

      {/* Story Reader Modal */}
      {readerModal && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1224]/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setReaderModal(null)}
        >
          <div
            className="w-full max-w-xl rounded-[24px] bg-white border border-[#E5E7EB] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {readerModal.image && (
              <div className="relative h-48 w-full bg-[#EEF2FF]">
                <img
                  src={readerModal.image}
                  alt={readerModal.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setReaderModal(null)}
                  aria-label="Close reader"
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-[#111827] shadow-sm cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.09em] text-[#6D4AFF]">
                  {readerModal.eyebrow}
                </span>
                {!readerModal.image && (
                  <button
                    type="button"
                    onClick={() => setReaderModal(null)}
                    aria-label="Close reader"
                    className="w-7 h-7 rounded-full bg-[#F3F4F8] hover:bg-[#E5E7EB] flex items-center justify-center text-[#111827] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <h3 className="text-xl font-extrabold text-[#0B1224] leading-tight">
                {readerModal.title}
              </h3>
              <p className="text-xs font-medium text-[#6B7280]">{readerModal.meta}</p>
              <div className="space-y-3 pt-1 text-sm text-[#374151] leading-relaxed">
                {readerModal.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Subscribe Modal */}
      {subscribeOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1224]/45 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSubscribeOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-[24px] bg-white border border-[#E5E7EB] p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src="/plazza-icon.png" alt="PLAZZA" className="w-6 h-6 object-contain" />
                <span className="font-extrabold text-[#0B1224]">
                  PLAZZA <span className="text-[#6D4AFF]">Weekly</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSubscribeOpen(false)}
                aria-label="Close subscribe modal"
                className="w-7 h-7 rounded-full bg-[#F3F4F8] flex items-center justify-center text-[#111827] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {subscribed ? (
              <div className="py-4 text-center space-y-2">
                <div className="w-11 h-11 rounded-full bg-[#ECFDF5] text-[#10B981] flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <p className="font-bold text-[#0B1224]">You&apos;re subscribed!</p>
                <p className="text-xs text-[#6B7280]">
                  Issue 025 will land in your inbox next Monday.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (subscribeEmail.trim()) setSubscribed(true);
                }}
                className="space-y-3"
              >
                <p className="text-sm text-[#4B5563]">
                  Join <strong>1.2M+</strong> readers getting the biggest launches, AI news, and standout apps every week.
                </p>
                <input
                  type="email"
                  required
                  value={subscribeEmail}
                  onChange={(e) => setSubscribeEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F7F8FC] border border-[#E2E6EE] text-sm text-[#111827] focus:outline-none focus:border-[#6D4AFF]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full bg-gradient-to-r from-[#6D4AFF] to-[#7C3AED] text-white text-sm font-semibold shadow-sm cursor-pointer"
                >
                  Subscribe free
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
