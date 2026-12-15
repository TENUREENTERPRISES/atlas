"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Bookmark,
  Check,
  Code2,
  Crown,
  ExternalLink,
  Eye,
  Flame,
  Info,
  Layers,
  Link2,
  MapPin,
  Pencil,
  Rocket,
  Search,
  Settings,
  Share2,
  Star,
  ThumbsUp,
  Users,
  X,
} from "lucide-react";
import { AtlasLogo } from "@/components/AtlasLogo";
import { LaunchpadAppIcon } from "@/components/LaunchpadIcons";
import { useAtlas } from "@/components/AtlasProvider";
import { LaunchIconKey } from "@/lib/launchpad-data";

type ProfileTab =
  | "Overview"
  | "Projects"
  | "Activity"
  | "Saved"
  | "Analytics"
  | "Settings";

interface FeaturedProject {
  id: string;
  name: string;
  category: string;
  description: string;
  likesK: number;
  views: string;
  iconKey: LaunchIconKey;
  bannerGradient: string;
  bannerWaveColor: string;
}

const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "proj-flowspace",
    name: "Flowspace",
    category: "Productivity",
    description: "A next-gen workspace for creators and teams.",
    likesK: 24.9,
    views: "412.6k",
    iconKey: "flowspace",
    bannerGradient: "from-[#090B11] via-[#171A24] to-[#232734]",
    bannerWaveColor: "rgba(255,255,255,0.28)",
  },
  {
    id: "proj-notely",
    name: "Notely 2.0",
    category: "Productivity",
    description: "A smarter way to take, organise and find your notes.",
    likesK: 18.4,
    views: "286.1k",
    iconKey: "notely",
    bannerGradient: "from-[#0A2F7A] via-[#1D6BF3] to-[#38BDF8]",
    bannerWaveColor: "rgba(186,230,253,0.45)",
  },
  {
    id: "proj-vanta",
    name: "Vanta AI",
    category: "AI Tools",
    description: "AI tools for everyday creators and businesses.",
    likesK: 16.9,
    views: "241.7k",
    iconKey: "vanta",
    bannerGradient: "from-[#2E1065] via-[#6D28D9] to-[#A855F7]",
    bannerWaveColor: "rgba(233,213,255,0.42)",
  },
];

const RECENT_ACTIVITY = [
  {
    id: "act-1",
    iconKey: "flowspace" as LaunchIconKey,
    title: "Flowspace",
    action: "hit 10,000 likes",
    time: "2 hours ago",
    badge: "+4,218 likes",
    badgeTone: "green" as const,
  },
  {
    id: "act-2",
    iconKey: "vanta" as LaunchIconKey,
    title: "Vanta AI",
    action: "was added to Launchpad",
    time: "5 hours ago",
    badge: "Launching Soon",
    badgeTone: "purple" as const,
  },
  {
    id: "act-3",
    iconKey: "notely" as LaunchIconKey,
    title: "Notely 2.0",
    action: "reached #2 Most Anticipated",
    time: "1 day ago",
    badge: "+2,140 waitlist",
    badgeTone: "green" as const,
  },
];

function PurpleVerifiedBadge() {
  return (
    <span
      title="Verified Creator on Plazza"
      className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#7C3AED] text-white shrink-0 shadow-xs"
    >
      <Check className="w-2.5 h-2.5 stroke-[3]" />
    </span>
  );
}

