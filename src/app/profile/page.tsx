"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Accessibility,
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Bookmark,
  Calendar,
  Check,
  Code2,
  CreditCard,
  Crown,
  ExternalLink,
  Eye,
  Flame,
  Globe,
  Info,
  KeyRound,
  Layers,
  Link2,
  Lock,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  Pencil,
  Rocket,
  RotateCcw,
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
import { ColorBlindMode, useAtlas } from "@/components/AtlasProvider";
import { NotificationsButton } from "@/components/NotificationsButton";
import { ScrollWheelPicker } from "@/components/ScrollWheelPicker";
import { LaunchIconKey } from "@/lib/launchpad-data";
import { Product } from "@/lib/types";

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

function ProfileTabSync({ onTab }: { onTab: (t: ProfileTab) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (
      tabParam === "Overview" ||
      tabParam === "Projects" ||
      tabParam === "Activity" ||
      tabParam === "Saved" ||
      tabParam === "Analytics" ||
      tabParam === "Settings"
    ) {
      onTab(tabParam);
    }
  }, [searchParams, onTab]);
  return null;
}

export default function ProfilePage() {
  const {
    currentUser,
    currentEmail,
    products,
    profiles,
    savedProductIds,
    followedProfileIds,
    notifications,
    accessibility,
    updateAccessibility,
    resetAccessibility,
    toggleSave,
    toggleFollow,
    signOut,
    updateProfile,
    updateEmail,
    resetPassword,
    updateProductSubscription,
  } = useAtlas();
  const [activeTab, setActiveTab] = useState<ProfileTab>("Overview");
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [editOpen, setEditOpen] = useState(false);
  const [followingModalOpen, setFollowingModalOpen] = useState(false);
  const [activityModalOpen, setActivityModalOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const [displayName, setDisplayName] = useState(
    currentUser?.displayName || "Guest Member"
  );
  const [handle, setHandle] = useState(
    currentUser ? `@${currentUser.username}` : "@guest"
  );
  const [role, setRole] = useState("Founder, Developer & Builder");
  const [location, setLocation] = useState(
    currentUser?.location || "United Kingdom"
  );
  const [bio, setBio] = useState(
    currentUser?.bio ||
      "Builder, founder and product creator. I launch products, explore new ideas and share them on Plazza."
  );

  const [newEmailInput, setNewEmailInput] = useState(currentEmail || "");
  const [emailStatus, setEmailStatus] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);
  const [currentPasswordInput, setCurrentPasswordInput] = useState("");
  const [newPasswordInput, setNewPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  const [passwordStatus, setPasswordStatus] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const isNameLocked = Boolean(currentUser?.displayName?.trim());

  const [editingSubProduct, setEditingSubProduct] = useState<Product | null>(
    null
  );
  const [subSpendInput, setSubSpendInput] = useState<number>(250);
  const [subDateInput, setSubDateInput] = useState<string>("");

  const billingDateOptions = useMemo(() => {
    const items: { value: string; label: string }[] = [];
    const today = new Date();
    for (let i = 1; i <= 120; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const iso = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      });
      items.push({ value: iso, label });
    }
    if (subDateInput && !items.some((x) => x.value === subDateInput)) {
      const parsed = new Date(`${subDateInput}T00:00:00`);
      const label = isNaN(parsed.getTime())
        ? subDateInput
        : parsed.toLocaleDateString("en-GB", {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric",
          });
      items.unshift({ value: subDateInput, label });
      items.sort((a, b) => a.value.localeCompare(b.value));
    }
    return items;
  }, [subDateInput]);

  const pricingWheelOptions = useMemo(() => {
    const base = [
      0, 50, 100, 150, 200, 250, 300, 400, 500, 750, 1000, 1500, 2000, 2500,
      3000, 5000, 7500, 10000, 15000, 25000,
    ];
    if (!base.includes(subSpendInput)) {
      base.push(subSpendInput);
      base.sort((a, b) => a - b);
    }
    return base.map((val) => ({
      value: val,
      label: `£${val.toLocaleString()}`,
    }));
  }, [subSpendInput]);

  useEffect(() => {
    if (currentUser) {
      setDisplayName(currentUser.displayName);
      setHandle(`@${currentUser.username}`);
      if (currentUser.location) setLocation(currentUser.location);
      if (currentUser.bio) setBio(currentUser.bio);
    }
    if (currentEmail) {
      setNewEmailInput(currentEmail);
    }
  }, [currentUser, currentEmail]);

  const ownedProducts = currentUser
    ? products.filter(
        (p) =>
          p.developerId === currentUser.id ||
          p.developerUsername === currentUser.username
      )
    : [];

  const openSubscriptionEditor = (prod: Product) => {
    const defaultDate = new Date();
    defaultDate.setDate(defaultDate.getDate() + 30);
    const fallbackDate = defaultDate.toISOString().slice(0, 10);
    const currentSub = prod.subscription;
    setEditingSubProduct(prod);
    setSubSpendInput(
      currentSub?.pendingMonthlySpend ??
        currentSub?.monthlySpend ??
        (prod.isSponsored ? 250 : 0)
    );
    setSubDateInput(
      currentSub?.pendingBillingDate ??
        currentSub?.nextBillingDate ??
        fallbackDate
    );
  };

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
      <Suspense fallback={null}>
        <ProfileTabSync onTab={setActiveTab} />
      </Suspense>
      {/* Top Plazza Navigation Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#ECEEF4]">
        <div className="max-w-[1380px] mx-auto px-4 md:px-7 h-14 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <AtlasLogo size="sm" />
            <span className="text-[19px] font-bold tracking-[-0.03em] text-[#111827]">
              Plazza
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-[13.5px] font-semibold text-[#4B5563]">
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
            <NotificationsButton />
            <Link
              href={currentUser ? "/profile" : "/auth"}
              className="w-8 h-8 rounded-full bg-[#0F172A] text-white text-xs font-bold flex items-center justify-center shadow-xs ring-2 ring-[#EDE9FE]"
            >
              {currentUser?.avatarInitials || "PL"}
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
            {/* Left: Glowing Avatar + Identity + Stats */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6">
              {/* Glowing Circular Avatar */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#090B18] border-[2.5px] border-[#C4B5FD] shadow-[0_0_28px_rgba(167,139,250,0.75),inset_0_0_18px_rgba(139,92,246,0.4)] flex items-center justify-center shrink-0">
                <span className="text-2xl sm:text-[30px] font-bold tracking-tight text-white">
                  {currentUser?.avatarInitials || "PL"}
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl md:text-[26px] font-extrabold tracking-[-0.025em] text-white leading-none">
                    {displayName}
                  </h1>
                  <PurpleVerifiedBadge />
                </div>

                <div className="text-[12.5px] text-[#CBD5E1] font-semibold">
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
                      {ownedProducts.length}
                    </div>
                    <div className="text-xs text-[#CBD5E1]">My Apps</div>
                  </div>
                  <div className="h-6 w-px bg-white/15" />
                  <div>
                    <div className="text-[15px] font-extrabold text-white leading-tight">
                      {ownedProducts
                        .reduce((acc, p) => acc + p.viewsCount, 0)
                        .toLocaleString()}
                    </div>
                    <div className="text-xs text-[#CBD5E1]">App Views</div>
                  </div>
                  <div className="h-6 w-px bg-white/15" />
                  <div>
                    <div className="text-[15px] font-extrabold text-white leading-tight">
                      {(currentUser?.followersCount ?? 0).toLocaleString()}
                    </div>
                    <div className="text-xs text-[#CBD5E1]">Followers</div>
                  </div>
                  <div className="h-6 w-px bg-white/15" />
                  <div>
                    <div className="text-[15px] font-extrabold text-white leading-tight">
                      {(currentUser?.followingCount ?? 0).toLocaleString()}
                    </div>
                    <div className="text-xs text-[#CBD5E1]">Following</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Edit Profile + Sign In/Out + Share */}
            <div className="flex flex-wrap items-center gap-2.5 self-start md:self-center">
              {currentUser ? (
                <>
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
                    onClick={() => signOut()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.1] hover:bg-rose-500/30 border border-white/20 text-white text-[12.5px] font-semibold backdrop-blur-sm transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </>
              ) : (
                <Link
                  href="/auth"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[12.5px] font-semibold shadow-sm transition-colors"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Sign In / Create Account</span>
                </Link>
              )}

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

            {/* Overview Tab: All Important Data & Main Projects (Last 24h & All-Time) */}
            {activeTab === "Overview" && (
              <div className="space-y-4">
                <section className="bg-white rounded-[18px] border border-[#E6E8EE] shadow-[0_1px_3px_rgba(16,24,40,0.03)] p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center shrink-0">
                        <BarChart3 className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-[16px] font-bold tracking-[-0.02em] text-[#111827]">
                          Account Overview · 24h &amp; All-Time
                        </h2>
                        <p className="text-xs text-[#6B7280]">
                          All important performance, engagement, and billing data for your account.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab("Projects")}
                      className="px-3.5 py-1.5 rounded-full bg-[#EFEAFF] hover:bg-[#DDD6FE] text-[#6D28D9] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Manage Projects →
                    </button>
                  </div>

                  {(() => {
                    const totalViewsAll = ownedProducts.reduce((s, p) => s + p.viewsCount, 0);
                    const totalLikesAll = ownedProducts.reduce((s, p) => s + p.likesCount, 0);
                    const totalSavesAll = ownedProducts.reduce((s, p) => s + p.savesCount, 0);
                    const totalReviewsAll = ownedProducts.reduce((s, p) => s + p.reviewCount, 0);
                    const avgRatingAll = ownedProducts.length
                      ? (
                          ownedProducts.reduce((s, p) => s + p.ratingAvg, 0) /
                          ownedProducts.length
                        ).toFixed(1)
                      : "5.0";
                    const totalMonthlySpend = ownedProducts.reduce((s, p) => {
                      const sub = p.subscription;
                      return (
                        s +
                        (sub?.pendingMonthlySpend ??
                          sub?.monthlySpend ??
                          (p.isSponsored ? 250 : 0))
                      );
                    }, 0);

                    const views24h = Math.max(
                      ownedProducts.length * 42,
                      Math.round(totalViewsAll * 0.14)
                    );
                    const likes24h = Math.max(
                      ownedProducts.length * 3,
                      Math.round(totalLikesAll * 0.18)
                    );
                    const saves24h = Math.max(
                      ownedProducts.length,
                      Math.round(totalSavesAll * 0.15)
                    );

                    return (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div className="rounded-2xl bg-[#FAFBFD] border border-[#ECEEF4] p-3.5 space-y-2">
                          <div className="text-xs font-semibold text-[#6B7280]">
                            Total Views
                          </div>
                          <div className="flex items-baseline justify-between gap-2">
                            <div>
                              <div className="text-xs text-[#6B7280]">Last 24h</div>
                              <div className="text-base font-extrabold text-[#16A34A]">
                                +{views24h.toLocaleString()}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-xs text-[#6B7280]">All-Time</div>
                              <div className="text-base font-extrabold text-[#111827]">
                                {totalViewsAll.toLocaleString()}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-2xl bg-[#FAFBFD] border border-[#ECEEF4] p-3.5 space-y-2">
                          <div className="text-xs font-semibold text-[#6B7280]">
                            Total Likes
                          </div>
                          <div className="flex items-baseline justify-between gap-2">
                            <div>
                              <div className="text-xs text-[#6B7280]">Last 24h</div>
                              <div className="text-base font-extrabold text-[#16A34A]">
                                +{likes24h.toLocaleString()}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-xs text-[#6B7280]">All-Time</div>
                              <div className="text-base font-extrabold text-[#111827]">
                                {totalLikesAll.toLocaleString()}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-2xl bg-[#FAFBFD] border border-[#ECEEF4] p-3.5 space-y-2">
                          <div className="text-xs font-semibold text-[#6B7280]">
                            Saves &amp; Reviews
                          </div>
                          <div className="flex items-baseline justify-between gap-2">
                            <div>
                              <div className="text-xs text-[#6B7280]">Saves (24h)</div>
                              <div className="text-base font-extrabold text-[#6D28D9]">
                                +{saves24h.toLocaleString()}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-xs text-[#6B7280]">All-Time</div>
                              <div className="text-base font-extrabold text-[#111827]">
                                {totalReviewsAll} ({avgRatingAll} ★)
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-2xl bg-[#FAFBFD] border border-[#ECEEF4] p-3.5 space-y-2">
                          <div className="text-xs font-semibold text-[#6B7280]">
                            Active Apps &amp; Spend
                          </div>
                          <div className="flex items-baseline justify-between gap-2">
                            <div>
                              <div className="text-xs text-[#6B7280]">Apps</div>
                              <div className="text-base font-extrabold text-[#111827]">
                                {ownedProducts.length}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-xs text-[#6B7280]">Monthly</div>
                              <div className="text-base font-extrabold text-[#111827]">
                                £{totalMonthlySpend.toLocaleString()}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </section>

                {/* Main Projects (24h & All-Time Breakdown) */}
                <section className="bg-white rounded-[18px] border border-[#E6E8EE] shadow-[0_1px_3px_rgba(16,24,40,0.03)] p-4 sm:p-5 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center shrink-0">
                        <Rocket className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-[16px] font-bold tracking-[-0.02em] text-[#111827]">
                          Main Projects · Recent 24h &amp; All-Time
                        </h2>
                        <p className="text-xs text-[#6B7280]">
                          Your top projects with 24-hour momentum alongside all-time totals.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab("Projects")}
                      className="text-xs font-semibold text-[#6D28D9] hover:underline cursor-pointer"
                    >
                      All Projects →
                    </button>
                  </div>

                  {ownedProducts.length > 0 ? (
                    <div className="space-y-3">
                      {ownedProducts.slice(0, 3).map((prod) => {
                        const views24h = Math.max(28, Math.round(prod.viewsCount * 0.15));
                        const likes24h = Math.max(1, Math.round(prod.likesCount * 0.2));
                        const saves24h = Math.max(1, Math.round(prod.savesCount * 0.15));
                        return (
                          <div
                            key={prod.id}
                            className="rounded-2xl border border-[#E6E8EE] bg-[#FAFBFD] p-4 space-y-3"
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex items-center gap-3 min-w-0">
                                {prod.iconUrl ? (
                                  <img
                                    src={prod.iconUrl}
                                    alt={prod.name}
                                    className="w-10 h-10 rounded-xl object-cover border border-[#E6E8EE] shrink-0"
                                  />
                                ) : (
                                  <div
                                    className={`w-10 h-10 rounded-xl ${prod.logoBg} text-white font-bold text-xs flex items-center justify-center shrink-0`}
                                  >
                                    {prod.logoText}
                                  </div>
                                )}
                                <div className="min-w-0">
                                  <Link
                                    href={`/product/${prod.slug}`}
                                    className="text-sm font-bold text-[#111827] hover:text-[#6D28D9] truncate block"
                                  >
                                    {prod.name}
                                  </Link>
                                  <div className="text-xs text-[#6B7280] truncate">
                                    {prod.category} · World Rank #{prod.rankPosition}
                                  </div>
                                </div>
                              </div>
                              <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#15803D] text-xs font-semibold shrink-0">
                                {prod.ratingAvg.toFixed(1)} ★
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                              <div className="rounded-xl bg-white border border-[#ECEEF4] p-3 space-y-1">
                                <div className="text-xs font-bold text-[#6D28D9]">
                                  Last 24 Hours
                                </div>
                                <div className="flex flex-wrap items-center gap-3 text-xs text-[#374151]">
                                  <span>+{views24h.toLocaleString()} views</span>
                                  <span>+{likes24h.toLocaleString()} likes</span>
                                  <span>+{saves24h.toLocaleString()} saves</span>
                                </div>
                              </div>
                              <div className="rounded-xl bg-white border border-[#ECEEF4] p-3 space-y-1">
                                <div className="text-xs font-bold text-[#111827]">
                                  All-Time
                                </div>
                                <div className="flex flex-wrap items-center gap-3 text-xs text-[#374151]">
                                  <span>{prod.viewsCount.toLocaleString()} views</span>
                                  <span>{prod.likesCount.toLocaleString()} likes</span>
                                  <span>{prod.savesCount.toLocaleString()} saves</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {FEATURED_PROJECTS.map((proj, idx) => {
                        const views24h = idx === 0 ? "18.4k" : idx === 1 ? "12.1k" : "9.8k";
                        const likes24h = idx === 0 ? "+1.4k" : idx === 1 ? "+980" : "+740";
                        return (
                          <div
                            key={proj.id}
                            className="rounded-2xl border border-[#E6E8EE] bg-[#FAFBFD] p-4 space-y-3"
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex items-center gap-3 min-w-0">
                                <LaunchpadAppIcon iconKey={proj.iconKey} size="md" />
                                <div className="min-w-0">
                                  <div className="text-sm font-bold text-[#111827] truncate">
                                    {proj.name}
                                  </div>
                                  <div className="text-xs text-[#6B7280] truncate">
                                    {proj.category} · {proj.description}
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                              <div className="rounded-xl bg-white border border-[#ECEEF4] p-3 space-y-1">
                                <div className="text-xs font-bold text-[#6D28D9]">
                                  Last 24 Hours
                                </div>
                                <div className="flex flex-wrap items-center gap-3 text-xs text-[#374151]">
                                  <span>+{views24h} views</span>
                                  <span>{likes24h} likes</span>
                                </div>
                              </div>
                              <div className="rounded-xl bg-white border border-[#ECEEF4] p-3 space-y-1">
                                <div className="text-xs font-bold text-[#111827]">
                                  All-Time
                                </div>
                                <div className="flex flex-wrap items-center gap-3 text-xs text-[#374151]">
                                  <span>{proj.views} views</span>
                                  <span>{proj.likesK}k likes</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              </div>
            )}

            {/* Projects Tab: My Apps & Subscriptions (All Data for User's Own Apps) */}
            {activeTab === "Projects" && (
              <section className="bg-white rounded-[18px] border border-[#E6E8EE] shadow-[0_1px_3px_rgba(16,24,40,0.03)] p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center shrink-0">
                      <Rocket className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-[16px] font-bold tracking-[-0.02em] text-[#111827]">
                        My Apps &amp; Subscriptions ({ownedProducts.length})
                      </h2>
                      <p className="text-xs text-[#6B7280]">
                        All data for your apps, plus subscription &amp; billing date controls.
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/advertise"
                    className="px-3.5 py-1.5 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition-colors"
                  >
                    + Add App
                  </Link>
                </div>

                {!currentUser ? (
                  <div className="p-6 rounded-xl bg-[#FAFBFD] border border-[#ECEEF4] text-center space-y-2">
                    <p className="text-sm font-semibold text-[#111827]">
                      Sign in to view your apps and subscriptions
                    </p>
                    <p className="text-xs text-[#6B7280]">
                      Your apps, reviews, and billing schedules are saved to your account.
                    </p>
                    <Link
                      href="/auth"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7C3AED] text-white text-xs font-semibold"
                    >
                      Sign In
                    </Link>
                  </div>
                ) : ownedProducts.length === 0 ? (
                  <div className="p-6 rounded-xl bg-[#FAFBFD] border border-[#ECEEF4] text-center space-y-2">
                    <p className="text-sm font-semibold text-[#111827]">
                      No apps launched under this account yet
                    </p>
                    <p className="text-xs text-[#6B7280]">
                      Launch an app on Advertise to track its views, likes, reviews, and custom billing schedule here.
                    </p>
                    <Link
                      href="/advertise"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7C3AED] text-white text-xs font-semibold"
                    >
                      Launch an App
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {ownedProducts.map((prod) => {
                      const sub = prod.subscription || {
                        monthlySpend: prod.isSponsored ? 250 : 0,
                        nextBillingDate: (() => {
                          const d = new Date();
                          d.setDate(d.getDate() + 30);
                          return d.toISOString().slice(0, 10);
                        })(),
                      };
                      const activeSpend = sub.monthlySpend;
                      const scheduledSpend = sub.pendingMonthlySpend;
                      const scheduledDate = sub.pendingBillingDate || sub.nextBillingDate;

                      return (
                        <div
                          key={prod.id}
                          className="rounded-2xl border border-[#E6E8EE] bg-[#FAFBFD] p-4 space-y-3"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                            <div className="flex items-start gap-3 min-w-0">
                              {prod.iconUrl ? (
                                <img
                                  src={prod.iconUrl}
                                  alt={prod.name}
                                  className="w-12 h-12 rounded-xl object-cover border border-[#E6E8EE] shrink-0"
                                />
                              ) : (
                                <div
                                  className={`w-12 h-12 rounded-xl ${prod.logoBg} text-white font-bold text-sm flex items-center justify-center shrink-0`}
                                >
                                  {prod.logoText}
                                </div>
                              )}
                              <div className="min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <Link
                                    href={`/product/${prod.slug}`}
                                    className="text-sm font-bold text-[#111827] hover:text-[#6D28D9]"
                                  >
                                    {prod.name}
                                  </Link>
                                  <span className="px-2 py-0.5 rounded-full bg-[#EFEAFF] text-[#6D28D9] text-xs font-semibold">
                                    {prod.category}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#15803D] text-xs font-semibold uppercase">
                                    {prod.status}
                                  </span>
                                </div>
                                <p className="text-xs font-semibold text-[#4B5563]">
                                  {prod.tagline}
                                </p>
                                <p className="text-xs text-[#6B7280] line-clamp-2">
                                  {prod.description}
                                </p>
                                <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B7280] pt-0.5">
                                  <span className="inline-flex items-center gap-1">
                                    <Globe className="w-3.5 h-3.5" />
                                    {prod.websiteUrl}
                                  </span>
                                  <span>Pricing: {prod.pricing}</span>
                                  <span>Platforms: {prod.platforms.join(", ")}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <Link
                                href={`/product/${prod.slug}`}
                                className="px-3 py-1.5 rounded-full bg-white border border-[#E5E7EB] hover:bg-[#F3F4F6] text-xs font-semibold text-[#111827]"
                              >
                                App Page
                              </Link>
                              <Link
                                href="/theatre"
                                className="px-3 py-1.5 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold"
                              >
                                Theatre
                              </Link>
                            </div>
                          </div>

                          {/* App Metrics Grid */}
                          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                            <div className="rounded-xl bg-white border border-[#ECEEF4] p-2.5">
                              <div className="text-xs text-[#6B7280]">World Rank</div>
                              <div className="text-sm font-bold text-[#111827]">
                                #{prod.rankPosition}
                              </div>
                            </div>
                            <div className="rounded-xl bg-white border border-[#ECEEF4] p-2.5">
                              <div className="text-xs text-[#6B7280]">Rating</div>
                              <div className="text-sm font-bold text-[#111827]">
                                {prod.ratingAvg.toFixed(1)} ★ ({prod.reviewCount})
                              </div>
                            </div>
                            <div className="rounded-xl bg-white border border-[#ECEEF4] p-2.5">
                              <div className="text-xs text-[#6B7280]">Views</div>
                              <div className="text-sm font-bold text-[#111827]">
                                {prod.viewsCount.toLocaleString()}
                              </div>
                            </div>
                            <div className="rounded-xl bg-white border border-[#ECEEF4] p-2.5">
                              <div className="text-xs text-[#6B7280]">Likes</div>
                              <div className="text-sm font-bold text-[#111827]">
                                {prod.likesCount.toLocaleString()}
                              </div>
                            </div>
                            <div className="rounded-xl bg-white border border-[#ECEEF4] p-2.5">
                              <div className="text-xs text-[#6B7280]">Saves</div>
                              <div className="text-sm font-bold text-[#111827]">
                                {prod.savesCount.toLocaleString()}
                              </div>
                            </div>
                          </div>

                          {/* Subscription & Billing Date Customizer */}
                          <div className="rounded-xl bg-white border border-[#E6E8EE] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#111827]">
                                <CreditCard className="w-3.5 h-3.5 text-[#6D28D9]" />
                                <span>
                                  Current Plan: £{activeSpend.toLocaleString()}/mo
                                </span>
                                <span className="text-[#6B7280]">·</span>
                                <span className="inline-flex items-center gap-1 text-[#4B5563]">
                                  <Calendar className="w-3.5 h-3.5 text-[#6D28D9]" />
                                  Next Billing Date: {sub.nextBillingDate}
                                </span>
                              </div>
                              {scheduledSpend !== undefined ? (
                                <p className="text-xs font-semibold text-[#15803D]">
                                  Scheduled update: £{scheduledSpend.toLocaleString()}/mo will be charged on {scheduledDate}.
                                </p>
                              ) : (
                                <p className="text-xs text-[#6B7280]">
                                  You can move your billing date and change pricing for the next cycle — it will only be charged on the new date.
                                </p>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => openSubscriptionEditor(prod)}
                              className="px-3.5 py-2 rounded-full bg-[#EFEAFF] hover:bg-[#DDD6FE] text-[#6D28D9] text-xs font-semibold transition-colors shrink-0 cursor-pointer"
                            >
                              Customise Subscription
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* Projects Tab: Featured Projects */}
            {activeTab === "Projects" && (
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
                      <p className="text-xs text-[#6B7280]">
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
                                <div className="text-xs text-[#6B7280]">
                                  {proj.category}
                                </div>
                              </div>
                            </div>

                            <p className="text-xs text-[#4B5563] leading-relaxed min-h-[36px]">
                              {proj.description}
                            </p>
                          </div>
                        </div>

                        <div className="px-3.5 pb-3.5 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => toggleLike(proj.id)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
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

                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6B7280]">
                            <Eye className="w-3.5 h-3.5 text-[#9CA3AF]" />
                            <span>{proj.views}</span>
                          </span>

                          <Link
                            href="/launchpad"
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold transition-colors"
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
                      <p className="text-xs text-[#6B7280]">
                        Your latest activity on Plazza.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActivityModalOpen(true)}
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
                          <div className="text-xs text-[#6B7280]">
                            {act.time}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold shrink-0 ${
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
                      <div className="text-xs text-[#6B7280]">{stat.label}</div>
                      <div className="text-lg font-extrabold text-[#111827] mt-0.5">
                        {stat.val}
                      </div>
                      <div className="text-xs font-bold text-[#16A34A]">
                        ↑ {stat.delta}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Settings Tab */}
            {activeTab === "Settings" && (
              <div className="space-y-4">
                {/* Accessibility (All Optional) */}
                <section className="bg-white rounded-[18px] border border-[#E6E8EE] p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center shrink-0">
                        <Accessibility className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-[16px] font-bold text-[#111827]">
                          Accessibility (Optional)
                        </h2>
                        <p className="text-xs text-[#6B7280]">
                          Customise colour vision, contrast, text size, motion, and reading aids across Plazza.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={resetAccessibility}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] text-xs font-semibold text-[#374151] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Defaults</span>
                    </button>
                  </div>

                  {/* Colour Blindness Mode */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-[#374151]">
                      Colour Blindness &amp; Vision Mode
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                      {(
                        [
                          { id: "none", label: "None (Default)" },
                          { id: "protanopia", label: "Protanopia (Red)" },
                          { id: "deuteranopia", label: "Deuteranopia (Green)" },
                          { id: "tritanopia", label: "Tritanopia (Blue)" },
                          { id: "achromatopsia", label: "Monochrome" },
                        ] as { id: ColorBlindMode; label: string }[]
                      ).map((mode) => {
                        const selected = accessibility.colorBlindMode === mode.id;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() =>
                              updateAccessibility({ colorBlindMode: mode.id })
                            }
                            className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer text-left ${
                              selected
                                ? "bg-[#EFEAFF] border-[#7C3AED] text-[#6D28D9]"
                                : "bg-[#FAFBFD] border-[#E6E8EE] text-[#374151] hover:bg-white"
                            }`}
                          >
                            {mode.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Text Scale */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-[#374151]">
                      Text Size
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: "100", label: "Default (100%)" },
                          { id: "112", label: "Large (112%)" },
                          { id: "125", label: "Extra Large (125%)" },
                        ] as const
                      ).map((scale) => {
                        const selected = accessibility.textScale === scale.id;
                        return (
                          <button
                            key={scale.id}
                            type="button"
                            onClick={() =>
                              updateAccessibility({ textScale: scale.id })
                            }
                            className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                              selected
                                ? "bg-[#EFEAFF] border-[#7C3AED] text-[#6D28D9]"
                                : "bg-[#FAFBFD] border-[#E6E8EE] text-[#374151] hover:bg-white"
                            }`}
                          >
                            {scale.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Optional Accessibility Toggles */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {(
                      [
                        {
                          key: "highContrast",
                          title: "High Contrast Mode",
                          desc: "Boosts contrast across cards, borders, and text.",
                        },
                        {
                          key: "reduceMotion",
                          title: "Reduce Motion",
                          desc: "Disables animations, bounces, and transitions.",
                        },
                        {
                          key: "dyslexiaSpacing",
                          title: "Dyslexia-Friendly Spacing",
                          desc: "Increases letter, word, and line spacing.",
                        },
                        {
                          key: "focusRings",
                          title: "High-Visibility Focus Outlines",
                          desc: "Stronger keyboard navigation focus indicators.",
                        },
                        {
                          key: "underlineLinks",
                          title: "Underline All Links",
                          desc: "Makes clickable links easier to distinguish.",
                        },
                        {
                          key: "alwaysShowCaptions",
                          title: "Always Show Captions",
                          desc: "Keeps video descriptions and captions visible.",
                        },
                      ] as const
                    ).map((item) => {
                      const enabled = accessibility[item.key];
                      return (
                        <button
                          key={item.key}
                          type="button"
                          role="switch"
                          aria-checked={enabled}
                          onClick={() =>
                            updateAccessibility({ [item.key]: !enabled })
                          }
                          className={`p-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            enabled
                              ? "bg-[#EFEAFF]/50 border-[#7C3AED]/40"
                              : "bg-[#FAFBFD] border-[#E6E8EE] hover:bg-white"
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#111827]">
                              {item.title}
                            </div>
                            <div className="text-xs text-[#6B7280]">
                              {item.desc}
                            </div>
                          </div>
                          <span
                            className={`w-10 h-6 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
                              enabled ? "bg-[#7C3AED]" : "bg-[#D1D5DB]"
                            }`}
                          >
                            <span
                              className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                                enabled ? "translate-x-4" : "translate-x-0"
                              }`}
                            />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Account Security: Locked Name + Reset Email & Password */}
                <section className="bg-white rounded-[18px] border border-[#E6E8EE] p-5 space-y-5">
                  <div>
                    <h2 className="text-[16px] font-bold text-[#111827]">
                      Account Security &amp; Credentials
                    </h2>
                    <p className="text-xs text-[#6B7280]">
                      Update your login email or reset your password. Your account name is locked once entered.
                    </p>
                  </div>

                  {/* Locked Name */}
                  <div className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E6E8EE] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#4B5563]">
                        Account Name
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F3F4F6] text-xs font-semibold text-[#6B7280]">
                        <Lock className="w-3 h-3" />
                        Locked
                      </span>
                    </div>
                    <div className="text-sm font-bold text-[#111827]">
                      {displayName}
                    </div>
                    <p className="text-xs text-[#6B7280]">
                      Display name cannot be changed once entered.
                    </p>
                  </div>

                  {/* Reset / Update Email */}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setEmailStatus(null);
                      const res = await updateEmail(newEmailInput);
                      if (res.error) {
                        setEmailStatus({ type: "error", text: res.error });
                      } else {
                        setEmailStatus({
                          type: "success",
                          text: `Email updated to ${newEmailInput.trim().toLowerCase()}`,
                        });
                      }
                    }}
                    className="space-y-2.5 pt-1 border-t border-[#F1F5F9]"
                  >
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-[#374151]">
                      <Mail className="w-3.5 h-3.5 text-[#6D28D9]" />
                      <span>Reset / Update Email Address</span>
                    </label>
                    {emailStatus && (
                      <div
                        className={`p-2.5 rounded-xl text-xs font-semibold ${
                          emailStatus.type === "error"
                            ? "bg-rose-50 text-rose-700"
                            : "bg-[#ECFDF5] text-[#15803D]"
                        }`}
                      >
                        {emailStatus.text}
                      </div>
                    )}
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="email"
                        required
                        value={newEmailInput}
                        onChange={(e) => setNewEmailInput(e.target.value)}
                        placeholder="you@domain.com"
                        className="flex-1 px-3 py-2 rounded-xl border border-[#E5E7EB] text-sm font-semibold text-[#111827] focus:outline-none focus:border-[#7C3AED]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold cursor-pointer shrink-0"
                      >
                        Update Email
                      </button>
                    </div>
                  </form>

                  {/* Reset Password */}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setPasswordStatus(null);
                      if (newPasswordInput !== confirmPasswordInput) {
                        setPasswordStatus({
                          type: "error",
                          text: "New passwords do not match.",
                        });
                        return;
                      }
                      const res = await resetPassword(
                        currentPasswordInput,
                        newPasswordInput
                      );
                      if (res.error) {
                        setPasswordStatus({ type: "error", text: res.error });
                      } else {
                        setPasswordStatus({
                          type: "success",
                          text: "Password updated successfully.",
                        });
                        setCurrentPasswordInput("");
                        setNewPasswordInput("");
                        setConfirmPasswordInput("");
                      }
                    }}
                    className="space-y-2.5 pt-2 border-t border-[#F1F5F9]"
                  >
                    <label className="flex items-center gap-1.5 text-xs font-semibold text-[#374151]">
                      <KeyRound className="w-3.5 h-3.5 text-[#6D28D9]" />
                      <span>Reset Password</span>
                    </label>
                    {passwordStatus && (
                      <div
                        className={`p-2.5 rounded-xl text-xs font-semibold ${
                          passwordStatus.type === "error"
                            ? "bg-rose-50 text-rose-700"
                            : "bg-[#ECFDF5] text-[#15803D]"
                        }`}
                      >
                        {passwordStatus.text}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="password"
                        value={currentPasswordInput}
                        onChange={(e) => setCurrentPasswordInput(e.target.value)}
                        placeholder="Current password"
                        className="px-3 py-2 rounded-xl border border-[#E5E7EB] text-sm font-semibold text-[#111827] focus:outline-none focus:border-[#7C3AED]"
                      />
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={newPasswordInput}
                        onChange={(e) => setNewPasswordInput(e.target.value)}
                        placeholder="New password (6+ chars)"
                        className="px-3 py-2 rounded-xl border border-[#E5E7EB] text-sm font-semibold text-[#111827] focus:outline-none focus:border-[#7C3AED]"
                      />
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={confirmPasswordInput}
                        onChange={(e) => setConfirmPasswordInput(e.target.value)}
                        placeholder="Confirm new password"
                        className="px-3 py-2 rounded-xl border border-[#E5E7EB] text-sm font-semibold text-[#111827] focus:outline-none focus:border-[#7C3AED]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-full bg-[#111827] hover:bg-[#1F2937] text-white text-xs font-semibold cursor-pointer"
                    >
                      Reset Password
                    </button>
                  </form>
                </section>

                {/* Profile Settings */}
                <section className="bg-white rounded-[18px] border border-[#E6E8EE] p-5 space-y-3">
                  <h2 className="text-[16px] font-bold text-[#111827]">
                    Profile Details
                  </h2>
                  <p className="text-xs text-[#6B7280]">
                    Update your public bio, location, and Plazza handle.
                  </p>
                  <button
                    type="button"
                    onClick={() => setEditOpen(true)}
                    className="px-4 py-2 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold cursor-pointer"
                  >
                    Open Profile Editor
                  </button>
                </section>
              </div>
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
                  className="flex items-center justify-between py-1 text-[12.5px] font-semibold text-[#111827] hover:text-[#6D28D9] transition-colors"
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
                  className="flex items-center justify-between py-1 text-[12.5px] font-semibold text-[#111827] hover:text-[#6D28D9] transition-colors"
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
                  className="flex items-center justify-between py-1 text-[12.5px] font-semibold text-[#111827] hover:text-[#6D28D9] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded-[3px] bg-[#111827] text-white text-xs font-extrabold flex items-center justify-center">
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
                  <p className="text-xs text-[#6B7280]">
                    Your achievements on Plazza.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center pt-1">
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-11 h-11 rounded-full bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center">
                    <Crown className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-[#111827]">
                    Founder
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-11 h-11 rounded-full bg-[#FFF1EE] text-[#F97316] flex items-center justify-center">
                    <Flame className="w-5 h-5 fill-[#F97316]/30" />
                  </div>
                  <span className="text-xs font-semibold text-[#111827] leading-tight">
                    Top Launcher
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-11 h-11 rounded-full bg-[#FEF7E6] text-[#F59E0B] flex items-center justify-center">
                    <Star className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-[#111827]">
                    Trending
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-11 h-11 rounded-full bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-[#111827]">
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
                  <span className="px-2 py-0.5 rounded-full bg-[#F1F5F9] text-xs font-bold text-[#374151]">
                    {followedProfileIds.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setFollowingModalOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#374151] hover:text-[#6D28D9] cursor-pointer"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="flex items-center gap-2 pt-0.5 flex-wrap">
                {profiles
                  .filter((pr) => followedProfileIds.includes(pr.id))
                  .slice(0, 4)
                  .map((pr) => (
                    <button
                      key={pr.id}
                      type="button"
                      onClick={() => setFollowingModalOpen(true)}
                      title={pr.displayName}
                      className={`w-10 h-10 rounded-full bg-gradient-to-br ${pr.avatarColor} text-white font-bold text-xs flex items-center justify-center cursor-pointer`}
                    >
                      {pr.avatarInitials}
                    </button>
                  ))}
                {followedProfileIds.length === 0 && (
                  <span className="text-xs text-[#6B7280]">
                    Not following any creators yet.
                  </span>
                )}
                {followedProfileIds.length > 4 && (
                  <button
                    type="button"
                    onClick={() => setFollowingModalOpen(true)}
                    className="w-10 h-10 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#374151] text-xs font-bold flex items-center justify-center transition-colors cursor-pointer"
                  >
                    +{followedProfileIds.length - 4}
                  </button>
                )}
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
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-[#4B5563]">
                    Display Name
                  </label>
                  {isNameLocked && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6B7280]">
                      <Lock className="w-3 h-3" />
                      Locked
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  value={displayName}
                  readOnly={isNameLocked}
                  disabled={isNameLocked}
                  onChange={(e) => {
                    if (!isNameLocked) setDisplayName(e.target.value);
                  }}
                  className={`w-full px-3 py-2 rounded-xl border border-[#E5E7EB] text-sm focus:outline-none ${
                    isNameLocked
                      ? "bg-[#F3F4F6] text-[#6B7280] cursor-not-allowed"
                      : "text-[#111827] focus:border-[#7C3AED]"
                  }`}
                />
                {isNameLocked && (
                  <p className="text-xs text-[#6B7280] mt-1">
                    Name cannot be changed once entered.
                  </p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-[#4B5563] mb-1">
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
                  <label className="block text-xs font-semibold text-[#4B5563] mb-1">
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
                <label className="block text-xs font-semibold text-[#4B5563] mb-1">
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
                <label className="block text-xs font-semibold text-[#4B5563] mb-1">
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
                onClick={() => {
                  updateProfile({
                    displayName: displayName.trim() || "Member",
                    username: handle.trim().replace(/^@/, "") || "member",
                    location: location.trim(),
                    bio: bio.trim(),
                  });
                  setEditOpen(false);
                }}
                className="px-4 py-2 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Customise Subscription & Billing Date Modal */}
      {editingSubProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditingSubProduct(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#111827]">
                  Customise Subscription
                </h3>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  {editingSubProduct.name} — scroll to pick your next billing date &amp; price
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingSubProduct(null)}
                aria-label="Close subscription editor"
                className="w-8 h-8 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Billing Date Scroll Wheel */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#4B5563]">
                    New Billing Date
                  </label>
                  <span className="text-xs font-bold text-[#6D28D9]">
                    {subDateInput}
                  </span>
                </div>
                <ScrollWheelPicker
                  options={billingDateOptions}
                  value={subDateInput}
                  onChange={setSubDateInput}
                  ariaLabel="New Billing Date"
                />
              </div>

              {/* Monthly Pricing Scroll Wheel + Comma Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-semibold text-[#4B5563]">
                    New Monthly Pricing
                  </label>
                  <div className="relative w-28">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#6B7280]">
                      £
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      aria-label="New Monthly Pricing (£ / month)"
                      value={subSpendInput.toLocaleString()}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/[^0-9]/g, "");
                        setSubSpendInput(digits ? Number(digits) : 0);
                      }}
                      className="w-full pl-6 pr-2 py-1 rounded-lg border border-[#E5E7EB] text-xs font-bold text-right text-[#111827] focus:outline-none focus:border-[#7C3AED]"
                    />
                  </div>
                </div>
                <ScrollWheelPicker
                  options={pricingWheelOptions}
                  value={subSpendInput}
                  onChange={setSubSpendInput}
                  ariaLabel="New Monthly Pricing Wheel"
                />
              </div>
            </div>

            <div className="rounded-xl bg-[#EFEAFF]/60 border border-[#7C3AED]/20 p-3 text-xs text-[#4B5563] leading-relaxed">
              Your updated pricing of{" "}
              <strong className="text-[#111827]">
                £{subSpendInput.toLocaleString()}/mo
              </strong>{" "}
              will only be charged on{" "}
              <strong className="text-[#111827]">
                {subDateInput || "your new billing date"}
              </strong>
              . Nothing is charged today.
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setEditingSubProduct(null)}
                className="px-4 py-2 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#374151] text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!subDateInput) return;
                  updateProductSubscription(editingSubProduct.id, {
                    nextBillingDate: subDateInput,
                    monthlySpend: subSpendInput,
                  });
                  setEditingSubProduct(null);
                }}
                className="px-4 py-2 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold cursor-pointer"
              >
                Save Schedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Following Pop-up Modal (Real Followed Creators) */}
      {followingModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Following Creators"
          className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setFollowingModalOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl p-6 space-y-4 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#111827]">
                  Following ({followedProfileIds.length})
                </h3>
                <p className="text-xs text-[#6B7280]">
                  Creators and studios you follow on Plazza.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFollowingModalOpen(false)}
                aria-label="Close following modal"
                className="w-8 h-8 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {followedProfileIds.length === 0 ? (
              <p className="text-xs text-[#6B7280] py-4 text-center">
                You are not following any creators yet.
              </p>
            ) : (
              <div className="divide-y divide-[#F1F5F9]">
                {profiles
                  .filter((pr) => followedProfileIds.includes(pr.id))
                  .map((pr) => (
                    <div
                      key={pr.id}
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <Link
                        href={`/creators/${pr.username}`}
                        onClick={() => setFollowingModalOpen(false)}
                        className="flex items-center gap-3 min-w-0 group"
                      >
                        <div
                          className={`w-10 h-10 rounded-full bg-gradient-to-br ${pr.avatarColor} text-white font-bold text-xs flex items-center justify-center shrink-0`}
                        >
                          {pr.avatarInitials}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[#111827] group-hover:text-[#6D28D9] truncate">
                            {pr.displayName}
                          </div>
                          <div className="text-xs text-[#6B7280] truncate">
                            @{pr.username}
                          </div>
                        </div>
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleFollow(pr.id)}
                        className="px-3.5 py-1.5 rounded-full bg-[#EFEAFF] hover:bg-[#DDD6FE] text-[#6D28D9] text-xs font-semibold cursor-pointer shrink-0"
                      >
                        Following
                      </button>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Recent Activity Pop-up Modal (Real Account Activity) */}
      {activityModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="All Recent Activity"
          className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActivityModalOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl border border-[#E5E7EB] shadow-2xl p-6 space-y-4 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#111827]">
                  All Recent Activity
                </h3>
                <p className="text-xs text-[#6B7280]">
                  Live updates across your apps, billing schedules, and saved apps.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivityModalOpen(false)}
                aria-label="Close activity modal"
                className="w-8 h-8 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {notifications.length > 0 ? (
              <div className="divide-y divide-[#F1F5F9]">
                {notifications.map((n) => (
                  <Link
                    key={n.id}
                    href={n.href || "/profile"}
                    onClick={() => setActivityModalOpen(false)}
                    className="block py-3 hover:bg-[#FAFBFD] rounded-xl px-2 transition-colors"
                  >
                    <div className="text-sm font-bold text-[#111827]">
                      {n.title}
                    </div>
                    <p className="text-xs text-[#4B5563] mt-0.5">{n.message}</p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="divide-y divide-[#F1F5F9]">
                {RECENT_ACTIVITY.map((act) => (
                  <div
                    key={act.id}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <LaunchpadAppIcon iconKey={act.iconKey} size="md" />
                      <div className="min-w-0">
                        <div className="text-xs text-[#111827]">
                          <strong className="font-bold">{act.title}</strong>{" "}
                          {act.action}
                        </div>
                        <div className="text-xs text-[#6B7280]">{act.time}</div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#EFEAFF] text-[#6D28D9] text-xs font-semibold shrink-0">
                      {act.badge}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
