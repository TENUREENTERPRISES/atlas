"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Video,
  BookOpen,
  Layers,
  Upload,
  Globe,
  Sparkles,
  CheckCircle2,
  Trophy,
  Rocket,
  Play,
  ArrowUpRight,
  Star,
  ShieldCheck,
  X,
} from "lucide-react";
import { useAtlas } from "@/components/AtlasProvider";
import { CATEGORIES } from "@/lib/seed-data";
import { Category } from "@/lib/types";

type AdFormat = "video" | "magazine" | "combined";
type PricingModel = "Free app" | "Freemium" | "Paid" | "Subscription";

const QUICK_AMOUNTS = [0, 250, 1000, 5000, 10000, 25000];

function getLeaderboardPlacement(spend: number) {
  if (spend <= 0) {
    return {
      categoryRank: null as number | null,
      worldRank: null as number | null,
      categoryLabel: "Standard Directory",
      worldLabel: "Unranked",
    };
  }
  const categoryRank =
    spend >= 10000
      ? 1
      : Math.max(1, Math.round(45 * Math.exp(-spend / 2600)));
  const worldRank =
    spend >= 25000
      ? 1
      : Math.max(1, Math.round(100 * Math.exp(-spend / 6200)));

  return {
    categoryRank,
    worldRank,
    categoryLabel: `#${categoryRank}`,
    worldLabel: `#${worldRank}`,
  };
}

const PRICING_OPTIONS: PricingModel[] = [
  "Free app",
  "Freemium",
  "Paid",
  "Subscription",
];

const AGE_RATINGS = ["4+", "9+", "12+", "17+"];