export default function ProfilePage() {
  const { products, savedProductIds, toggleSave } = useAtlas();
  const [activeTab, setActiveTab] = useState<ProfileTab>("Overview");
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [editOpen, setEditOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const [displayName, setDisplayName] = useState("Oli Lodge");
  const [handle, setHandle] = useState("@olilodge");
  const [role, setRole] = useState("Founder, Developer & Builder");
  const [location, setLocation] = useState("Essex, UK");
  const [bio, setBio] = useState(
    "Builder, founder and product creator. I launch products, explore new ideas and share them on Plazza."
  );

  const savedProducts = products.filter((p) => savedProductIds.includes(p.id));

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 1800);
  };

  const tabs: { id: ProfileTab; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "Overview", icon: Layers },
    { id: "Projects", icon: Layers },
    { id: "Activity", icon: Activity },
    { id: "Saved", icon: Bookmark },
    { id: "Analytics", icon: BarChart3 },
    { id: "Settings", icon: Settings },
  ];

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
            <Link href="/launchpad" className="hover:text-[#111827] transition-colors">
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
            <Link
              href="/rankings"
              aria-label="Search"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#4B5563] hover:bg-[#F3F4F6] transition-colors"
            >
              <Search className="w-4 h-4" />
            </Link>
            <Link
              href="/launchpad"
              aria-label="Notifications"
              className="relative w-8 h-8 rounded-full flex items-center justify-center text-[#4B5563] hover:bg-[#F3F4F6] transition-colors"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#7C3AED] ring-2 ring-white" />
            </Link>
            <Link
              href="/profile"
              className="w-8 h-8 rounded-full bg-[#0F172A] text-white text-[11px] font-bold flex items-center justify-center shadow-xs ring-2 ring-[#EDE9FE]"
            >
              OL
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-[1380px] mx-auto px-3 sm:px-4 md:px-7 pt-4 space-y-5">
        {/* Deep Violet-Indigo Wave Hero Banner */}
        <section
          aria-label="Profile Header"
          className="relative overflow-hidden rounded-[22px] bg-[#090B24] p-5 md:px-8 md:py-7 shadow-[0_14px_40px_-12px_rgba(15,23,42,0.4)]"
        >
          {/* Luminous Violet Sweeping Wave Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 65% 95% at 76% 18%, rgba(139,92,246,0.52) 0%, rgba(109,40,217,0.28) 45%, transparent 74%), radial-gradient(ellipse 45% 65% at 15% 65%, rgba(124,58,237,0.24) 0%, transparent 65%), radial-gradient(ellipse 40% 50% at 88% 95%, rgba(168,85,247,0.42) 0%, transparent 65%)",
            }}
          />
          <svg
            viewBox="0 0 1200 220"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-70"
          >
            <path
              d="M320,220 C560,160 720,90 1050,0"
              fill="none"
              stroke="rgba(196,181,253,0.45)"
              strokeWidth="2.5"
            />
            <path
              d="M420,220 C680,170 860,120 1200,40"
              fill="none"
              stroke="rgba(167,139,250,0.28)"
              strokeWidth="2"
            />
          </svg>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
            {/* Left: Glowing OL Avatar + Identity + Stats */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6">
              {/* Glowing Circular OL Avatar */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#090B18] border-[2.5px] border-[#C4B5FD] shadow-[0_0_28px_rgba(167,139,250,0.75),inset_0_0_18px_rgba(139,92,246,0.4)] flex items-center justify-center shrink-0">
                <span className="text-2xl sm:text-[30px] font-bold tracking-tight text-white">
                  OL
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl md:text-[26px] font-extrabold tracking-[-0.025em] text-white leading-none">
                    {displayName}
                  </h1>
                  <PurpleVerifiedBadge />
                </div>

                <div className="text-[12.5px] text-[#CBD5E1] font-medium">
                  {handle}
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-[#E2E8F0]">
                  <span>{role}</span>
                  <span className="inline-flex items-center gap-1 text-[#CBD5E1]">
                    <MapPin className="w-3.5 h-3.5 text-[#A78BFA]" />
                    <span>{location}</span>
                  </span>
                </div>

                {/* 4 Stats Row */}
                <div className="pt-2 flex flex-wrap items-center gap-5 sm:gap-7">
                  <div>
                    <div className="text-[15px] font-extrabold text-white leading-tight">
                      24
                    </div>
                    <div className="text-[11px] text-[#CBD5E1]">Launches</div>
                  </div>
                  <div className="h-6 w-px bg-white/15" />
                  <div>
                    <div className="text-[15px] font-extrabold text-white leading-tight">
                      168.4k
                    </div>
                    <div className="text-[11px] text-[#CBD5E1]">Total Views</div>
                  </div>
                  <div className="h-6 w-px bg-white/15" />
                  <div>
                    <div className="text-[15px] font-extrabold text-white leading-tight">
                      12.9k
                    </div>
                    <div className="text-[11px] text-[#CBD5E1]">Followers</div>
                  </div>
                  <div className="h-6 w-px bg-white/15" />
                  <div>
                    <div className="text-[15px] font-extrabold text-white leading-tight">
                      427
                    </div>
                    <div className="text-[11px] text-[#CBD5E1]">Following</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Edit Profile + Share */}
            <div className="flex items-center gap-2.5 self-start md:self-center">
              <button
                type="button"
                onClick={() => setEditOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.1] hover:bg-white/[0.18] border border-white/20 text-white text-[12.5px] font-semibold backdrop-blur-sm transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit Profile</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                aria-label="Share profile"
                title={copiedShare ? "Link copied!" : "Share profile"}
                className="w-9 h-9 rounded-full bg-white/[0.1] hover:bg-white/[0.18] border border-white/20 text-white flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
              >
                {copiedShare ? (
                  <Check className="w-4 h-4 text-[#34D399]" />
                ) : (
                  <Share2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Main 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-5 items-start">
          {/* Left Main Column */}
          <div className="space-y-4 min-w-0">
            {/* Profile Sub-Tab Bar */}
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white border border-[#E6E8EE] shadow-2xs overflow-x-auto max-w-full no-scrollbar">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? "bg-[#EFEAFF] text-[#6D28D9]"
                        : "text-[#4B5563] hover:text-[#111827] hover:bg-[#F9FAFB]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.id}</span>
                  </button>
                );
              })}
            </div>

            {/* Overview / Projects Tab: Featured Projects */}
            {(activeTab === "Overview" || activeTab === "Projects") && (
              <section className="bg-white rounded-[18px] border border-[#E6E8EE] shadow-[0_1px_3px_rgba(16,24,40,0.03)] p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center shrink-0">
                      <Star className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-[16px] font-bold tracking-[-0.02em] text-[#111827]">
                        Featured Projects
                      </h2>
                      <p className="text-[11.5px] text-[#6B7280]">
                        Your highlighted launches on Plazza.
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/launchpad"
                    className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#F9FAFB] border border-[#E5E7EB] text-[12px] font-semibold text-[#111827] transition-colors"
                  >
                    Manage
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  {FEATURED_PROJECTS.map((proj) => {
                    const isLiked = Boolean(likedIds[proj.id]);
                    const likesText = (
                      proj.likesK + (isLiked ? 0.1 : 0)
                    ).toFixed(1);

                    return (
                      <div
                        key={proj.id}
                        className="group rounded-[15px] border border-[#E6E8EE] hover:border-[#C4B5FD] bg-white overflow-hidden shadow-[0_1px_2px_rgba(16,24,40,0.03)] hover:shadow-[0_12px_26px_-10px_rgba(109,40,217,0.2)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                      >
                        <div>
                          {/* Curved Gradient Header Banner */}
                          <div
                            className={`relative h-20 bg-gradient-to-br ${proj.bannerGradient} overflow-hidden`}
                          >
                            <svg
                              viewBox="0 0 320 90"
                              preserveAspectRatio="none"
                              aria-hidden="true"
                              className="absolute inset-0 w-full h-full"
                            >
                              <path
                                d="M0,78 C95,62 175,30 320,8"
                                fill="none"
                                stroke={proj.bannerWaveColor}
                                strokeWidth="2.5"
                              />
                              <path
                                d="M40,90 C150,70 230,45 320,28 L320,90 Z"
                                fill="rgba(255,255,255,0.08)"
                              />
                            </svg>
                          </div>

                          <div className="p-3.5 space-y-2.5">
                            <div className="flex items-center gap-2.5">
                              <LaunchpadAppIcon iconKey={proj.iconKey} size="md" />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1">
                                  <span className="text-[13.5px] font-bold text-[#111827] truncate">
                                    {proj.name}
                                  </span>
                                  <PurpleVerifiedBadge />
                                </div>
                                <div className="text-[11px] text-[#6B7280]">
                                  {proj.category}
                                </div>
                              </div>
                            </div>

                            <p className="text-[11.5px] text-[#4B5563] leading-relaxed min-h-[36px]">
                              {proj.description}
                            </p>
                          </div>
                        </div>

                        <div className="px-3.5 pb-3.5 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => toggleLike(proj.id)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                              isLiked
                                ? "bg-[#16A34A] text-white"
                                : "bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#15803D]"
                            }`}
                          >
                            <ThumbsUp
                              className={`w-3 h-3 ${
                                isLiked
                                  ? "fill-white text-white"
                                  : "text-[#16A34A] fill-[#16A34A]/20"
                              }`}
                            />
                            <span>{likesText}k</span>
                          </button>

                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6B7280]">
                            <Eye className="w-3.5 h-3.5 text-[#9CA3AF]" />
                            <span>{proj.views}</span>
                          </span>

                          <Link
                            href="/launchpad"
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[11px] font-semibold transition-colors"
                          >
                            <span>View</span>
                            <ExternalLink className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Overview / Activity Tab: Recent Activity */}
            {(activeTab === "Overview" || activeTab === "Activity") && (
              <section className="bg-white rounded-[18px] border border-[#E6E8EE] shadow-[0_1px_3px_rgba(16,24,40,0.03)] p-4 sm:p-5 space-y-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center shrink-0">
                      <Activity className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-[16px] font-bold tracking-[-0.02em] text-[#111827]">
                        Recent Activity
                      </h2>
                      <p className="text-[11.5px] text-[#6B7280]">
                        Your latest activity on Plazza.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab("Activity")}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#374151] hover:text-[#6D28D9] cursor-pointer"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-2.5">
                  {RECENT_ACTIVITY.slice(
                    0,
                    activeTab === "Overview" ? 2 : RECENT_ACTIVITY.length
                  ).map((act) => (
                    <div
                      key={act.id}
                      className="rounded-[14px] border border-[#ECEEF4] bg-[#FAFBFD] hover:bg-white p-3 flex items-center justify-between gap-3 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <LaunchpadAppIcon iconKey={act.iconKey} size="md" />
                        <div className="min-w-0">
                          <div className="text-[12.5px] text-[#111827] truncate">
                            <strong className="font-bold">{act.title}</strong>{" "}
                            <span className="text-[#4B5563]">{act.action}</span>
                          </div>
                          <div className="text-[11px] text-[#6B7280]">
                            {act.time}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 ${
                          act.badgeTone === "green"
                            ? "bg-[#ECFDF5] text-[#15803D]"
                            : "bg-[#EFEAFF] text-[#6D28D9]"
                        }`}
                      >
                        {act.badgeTone === "green" ? (
                          <span>↑</span>
                        ) : (
                          <Rocket className="w-3 h-3" />
                        )}
                        <span>{act.badge}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Saved Tab */}
            {activeTab === "Saved" && (
              <section className="bg-white rounded-[18px] border border-[#E6E8EE] p-5 space-y-3.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-[16px] font-bold text-[#111827]">
                    Saved Apps & Websites ({savedProducts.length})
                  </h2>
                  <Link
                    href="/theatre"
                    className="text-xs font-semibold text-[#6D28D9] hover:underline"
                  >
                    Discover more →
                  </Link>
                </div>
                {savedProducts.length === 0 ? (
                  <p className="text-sm text-[#6B7280]">
                    No saved products yet. Bookmark any app in Theatre or Rankings to see it here.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {savedProducts.map((prod) => (
                      <div
                        key={prod.id}
                        className="rounded-xl border border-[#E6E8EE] p-3 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[#111827] truncate">
                            {prod.name}
                          </div>
                          <div className="text-xs text-[#6B7280]">
                            {prod.category}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleSave(prod.id)}
                          className="px-3 py-1 rounded-full bg-[#EFEAFF] text-[#6D28D9] text-xs font-semibold cursor-pointer"
                        >
                          Saved
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Analytics Tab */}
            {activeTab === "Analytics" && (
              <section className="bg-white rounded-[18px] border border-[#E6E8EE] p-5 space-y-4">
                <h2 className="text-[16px] font-bold text-[#111827]">
                  Creator Analytics (30d)
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: "Total Views", val: "168.4k", delta: "+24.2%" },
                    { label: "Launch Clicks", val: "41.8k", delta: "+18.6%" },
                    { label: "Waitlist Joins", val: "19.2k", delta: "+31.4%" },
                    { label: "Profile Visits", val: "12.9k", delta: "+14.0%" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl bg-[#FAFBFD] border border-[#ECEEF4] p-3"
                    >
                      <div className="text-[11px] text-[#6B7280]">{stat.label}</div>
                      <div className="text-lg font-extrabold text-[#111827] mt-0.5">
                        {stat.val}
                      </div>
                      <div className="text-[11px] font-bold text-[#16A34A]">
                        ↑ {stat.delta}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Settings Tab */}
            {activeTab === "Settings" && (
              <section className="bg-white rounded-[18px] border border-[#E6E8EE] p-5 space-y-3">
                <h2 className="text-[16px] font-bold text-[#111827]">
                  Profile Settings
                </h2>
                <p className="text-xs text-[#6B7280]">
                  Update your public creator card, bio, and Plazza handle.
                </p>
                <button
                  type="button"
                  onClick={() => setEditOpen(true)}
                  className="px-4 py-2 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold cursor-pointer"
                >
                  Open Profile Editor
                </button>
              </section>
            )}
          </div>

          {/* Right Sidebar Column */}
          <aside className="space-y-4">
            {/* About Card */}
            <section className="bg-white rounded-[18px] border border-[#E6E8EE] shadow-[0_1px_3px_rgba(16,24,40,0.03)] p-4 sm:p-5 space-y-3.5">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center">
                  <Info className="w-3.5 h-3.5" />
                </div>
                <h2 className="text-[15px] font-bold text-[#111827]">About</h2>
              </div>

              <p className="text-[12.5px] text-[#4B5563] leading-relaxed">
                {bio}
              </p>

              <div className="pt-1 space-y-2 border-t border-[#F1F5F9]">
                <a
                  href="https://tenure.global"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-1 text-[12.5px] font-medium text-[#111827] hover:text-[#6D28D9] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Link2 className="w-3.5 h-3.5 text-[#6B7280]" />
                    <span>tenure.global</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#9CA3AF]" />
                </a>

                <a
                  href="https://github.com/olilodge"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-1 text-[12.5px] font-medium text-[#111827] hover:text-[#6D28D9] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Code2 className="w-3.5 h-3.5 text-[#6B7280]" />
                    <span>github.com/olilodge</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#9CA3AF]" />
                </a>

                <a
                  href="https://linkedin.com/in/olilodge"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between py-1 text-[12.5px] font-medium text-[#111827] hover:text-[#6D28D9] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded-[3px] bg-[#111827] text-white text-[9px] font-extrabold flex items-center justify-center">
                      in
                    </span>
                    <span>linkedin.com/in/olilodge</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#9CA3AF]" />
                </a>
              </div>
            </section>

            {/* Badges Card */}
            <section className="bg-white rounded-[18px] border border-[#E6E8EE] shadow-[0_1px_3px_rgba(16,24,40,0.03)] p-4 sm:p-5 space-y-3.5">
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center shrink-0 mt-0.5">
                  <Crown className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h2 className="text-[15px] font-bold text-[#111827] leading-tight">
                    Badges
                  </h2>
                  <p className="text-[11px] text-[#6B7280]">
                    Your achievements on Plazza.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center pt-1">
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-11 h-11 rounded-full bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center">
                    <Crown className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#111827]">
                    Founder
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-11 h-11 rounded-full bg-[#FFF1EE] text-[#F97316] flex items-center justify-center">
                    <Flame className="w-5 h-5 fill-[#F97316]/30" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#111827] leading-tight">
                    Top Launcher
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-11 h-11 rounded-full bg-[#FEF7E6] text-[#F59E0B] flex items-center justify-center">
                    <Star className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#111827]">
                    Trending
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-11 h-11 rounded-full bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#111827]">
                    Developer
                  </span>
                </div>
              </div>
            </section>

            {/* Following Card */}
            <section className="bg-white rounded-[18px] border border-[#E6E8EE] shadow-[0_1px_3px_rgba(16,24,40,0.03)] p-4 sm:p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center">
                    <Users className="w-3.5 h-3.5" />
                  </div>
                  <h2 className="text-[15px] font-bold text-[#111827]">
                    Following
                  </h2>
                  <span className="px-2 py-0.5 rounded-full bg-[#F1F5F9] text-[11px] font-bold text-[#374151]">
                    427
                  </span>
                </div>

                <Link
                  href="/rankings"
                  className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#374151] hover:text-[#6D28D9]"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <div className="w-10 h-10 rounded-full bg-[#111827] text-white font-serif font-extrabold text-sm flex items-center justify-center">
                  N
                </div>
                <div className="w-10 h-10 rounded-full bg-[#257CF4] text-white flex items-center justify-center">
                  <Flame className="w-4 h-4 fill-white" />
                </div>
                <div className="w-10 h-10 rounded-full bg-[#131926] text-white flex items-center justify-center">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="w-10 h-10 rounded-full bg-[#7C4DFF] text-white font-bold text-sm flex items-center justify-center">
                  A
                </div>
                <Link
                  href="/rankings"
                  className="w-10 h-10 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#374151] text-[11px] font-bold flex items-center justify-center transition-colors"
                >
                  +422
                </Link>
              </div>
            </section>
          </aside>
        </div>
      </main>

      {/* Edit Profile Modal */}
      {editOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#111827]">Edit Profile</h3>
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                aria-label="Close editor"
                className="w-8 h-8 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-[#4B5563] mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-semibold text-[#4B5563] mb-1">
                    Handle
                  </label>
                  <input
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#7C3AED]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#4B5563] mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#7C3AED]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#4B5563] mb-1">
                  Role
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#4B5563] mb-1">
                  About
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#E5E7EB] text-sm text-[#111827] focus:outline-none focus:border-[#7C3AED]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                className="px-4 py-2 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