export default function CampaignCreatorPage() {
  const { showToast } = useAtlas();

  // Stage 1: App / Website Details & Media
  const [adFormat, setAdFormat] = useState<AdFormat>("combined");
  const [productName, setProductName] = useState("AppFinder");
  const [developerName, setDeveloperName] = useState("");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");
  const [versionNumber, setVersionNumber] = useState("1.0.0");
  const [appSize, setAppSize] = useState("45 MB");
  const [category, setCategory] = useState<Category>("AI");
  const [pricing, setPricing] = useState<PricingModel>("Free app");

  // Platforms & Store Links
  const [iosStoreUrl, setIosStoreUrl] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [supportUrl, setSupportUrl] = useState("");
  const [privacyUrl, setPrivacyUrl] = useState("");

  // Additional Information
  const [features, setFeatures] = useState("Offline mode, Dark mode, Cloud sync");
  const [ageRating, setAgeRating] = useState("4+");
  const [languages, setLanguages] = useState("English");
  const [releaseNotes, setReleaseNotes] = useState("");

  // Media Upload & Live Preview
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [mediaKind, setMediaKind] = useState<"video" | "image" | null>(null);
  const [mediaFileName, setMediaFileName] = useState<string | null>(null);
  const [previewTab, setPreviewTab] = useState<"theatre" | "magazine">("theatre");

  // Stage 2: Monthly Subscription Amount (starts at £250, can go to £0, no upper limit)
  const [monthlySpend, setMonthlySpend] = useState<number>(250);

  // Stage 3: Launch State
  const [launchedId, setLaunchedId] = useState<string | null>(null);
  const [activeStage, setActiveStage] = useState<1 | 2 | 3>(1);
  const stage1Ref = useRef<HTMLElement | null>(null);
  const stage2Ref = useRef<HTMLElement | null>(null);
  const stage3Ref = useRef<HTMLElement | null>(null);

  const scrollToStage = (stage: 1 | 2 | 3) => {
    setActiveStage(stage);
    const el =
      stage === 1
        ? stage1Ref.current
        : stage === 2
        ? stage2Ref.current
        : stage3Ref.current;
    if (!el) return;
    let parent = el.parentElement;
    while (parent) {
      const style = window.getComputedStyle(parent);
      const canScroll =
        (style.overflowY === "auto" || style.overflowY === "scroll") &&
        parent.scrollHeight > parent.clientHeight;
      if (canScroll) {
        const top =
          el.getBoundingClientRect().top -
          parent.getBoundingClientRect().top +
          parent.scrollTop -
          24;
        parent.scrollTo({ top, behavior: "smooth" });
        return;
      }
      parent = parent.parentElement;
    }
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (adFormat === "video") setPreviewTab("theatre");
    if (adFormat === "magazine") setPreviewTab("magazine");
  }, [adFormat]);

  useEffect(() => {
    return () => {
      if (mediaUrl) URL.revokeObjectURL(mediaUrl);
    };
  }, [mediaUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (mediaUrl) URL.revokeObjectURL(mediaUrl);
    const nextUrl = URL.createObjectURL(file);
    setMediaUrl(nextUrl);
    setMediaKind(file.type.startsWith("video/") ? "video" : "image");
    setMediaFileName(file.name);
  };

  const clearMedia = () => {
    if (mediaUrl) URL.revokeObjectURL(mediaUrl);
    setMediaUrl(null);
    setMediaKind(null);
    setMediaFileName(null);
  };

  const placement = useMemo(
    () => getLeaderboardPlacement(monthlySpend),
    [monthlySpend]
  );

  const sliderValue = Math.min(25000, Math.max(0, monthlySpend));
  const sliderPct = (sliderValue / 25000) * 100;

  const displayUrl = (websiteUrl || iosStoreUrl || "https://appfinder.com").replace(
    /^https?:\/\//,
    ""
  );
  const displayHook =
    tagline || description || "Your app description appears here.";

  const handleLaunch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName.trim()) {
      showToast("Please add your app or website name.");
      return;
    }
    const id = `CMP-${Math.floor(100000 + Math.random() * 900000)}`;
    setLaunchedId(id);
    showToast(`Campaign ${id} launched on PLAZZA!`);
  };

  if (launchedId) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#F4F8FF] via-[#F8FAFD] to-white text-[#0B1426] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-xl rounded-[32px] bg-white/95 border border-white p-8 sm:p-10 shadow-[0_24px_60px_-14px_rgba(29,78,216,0.18)] text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#EEF2FF] text-[#1D4ED8] flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F4EA] text-[#137333] text-xs font-semibold">
              Live · {launchedId}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1426] mt-3">
              Submission &amp; Campaign Launched
            </h1>
            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
              <strong>{productName}</strong> ({pricing} · v{versionNumber || "1.0.0"}) is now scheduled across{" "}
              <span className="font-semibold text-[#0B1426]">
                {adFormat === "combined"
                  ? "PLAZZA Theatre & Magazines"
                  : adFormat === "video"
                  ? "PLAZZA Theatre"
                  : "PLAZZA Magazines"}
              </span>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left rounded-2xl bg-[#F4F8FF] border border-[#DCE7FB] p-4">
            <div>
              <div className="text-xs font-semibold text-[#64748B]">
                Monthly Subscription
              </div>
              <div className="text-base font-bold text-[#0B1426]">
                £{monthlySpend.toLocaleString()} / mo
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#64748B]">
                In {category}
              </div>
              <div className="text-base font-bold text-[#1D4ED8]">
                {placement.categoryLabel}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#64748B]">
                In the World
              </div>
              <div className="text-base font-bold text-[#9333EA]">
                {placement.worldLabel}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/theatre"
              className="flex-1 py-3 px-5 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_-6px_rgba(29,78,216,0.45)]"
            >
              <span>View Theatre</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => setLaunchedId(null)}
              className="py-3 px-5 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0B1426] font-semibold text-sm transition-colors"
            >
              Add Another App
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F4F8FF] via-[#F7FAFF] to-[#FFFFFF] text-[#0B1426] pb-32 text-xs sm:text-sm">
      {/* Header */}
      <header className="relative overflow-hidden border-b border-[#E2E8F0]/80 bg-white/85">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_15%_0%,rgba(147,51,234,0.08),transparent_60%),radial-gradient(ellipse_55%_55%_at_85%_0%,rgba(56,189,248,0.1),transparent_60%)]"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF2FF] border border-[#1D4ED8]/20 text-[#1D4ED8] text-xs font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>PLAZZA — Add App or Website</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0B1426] leading-[1.08]">
                Submit &amp; Promote on PLAZZA
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#475569] max-w-xl leading-relaxed">
                Fill in your app or website details, choose your monthly
                subscription amount, and publish directly to PLAZZA.
              </p>
            </div>

            {/* 3-Stage Progress Pills */}
            <div className="flex items-center gap-2 text-xs font-semibold overflow-x-auto no-scrollbar pb-1">
              {(
                [
                  { id: "stage-1", num: 1, label: "App Details" },
                  { id: "stage-2", num: 2, label: "Subscription" },
                  { id: "stage-3", num: 3, label: "Launch" },
                ] as const
              ).map((tab) => {
                const isActive = activeStage === tab.num;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => scrollToStage(tab.num)}
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.97] will-change-transform cursor-pointer ${
                      isActive
                        ? "bg-[#0B1426] text-white hover:bg-[#13294B] shadow-sm"
                        : "bg-white border border-[#DCE7FB] text-[#0B1426] hover:border-[#1D4ED8]/40 hover:bg-[#F8FAFF]"
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full text-xs flex items-center justify-center transition-colors duration-300 ${
                        isActive
                          ? "bg-[#1D4ED8] text-white"
                          : "bg-[#EEF2FF] text-[#1D4ED8]"
                      }`}
                    >
                      {tab.num}
                    </span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      <form
        onSubmit={handleLaunch}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10"
      >
        {/* ============================================================
            STAGE 1: APP / WEBSITE DETAILS & MEDIA
           ============================================================ */}
        <section ref={stage1Ref} id="stage-1" className="scroll-mt-6 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#0B1426] text-white text-xs font-bold flex items-center justify-center">
              1
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0B1426]">
                App &amp; Website Details
              </h2>
              <p className="text-xs sm:text-sm text-[#475569]">
                Simple, clear details so users can discover and download your
                product.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-start">
            {/* Left: Accessible Form Panel */}
            <div className="rounded-[28px] bg-white border border-[#E2E8F0]/80 p-5 sm:p-7 shadow-[0_18px_48px_-14px_rgba(15,23,42,0.08)] space-y-7">
              {/* Placement Format */}
              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-2.5">
                  Where should your app appear?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {(
                    [
                      {
                        id: "video",
                        title: "Video Ad",
                        sub: "PLAZZA Theatre",
                        icon: Video,
                      },
                      {
                        id: "magazine",
                        title: "Magazine Ad",
                        sub: "PLAZZA Magazines",
                        icon: BookOpen,
                      },
                      {
                        id: "combined",
                        title: "Combined",
                        sub: "Theatre + Magazines",
                        icon: Layers,
                        badge: "Recommended",
                      },
                    ] as const
                  ).map((opt) => {
                    const Icon = opt.icon;
                    const active = adFormat === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAdFormat(opt.id)}
                        className={`relative text-left p-3.5 rounded-2xl border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.98] will-change-transform cursor-pointer ${
                          active
                            ? "bg-[#0B1426] text-white border-[#0B1426] shadow-[0_10px_24px_-8px_rgba(11,20,38,0.45)]"
                            : "bg-[#F8FAFD] text-[#0B1426] border-[#E2E8F0] hover:bg-white hover:border-[#1D4ED8]/40"
                        }`}
                      >
                        {"badge" in opt && opt.badge && (
                          <span
                            className={`inline-block mb-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${
                              active
                                ? "bg-[#1D4ED8] text-white"
                                : "bg-[#EEF2FF] text-[#1D4ED8]"
                            }`}
                          >
                            {opt.badge}
                          </span>
                        )}
                        <Icon
                          className={`w-4 h-4 mb-1.5 ${
                            active ? "text-[#38BDF8]" : "text-[#1D4ED8]"
                          }`}
                        />
                        <div className="text-sm font-bold">{opt.title}</div>
                        <div
                          className={`text-xs mt-0.5 ${
                            active ? "text-slate-300" : "text-[#64748B]"
                          }`}
                        >
                          {opt.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Basic App Details */}
              <div className="space-y-4 pt-2 border-t border-[#E2E8F0]">
                <h3 className="text-sm font-bold text-[#0B1426]">
                  Basic Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="app-name"
                      className="block text-xs font-semibold text-[#334155] mb-1.5"
                    >
                      App name *
                    </label>
                    <input
                      id="app-name"
                      type="text"
                      required
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      placeholder="AppFinder"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="developer-name"
                      className="block text-xs font-semibold text-[#334155] mb-1.5"
                    >
                      Developer / company name
                    </label>
                    <input
                      id="developer-name"
                      type="text"
                      value={developerName}
                      onChange={(e) => setDeveloperName(e.target.value)}
                      placeholder="e.g. AppFinder Labs"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="short-tagline"
                    className="block text-xs font-semibold text-[#334155] mb-1.5"
                  >
                    Short description / tagline
                  </label>
                  <input
                    id="short-tagline"
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    placeholder="Discover and compare the best apps in seconds"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="full-description"
                    className="block text-xs font-semibold text-[#334155] mb-1.5"
                  >
                    Full description
                  </label>
                  <textarea
                    id="full-description"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Tell users what your app or website does and why they will love it..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors resize-y"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="version-number"
                      className="block text-xs font-semibold text-[#334155] mb-1.5"
                    >
                      Version number
                    </label>
                    <input
                      id="version-number"
                      type="text"
                      value={versionNumber}
                      onChange={(e) => setVersionNumber(e.target.value)}
                      placeholder="1.0.0"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="app-size"
                      className="block text-xs font-semibold text-[#334155] mb-1.5"
                    >
                      App size
                    </label>
                    <input
                      id="app-size"
                      type="text"
                      value={appSize}
                      onChange={(e) => setAppSize(e.target.value)}
                      placeholder="45 MB"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Categories & Pricing */}
              <div className="space-y-4 pt-2 border-t border-[#E2E8F0]">
                <h3 className="text-sm font-bold text-[#0B1426]">
                  Categories &amp; Pricing
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="primary-category"
                      className="block text-xs font-semibold text-[#334155] mb-1.5"
                    >
                      Primary category
                    </label>
                    <select
                      id="primary-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as Category)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                    >
                      {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="pricing-model"
                      className="block text-xs font-semibold text-[#334155] mb-1.5"
                    >
                      Pricing
                    </label>
                    <select
                      id="pricing-model"
                      value={pricing}
                      onChange={(e) => setPricing(e.target.value as PricingModel)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                    >
                      {PRICING_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Platforms & Store Links */}
              <div className="space-y-4 pt-2 border-t border-[#E2E8F0]">
                <h3 className="text-sm font-bold text-[#0B1426]">
                  Platforms &amp; Store Links
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="ios-url"
                      className="block text-xs font-semibold text-[#334155] mb-1.5"
                    >
                      iOS App Store URL
                    </label>
                    <input
                      id="ios-url"
                      type="url"
                      value={iosStoreUrl}
                      onChange={(e) => setIosStoreUrl(e.target.value)}
                      placeholder="https://apps.apple.com/…"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="website-url"
                      className="block text-xs font-semibold text-[#334155] mb-1.5"
                    >
                      Website (optional)
                    </label>
                    <div className="relative">
                      <Globe className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="website-url"
                        type="url"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        placeholder="https://appfinder.com"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="support-url"
                      className="block text-xs font-semibold text-[#334155] mb-1.5"
                    >
                      Support URL
                    </label>
                    <input
                      id="support-url"
                      type="url"
                      value={supportUrl}
                      onChange={(e) => setSupportUrl(e.target.value)}
                      placeholder="https://appfinder.com/support"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="privacy-url"
                      className="block text-xs font-semibold text-[#334155] mb-1.5"
                    >
                      Privacy policy URL
                    </label>
                    <input
                      id="privacy-url"
                      type="url"
                      value={privacyUrl}
                      onChange={(e) => setPrivacyUrl(e.target.value)}
                      placeholder="https://appfinder.com/privacy"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div className="space-y-4 pt-2 border-t border-[#E2E8F0]">
                <h3 className="text-sm font-bold text-[#0B1426]">
                  Additional Information
                </h3>

                <div>
                  <label
                    htmlFor="features-input"
                    className="block text-xs font-semibold text-[#334155] mb-1.5"
                  >
                    Features (comma separated)
                  </label>
                  <input
                    id="features-input"
                    type="text"
                    value={features}
                    onChange={(e) => setFeatures(e.target.value)}
                    placeholder="Offline mode, Dark mode, Cloud sync"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="age-rating"
                      className="block text-xs font-semibold text-[#334155] mb-1.5"
                    >
                      Age rating
                    </label>
                    <select
                      id="age-rating"
                      value={ageRating}
                      onChange={(e) => setAgeRating(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                    >
                      {AGE_RATINGS.map((rating) => (
                        <option key={rating} value={rating}>
                          {rating}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="languages-input"
                      className="block text-xs font-semibold text-[#334155] mb-1.5"
                    >
                      Languages
                    </label>
                    <input
                      id="languages-input"
                      type="text"
                      value={languages}
                      onChange={(e) => setLanguages(e.target.value)}
                      placeholder="English"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="release-notes"
                    className="block text-xs font-semibold text-[#334155] mb-1.5"
                  >
                    Release notes
                  </label>
                  <textarea
                    id="release-notes"
                    rows={2}
                    value={releaseNotes}
                    onChange={(e) => setReleaseNotes(e.target.value)}
                    placeholder="What's new in this version..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors resize-y"
                  />
                </div>
              </div>

              {/* Media Upload Dropzone */}
              <div className="pt-2 border-t border-[#E2E8F0]">
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold text-[#334155]">
                    Upload Video or Promotional Banner
                  </label>
                  {mediaFileName && (
                    <button
                      type="button"
                      onClick={clearMedia}
                      className="inline-flex items-center gap-1 text-xs text-[#1D4ED8] font-semibold hover:underline"
                    >
                      <X className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  )}
                </div>

                <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#CBD5E1] hover:border-[#1D4ED8] bg-[#F8FAFD] hover:bg-[#F0F6FF] p-5 text-center cursor-pointer transition-colors">
                  <div className="w-10 h-10 rounded-full bg-[#EEF2FF] text-[#1D4ED8] flex items-center justify-center">
                    <Upload className="w-4 h-4" />
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-[#0B1426]">
                    {mediaFileName
                      ? `Loaded: ${mediaFileName}`
                      : "Drop MP4 video or landscape banner image"}
                  </div>
                  <div className="text-xs text-[#64748B]">
                    MP4 / MOV (9:16 for Theatre) or PNG / JPG (16:9 for Magazines)
                  </div>
                  <input
                    type="file"
                    accept="video/*,image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Right: Live Preview Panel */}
            <div className="rounded-[28px] bg-white border border-[#E2E8F0]/80 p-5 sm:p-6 shadow-[0_18px_48px_-14px_rgba(15,23,42,0.08)] space-y-4 lg:sticky lg:top-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#34A853] animate-pulse" />
                  <span className="text-xs font-semibold text-[#0B1426]">
                    Live Preview
                  </span>
                </div>

                {adFormat === "combined" && (
                  <div className="inline-flex p-0.5 rounded-full bg-[#F1F5F9] border border-[#E2E8F0]">
                    <button
                      type="button"
                      onClick={() => setPreviewTab("theatre")}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                        previewTab === "theatre"
                          ? "bg-[#0B1426] text-white"
                          : "text-[#475569]"
                      }`}
                    >
                      Theatre
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewTab("magazine")}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                        previewTab === "magazine"
                          ? "bg-[#0B1426] text-white"
                          : "text-[#475569]"
                      }`}
                    >
                      Magazine
                    </button>
                  </div>
                )}
              </div>

              {/* Preview Stage */}
              {previewTab === "theatre" ? (
                <div className="mx-auto w-full max-w-[300px] aspect-[9/14] rounded-[24px] overflow-hidden relative bg-gradient-to-br from-[#071124] via-[#0B1E3D] to-[#050B16] text-white shadow-xl border border-white/15 flex flex-col justify-between p-4">
                  {mediaUrl && mediaKind === "video" ? (
                    <video
                      src={mediaUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : mediaUrl && mediaKind === "image" ? (
                    <img
                      src={mediaUrl}
                      alt={productName}
                      className="absolute inset-0 w-full h-full object-cover opacity-85"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-44 h-28 rounded-2xl bg-white/8 border border-white/15 flex flex-col items-center justify-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-[#1D4ED8]/90 flex items-center justify-center">
                          <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                        </div>
                        <span className="text-xs font-semibold text-sky-200">
                          THEATRE PREVIEW
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FBBC04] text-[#0B1426] text-xs font-bold">
                      {pricing}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-black/50 border border-white/15 text-xs">
                      {category}
                    </span>
                  </div>

                  <div className="relative z-10 mt-auto pt-12 bg-gradient-to-t from-black/90 via-black/55 to-transparent -mx-4 -mb-4 p-4 space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#1D4ED8] flex items-center justify-center font-bold text-white text-sm shrink-0">
                        {(productName || "A").slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold truncate">
                          {productName || "AppFinder"}
                        </div>
                        <div className="text-xs text-sky-200 truncate">
                          {developerName || displayUrl}
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-slate-200 line-clamp-2 leading-snug">
                      {displayHook}
                    </p>
                    <div className="pt-1">
                      <span className="inline-flex w-full items-center justify-center gap-1.5 py-2 rounded-full bg-[#1D4ED8] text-white text-xs font-semibold">
                        Open App <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-full rounded-[24px] overflow-hidden relative bg-gradient-to-br from-[#071124] via-[#0E2447] to-[#1D4ED8] text-white p-5 shadow-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-xs font-semibold">
                        {pricing}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-xs">
                        {category}
                      </span>
                    </div>
                    <span className="text-xs text-sky-200">
                      v{versionNumber || "1.0.0"} · {appSize || "45 MB"}
                    </span>
                  </div>

                  <div className="h-36 rounded-2xl overflow-hidden bg-black/30 border border-white/15 flex items-center justify-center relative">
                    {mediaUrl && mediaKind === "image" ? (
                      <img
                        src={mediaUrl}
                        alt={productName}
                        className="w-full h-full object-cover"
                      />
                    ) : mediaUrl && mediaKind === "video" ? (
                      <video
                        src={mediaUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center px-4">
                        <div className="text-sm font-bold text-white/90">
                          {productName || "AppFinder"}
                        </div>
                        <div className="text-xs text-sky-200 mt-1">
                          16:9 Magazine Showcase Banner
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-extrabold truncate">
                        {productName || "AppFinder"}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-xs font-bold">
                        <Star className="w-3.5 h-3.5 fill-[#FACC15] text-[#FACC15]" />
                        4.9
                      </span>
                    </div>
                    <p className="text-xs text-slate-200 line-clamp-2">
                      {displayHook}
                    </p>
                    <div className="pt-1 flex items-center gap-2">
                      <span className="px-4 py-1.5 rounded-full bg-white text-[#0B1426] text-xs font-bold">
                        Explore {productName || "App"} ↗
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ============================================================
            STAGE 2: MONTHLY SUBSCRIPTION BUDGET (NO UPPER LIMIT, NO DURATION, NO EST NUMBERS)
           ============================================================ */}
        <section ref={stage2Ref} id="stage-2" className="scroll-mt-6 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#0B1426] text-white text-xs font-bold flex items-center justify-center">
              2
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0B1426]">
                Set Monthly Subscription
              </h2>
              <p className="text-xs sm:text-sm text-[#475569]">
                Choose or type any monthly subscription amount—no upper limit.
              </p>
            </div>
          </div>

          <div className="rounded-[28px] bg-white border border-[#E2E8F0]/80 p-5 sm:p-8 shadow-[0_18px_48px_-14px_rgba(15,23,42,0.08)] space-y-7">
            {/* Budget Display + Unlimited Custom Input */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div>
                <div className="text-xs font-semibold text-[#64748B]">
                  Monthly Subscription Amount
                </div>
                <div className="flex items-baseline gap-2.5 mt-1">
                  <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1426]">
                    £{monthlySpend.toLocaleString()}
                  </span>
                  <span className="text-sm font-semibold text-[#64748B]">
                    / month
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FF] text-[#1D4ED8] text-xs font-bold">
                    <Trophy className="w-3.5 h-3.5" />
                    <span>
                      {category}: {placement.categoryLabel}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3E8FF] text-[#7E22CE] text-xs font-bold">
                    <Globe className="w-3.5 h-3.5" />
                    <span>World: {placement.worldLabel}</span>
                  </span>
                </div>
              </div>

              <div className="w-full sm:w-64">
                <label
                  htmlFor="custom-subscription-amount"
                  className="block text-xs font-semibold text-[#334155] mb-1.5"
                >
                  Enter any amount (£ / month)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#475569]">
                    £
                  </span>
                  <input
                    id="custom-subscription-amount"
                    type="number"
                    min={0}
                    step="any"
                    value={monthlySpend}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setMonthlySpend(Number.isFinite(val) && val >= 0 ? val : 0);
                    }}
                    className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm font-bold text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Slider */}
            <div className="space-y-3">
              <div className="relative py-2">
                <input
                  type="range"
                  min={0}
                  max={25000}
                  step={50}
                  value={sliderValue}
                  onChange={(e) => setMonthlySpend(Number(e.target.value))}
                  aria-label="Monthly subscription slider"
                  style={{
                    background: `linear-gradient(to right, #9333EA 0%, #1D4ED8 ${sliderPct}%, #E2E8F0 ${sliderPct}%, #E2E8F0 100%)`,
                  }}
                  className="w-full h-3 rounded-full appearance-none cursor-pointer accent-[#1D4ED8]"
                />
              </div>

              {/* Quick-Select Amount Buttons */}
              <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar pb-1">
                {QUICK_AMOUNTS.map((amt) => {
                  const isCurrent = monthlySpend === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setMonthlySpend(amt)}
                      className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.97] will-change-transform cursor-pointer ${
                        isCurrent
                          ? "bg-[#1D4ED8] text-white border-[#1D4ED8] shadow-sm"
                          : "bg-[#F8FAFD] text-[#475569] border-[#E2E8F0] hover:border-[#1D4ED8]/40 hover:text-[#0B1426]"
                      }`}
                    >
                      £{amt.toLocaleString()}/mo
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Leaderboard Placement Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl p-5 bg-[#F4F8FF] border border-[#DCE7FB] flex items-center justify-between gap-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-10px_rgba(29,78,216,0.2)] will-change-transform">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
                    <Trophy className="w-4 h-4" />
                    <span>Category Leaderboard</span>
                  </div>
                  <div className="text-sm font-semibold text-[#0B1426]">
                    Your rank in {category}
                  </div>
                  <p className="text-xs text-[#475569]">
                    {placement.categoryRank
                      ? `Places ${productName || "your app"} at #${placement.categoryRank} in ${category}.`
                      : `Listed in the standard ${category} directory.`}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#1D4ED8] transition-all duration-300">
                    {placement.categoryRank ? `#${placement.categoryRank}` : "—"}
                  </div>
                  <div className="text-xs font-semibold text-[#64748B]">
                    {placement.categoryRank ? `in ${category}` : "Standard"}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl p-5 bg-gradient-to-br from-[#0B1426] to-[#13294B] text-white border border-[#1D4ED8]/40 flex items-center justify-between gap-4 shadow-[0_14px_32px_-10px_rgba(29,78,216,0.35)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-10px_rgba(29,78,216,0.5)] will-change-transform">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#38BDF8]">
                    <Globe className="w-4 h-4" />
                    <span>World Leaderboard · The PLAZZA 100</span>
                  </div>
                  <div className="text-sm font-semibold text-white">
                    Your rank in the World
                  </div>
                  <p className="text-xs text-slate-300">
                    {placement.worldRank
                      ? `Places ${productName || "your app"} at #${placement.worldRank} worldwide.`
                      : "Increase above £0/mo to enter The PLAZZA 100."}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#00D4FF] transition-all duration-300">
                    {placement.worldRank ? `#${placement.worldRank}` : "—"}
                  </div>
                  <div className="text-xs font-semibold text-slate-300">
                    {placement.worldRank ? "in the World" : "Unranked"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            STAGE 3: LAUNCH CAMPAIGN
           ============================================================ */}
        <section ref={stage3Ref} id="stage-3" className="scroll-mt-6 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#0B1426] text-white text-xs font-bold flex items-center justify-center">
              3
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0B1426]">
                Launch on PLAZZA
              </h2>
              <p className="text-xs sm:text-sm text-[#475569]">
                Review your app summary and go live on PLAZZA.
              </p>
            </div>
          </div>

          <div className="rounded-[28px] bg-gradient-to-br from-[#0B1426] via-[#0F213E] to-[#132E57] text-white p-6 sm:p-8 shadow-[0_24px_60px_-14px_rgba(11,20,38,0.45)]">
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 items-center">
              {/* Summary Grid */}
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#1D4ED8] flex items-center justify-center font-bold text-lg shadow-lg shrink-0">
                    {(productName || "A").slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-sky-300">
                      {adFormat === "combined"
                        ? "Combined Theatre + Magazine"
                        : adFormat === "video"
                        ? "Theatre Video"
                        : "Magazine Feature"}{" "}
                      · {pricing}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold truncate">
                      {productName || "AppFinder"} ·{" "}
                      <span className="text-sky-200 font-semibold text-base">
                        {category}
                      </span>
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                  <div className="rounded-2xl bg-white/8 border border-white/12 p-4">
                    <div className="text-xs text-slate-300">
                      Monthly Subscription
                    </div>
                    <div className="text-xl font-extrabold mt-0.5">
                      £{monthlySpend.toLocaleString()}
                      <span className="text-xs font-semibold text-slate-300">
                        {" "}
                        / mo
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/8 border border-white/12 p-4">
                    <div className="text-xs text-slate-300">In {category}</div>
                    <div className="text-xl font-extrabold text-[#38BDF8] mt-0.5 truncate">
                      {placement.categoryLabel}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/8 border border-white/12 p-4">
                    <div className="text-xs text-slate-300">In the World</div>
                    <div className="text-xl font-extrabold text-[#00D4FF] mt-0.5 truncate">
                      {placement.worldLabel}
                    </div>
                  </div>
                </div>
              </div>

              {/* Prominent Launch Button Panel */}
              <div className="rounded-3xl bg-white/8 border border-white/15 p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs text-sky-200">
                  <ShieldCheck className="w-4 h-4 text-[#4ADE80] shrink-0" />
                  <span>
                    Transparent monthly billing. Adjust or pause at any time.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-[#9333EA] via-[#1D4ED8] to-[#00D4FF] hover:opacity-95 hover:-translate-y-0.5 active:scale-[0.98] text-white font-bold text-base shadow-[0_14px_34px_-6px_rgba(29,78,216,0.65)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform inline-flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <Rocket className="w-5 h-5" />
                  <span>Launch on PLAZZA</span>
                </button>

                <div className="text-xs text-center text-slate-300">
                  Goes live immediately in{" "}
                  <strong className="text-white">{category}</strong> across
                  PLAZZA
                </div>
              </div>
            </div>
          </div>
        </section>
      </form>
    </div>
  );
}
