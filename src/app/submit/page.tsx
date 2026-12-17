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
  ArrowRight,
  ArrowUpRight,
  Star,
  ShieldCheck,
  X,
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
} from "lucide-react";
import { useAtlas } from "@/components/AtlasProvider";
import { CATEGORIES } from "@/lib/seed-data";
import { Category, MagazineDesign } from "@/lib/types";
import {
  MagazineCanvasRenderer,
  MagazineEditorModal,
} from "@/components/MagazineEditorModal";
import { VideoAdEditorModal } from "@/components/VideoAdEditorModal";

type AdFormat = "video" | "magazine" | "combined";
type PricingModel = "Free app" | "Free" | "Freemium" | "Paid" | "Subscription";
type ProductKind = "app" | "website" | null;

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

const APP_PRICING_OPTIONS: PricingModel[] = [
  "Free app",
  "Freemium",
  "Paid",
  "Subscription",
];

const WEBSITE_PRICING_OPTIONS: PricingModel[] = [
  "Free",
  "Freemium",
  "Paid",
  "Subscription",
];

const AGE_RATINGS = ["4+", "9+", "12+", "17+"];

export default function CampaignCreatorPage() {
  const { showToast, submitProduct, publishMagazineDesign } = useAtlas();

  // Stage 1: App / Website Details & Media
  const [adFormat, setAdFormat] = useState<AdFormat>("combined");
  const [productKind, setProductKind] = useState<ProductKind>(null);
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

  // Media Upload & Live Preview (separate Banner + Video so both can be edited independently)
  const [bannerUrl, setBannerUrl] = useState<string | null>(null);
  const [bannerFileName, setBannerFileName] = useState<string | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoFileName, setVideoFileName] = useState<string | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [previewTab, setPreviewTab] = useState<"theatre" | "magazine">("theatre");

  // Live Preview Customization
  const [ctaText, setCtaText] = useState("Open App");
  const [accentColor, setAccentColor] = useState("#1D4ED8");
  const [cardTheme, setCardTheme] = useState<"navy" | "violet" | "emerald" | "obsidian">("navy");
  const [showPricingBadge, setShowPricingBadge] = useState(true);
  const [showCategoryBadge, setShowCategoryBadge] = useState(true);
  const [iconUrl, setIconUrl] = useState<string | null>(null);
  const [iconFile, setIconFile] = useState<File | null>(null);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [magEditorOpen, setMagEditorOpen] = useState(false);
  const [savedMagazineDesign, setSavedMagazineDesign] =
    useState<MagazineDesign | null>(null);
  const [videoEditorOpen, setVideoEditorOpen] = useState(false);
  const [videoAdSaved, setVideoAdSaved] = useState(false);
  const [previewModalView, setPreviewModalView] = useState<
    "theatre" | "magazine" | "details"
  >("theatre");

  const isWebsite = productKind === "website";
  const isApp = productKind === "app";
  const pricingOptions = isWebsite ? WEBSITE_PRICING_OPTIONS : APP_PRICING_OPTIONS;

  const handleSelectProductKind = (next: ProductKind) => {
    setProductKind((prev) => {
      const resolved = prev === next ? null : next;
      if (resolved === "website") {
        if (ctaText === "Open App" || ctaText === "Download") setCtaText("Visit Site");
        if (pricing === "Free app") setPricing("Free");
      } else {
        if (ctaText === "Visit Site" || ctaText === "Open Site") setCtaText("Open App");
        if (pricing === "Free") setPricing("Free app");
      }
      return resolved;
    });
  };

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

  const publishedMediaRef = useRef(false);

  useEffect(() => {
    return () => {
      if (bannerUrl && !publishedMediaRef.current) URL.revokeObjectURL(bannerUrl);
    };
  }, [bannerUrl]);

  useEffect(() => {
    return () => {
      if (videoUrl && !publishedMediaRef.current) URL.revokeObjectURL(videoUrl);
    };
  }, [videoUrl]);

  const handleBannerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (bannerUrl && !publishedMediaRef.current) URL.revokeObjectURL(bannerUrl);
    publishedMediaRef.current = false;
    setBannerUrl(URL.createObjectURL(file));
    setBannerFileName(file.name);
    setBannerFile(file);
  };

  const clearBanner = () => {
    if (bannerUrl && !publishedMediaRef.current) URL.revokeObjectURL(bannerUrl);
    publishedMediaRef.current = false;
    setBannerUrl(null);
    setBannerFileName(null);
    setBannerFile(null);
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (videoUrl && !publishedMediaRef.current) URL.revokeObjectURL(videoUrl);
    publishedMediaRef.current = false;
    setVideoUrl(URL.createObjectURL(file));
    setVideoFileName(file.name);
    setVideoFile(file);
  };

  const clearVideo = () => {
    if (videoUrl && !publishedMediaRef.current) URL.revokeObjectURL(videoUrl);
    publishedMediaRef.current = false;
    setVideoUrl(null);
    setVideoFileName(null);
    setVideoFile(null);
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
    tagline ||
    description ||
    (isWebsite
      ? "Your website description appears here."
      : "Your app description appears here.");

  const handleLaunch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName.trim()) {
      showToast(
        isWebsite
          ? "Please add your website name."
          : "Please add your app or website name."
      );
      return;
    }
    publishedMediaRef.current = true;
    const resolvedType =
      productKind ?? (iosStoreUrl.trim() ? "app" : "website");
    submitProduct({
      name: productName.trim(),
      tagline:
        tagline.trim() ||
        description.trim() ||
        "Featured on PLAZZA",
      description:
        description.trim() ||
        tagline.trim() ||
        "Featured on PLAZZA",
      type: resolvedType,
      category,
      websiteUrl:
        websiteUrl.trim() || iosStoreUrl.trim() || "https://plazza.app",
      downloadUrl: isWebsite
        ? websiteUrl.trim() || undefined
        : iosStoreUrl.trim() || websiteUrl.trim() || undefined,
      pricing,
      platforms: isWebsite
        ? ["Web"]
        : iosStoreUrl.trim()
        ? ["iOS", "Web"]
        : ["Web"],
      videoTitle: `${productName.trim()} — Live Showcase`,
      videoCaption: displayHook,
      autoApprove: true,
      isSponsored: monthlySpend > 0,
      developerName: developerName.trim() || undefined,
      videoUrl: videoUrl || undefined,
      imageUrl: bannerUrl || undefined,
      iconUrl: iconUrl || undefined,
      accentColor,
      ctaText: ctaText.trim() || undefined,
      adFormat,
      features: features
        .split(",")
        .map((f) => f.trim())
        .filter(Boolean),
      rankPosition: placement.worldRank || undefined,
      monthlySpend,
      mediaFile: videoFile,
      bannerFile,
      iconFile,
    });
    if (
      savedMagazineDesign &&
      (adFormat === "magazine" || adFormat === "combined")
    ) {
      await publishMagazineDesign(savedMagazineDesign);
    }
    const id = `CMP-${Math.floor(100000 + Math.random() * 900000)}`;
    setLaunchedId(id);
  };

  if (launchedId) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#F4F8FF] via-[#F8FAFD] to-white text-[#0B1426] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-xl rounded-[32px] bg-white/95 border border-white p-8 sm:p-10 shadow-[0_24px_60px_-14px_rgba(29,78,216,0.18)] text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#FEF7E0] text-[#B06000] flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF7E0] text-[#B06000] text-xs font-semibold">
              Payment Completed · Pending Admin Approval · {launchedId}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1426] mt-3">
              Advertisement Sent for Approval
            </h1>
            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
              <strong>{productName}</strong> has completed payment and is now in{" "}
              <span className="font-semibold text-[#0B1426]">Pending Advertisements</span>.
              Once approved by an admin on the Admin Dashboard, it will go live across{" "}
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
              href="/admin"
              className="flex-1 py-3 px-5 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_-6px_rgba(29,78,216,0.45)]"
            >
              <span>Open Admin Dashboard</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => setLaunchedId(null)}
              className="py-3 px-5 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0B1426] font-semibold text-sm transition-colors cursor-pointer"
            >
              Submit Another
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
                  {
                    id: "stage-1",
                    num: 1,
                    label: isWebsite
                      ? "Website Details"
                      : isApp
                      ? "App Details"
                      : "Details",
                  },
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
                {isWebsite
                  ? "Website Details"
                  : isApp
                  ? "App Details"
                  : "App & Website Details"}
              </h2>
              <p className="text-xs sm:text-sm text-[#475569]">
                {isWebsite
                  ? "Simple, clear details so users can discover and visit your website."
                  : "Simple, clear details so users can discover and download your product."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-start">
            {/* Left: Accessible Form Panel */}
            <div className="min-w-0 rounded-[28px] bg-white border border-[#E2E8F0]/80 p-5 sm:p-7 shadow-[0_18px_48px_-14px_rgba(15,23,42,0.08)] space-y-7">
              {/* Optional Product Type Selector */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <label className="block text-xs font-semibold text-[#334155]">
                    What are you advertising? (Optional)
                  </label>
                  {productKind !== null && (
                    <button
                      type="button"
                      onClick={() => handleSelectProductKind(productKind)}
                      className="text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                    >
                      Clear selection
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {(
                    [
                      {
                        id: null,
                        title: "Both / Flexible",
                        sub: "Show all app & web fields",
                        icon: Sparkles,
                      },
                      {
                        id: "app",
                        title: "App",
                        sub: "iOS, Store & release layout",
                        icon: Rocket,
                      },
                      {
                        id: "website",
                        title: "Website",
                        sub: "Clean web-focused layout",
                        icon: Globe,
                      },
                    ] as const
                  ).map((kind) => {
                    const Icon = kind.icon;
                    const active = productKind === kind.id;
                    return (
                      <button
                        key={String(kind.id)}
                        type="button"
                        onClick={() =>
                          kind.id === null
                            ? setProductKind(null)
                            : handleSelectProductKind(kind.id)
                        }
                        className={`text-left p-3.5 rounded-2xl border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.98] will-change-transform cursor-pointer ${
                          active
                            ? "bg-[#0B1426] text-white border-[#0B1426] shadow-[0_10px_24px_-8px_rgba(11,20,38,0.45)]"
                            : "bg-[#F8FAFD] text-[#0B1426] border-[#E2E8F0] hover:bg-white hover:border-[#1D4ED8]/40"
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 mb-1.5 ${
                            active ? "text-[#38BDF8]" : "text-[#1D4ED8]"
                          }`}
                        />
                        <div className="text-sm font-bold">{kind.title}</div>
                        <div
                          className={`text-xs mt-0.5 ${
                            active ? "text-slate-300" : "text-[#64748B]"
                          }`}
                        >
                          {kind.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Placement Format */}
              <div className="pt-2 border-t border-[#E2E8F0]">
                <label className="block text-xs font-semibold text-[#334155] mb-2.5">
                  Where should your {isWebsite ? "website" : isApp ? "app" : "product"} appear?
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

                {(adFormat === "video" || adFormat === "magazine" || adFormat === "combined") && (
                  <div className="mt-3 rounded-2xl bg-[#EEF2FF] border border-[#C7D2FE] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold text-[#0B1426]">
                        PLAZZA Ad Studios
                      </div>
                      <div className="text-xs text-[#475569]">
                        Design your banner &amp; video ad, click Done to save, then carry on to pay &amp; publish.
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {(adFormat === "video" || adFormat === "combined") && (
                        <button
                          type="button"
                          onClick={() => setVideoEditorOpen(true)}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#0B1426] hover:bg-[#1E293B] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
                        >
                          <Video className="w-3.5 h-3.5" />
                          <span>{videoAdSaved ? "Video Saved ✓" : "Edit Video Ad"}</span>
                        </button>
                      )}
                      {(adFormat === "magazine" || adFormat === "combined") && (
                        <button
                          type="button"
                          onClick={() => setMagEditorOpen(true)}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{savedMagazineDesign ? "Banner Saved ✓" : "Open Magazine Editor"}</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Basic Details */}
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
                      {isWebsite ? "Website name *" : isApp ? "App name *" : "App or website name *"}
                    </label>
                    <input
                      id="app-name"
                      type="text"
                      required
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      placeholder={isWebsite ? "AppFinder Web" : "AppFinder"}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="developer-name"
                      className="block text-xs font-semibold text-[#334155] mb-1.5"
                    >
                      {isWebsite ? "Company / creator name" : "Developer / company name"}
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
                    placeholder={
                      isWebsite
                        ? "Discover what makes your website stand out in seconds"
                        : "Discover and compare the best apps in seconds"
                    }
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
                    placeholder={
                      isWebsite
                        ? "Tell visitors what your website offers and why they will love it..."
                        : "Tell users what your app or website does and why they will love it..."
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors resize-y"
                  />
                </div>

                {!isWebsite && (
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
                )}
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
                      {pricingOptions.map((opt) => (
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
                  {isWebsite ? "Website & Support Links" : "Platforms & Store Links"}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {!isWebsite && (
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
                  )}

                  <div className={isWebsite ? "sm:col-span-2" : ""}>
                    <label
                      htmlFor="website-url"
                      className="block text-xs font-semibold text-[#334155] mb-1.5"
                    >
                      {isWebsite ? "Website URL" : "Website (optional)"}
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
                    {isWebsite
                      ? "Key highlights (comma separated)"
                      : "Features (comma separated)"}
                  </label>
                  <input
                    id="features-input"
                    type="text"
                    value={features}
                    onChange={(e) => setFeatures(e.target.value)}
                    placeholder={
                      isWebsite
                        ? "Fast web app, Dark mode, Free tier"
                        : "Offline mode, Dark mode, Cloud sync"
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                  />
                </div>

                <div className={`grid grid-cols-1 ${!isWebsite ? "sm:grid-cols-2" : ""} gap-4`}>
                  {!isWebsite && (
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
                  )}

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

                {!isWebsite && (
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
                )}
              </div>

              {/* Simple Banner & Video Editor */}
              <div className="pt-3 border-t border-[#E2E8F0] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#0B1426]">
                    Edit Banner &amp; Video
                  </h3>
                  <span className="text-xs text-[#64748B]">
                    Upload or edit each one, then carry on
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* 1. Edit Banner Card */}
                  <div className="min-w-0 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFD] p-4 flex flex-col justify-between gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-[#EEF2FF] text-[#1D4ED8] flex items-center justify-center">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#0B1426]">
                            Banner
                          </div>
                          <div className="text-xs text-[#64748B]">
                            16:9 Magazine Cover
                          </div>
                        </div>
                      </div>
                      {bannerFileName && (
                        <button
                          type="button"
                          onClick={clearBanner}
                          className="inline-flex items-center gap-1 text-xs text-[#1D4ED8] font-semibold hover:underline cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          Remove
                        </button>
                      )}
                    </div>

                    {savedMagazineDesign ? (
                      <div
                        aria-label="Saved magazine banner preview"
                        className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#0B1426]"
                      >
                        <MagazineCanvasRenderer design={savedMagazineDesign} />
                      </div>
                    ) : bannerUrl ? (
                      <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#0B1426]">
                        <img
                          src={bannerUrl}
                          alt="Banner preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[16/9] rounded-xl border border-dashed border-[#CBD5E1] bg-white/80 flex items-center justify-center text-xs text-[#64748B] px-3 text-center">
                        {bannerFileName || "PNG / JPG promotional banner"}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                      <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] text-xs font-semibold text-[#0B1426] cursor-pointer transition-colors">
                        <Upload className="w-3.5 h-3.5 text-[#1D4ED8]" />
                        <span>{bannerUrl ? "Replace Banner" : "Upload Banner"}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleBannerChange}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => setMagEditorOpen(true)}
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-xs font-semibold text-white transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{savedMagazineDesign ? "Saved ✓" : "Edit Banner"}</span>
                      </button>
                    </div>
                  </div>

                  {/* 2. Edit Video Card */}
                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFD] p-4 flex flex-col justify-between gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-[#EEF2FF] text-[#1D4ED8] flex items-center justify-center">
                          <Video className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#0B1426]">
                            Theatre Video
                          </div>
                          <div className="text-xs text-[#64748B]">
                            9:16 MP4 / MOV Showcase
                          </div>
                        </div>
                      </div>
                      {videoFileName && (
                        <button
                          type="button"
                          onClick={clearVideo}
                          className="inline-flex items-center gap-1 text-xs text-[#1D4ED8] font-semibold hover:underline cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          Remove
                        </button>
                      )}
                    </div>

                    {videoUrl ? (
                      <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#0B1426]">
                        <video
                          src={videoUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          controls
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[16/9] rounded-xl border border-dashed border-[#CBD5E1] bg-white/80 flex items-center justify-center text-xs text-[#64748B] px-3 text-center">
                        {videoFileName || "MP4 / MOV video for Theatre"}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                      <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] text-xs font-semibold text-[#0B1426] cursor-pointer transition-colors">
                        <Upload className="w-3.5 h-3.5 text-[#1D4ED8]" />
                        <span>{videoUrl ? "Replace Video" : "Upload Video"}</span>
                        <input
                          type="file"
                          accept="video/*"
                          onChange={handleVideoChange}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => setVideoEditorOpen(true)}
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-xs font-semibold text-white transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{videoAdSaved ? "Saved ✓" : "Edit Video Ad"}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Carry On CTA */}
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => scrollToStage(2)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
                  >
                    <span>Carry On to Subscription</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Live Preview Panel */}
            <div className="min-w-0 rounded-[28px] bg-white border border-[#E2E8F0]/80 p-5 sm:p-6 shadow-[0_18px_48px_-14px_rgba(15,23,42,0.08)] space-y-4 lg:sticky lg:top-6">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewModalOpen(true)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F8FAFD] hover:bg-[#EEF2FF] border border-[#E2E8F0] hover:border-[#1D4ED8]/40 text-xs font-bold text-[#0B1426] hover:text-[#1D4ED8] transition-all duration-200 cursor-pointer"
                >
                  <span className="w-2 h-2 rounded-full bg-[#34A853] animate-pulse" />
                  <span>{isWebsite ? "Preview Website" : "Preview App"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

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
                <div
                  className={`mx-auto w-full max-w-[300px] aspect-[9/14] rounded-[24px] overflow-hidden relative text-white shadow-xl border border-white/15 flex flex-col justify-between p-4 transition-all duration-300 ${
                    cardTheme === "violet"
                      ? "bg-gradient-to-br from-[#190B33] via-[#2E1065] to-[#090514]"
                      : cardTheme === "emerald"
                      ? "bg-gradient-to-br from-[#032118] via-[#064E3B] to-[#02120D]"
                      : cardTheme === "obsidian"
                      ? "bg-gradient-to-br from-[#111827] via-[#1F2937] to-[#030712]"
                      : "bg-gradient-to-br from-[#071124] via-[#0B1E3D] to-[#050B16]"
                  }`}
                >
                  {videoUrl ? (
                    <video
                      src={videoUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : bannerUrl ? (
                    <img
                      src={bannerUrl}
                      alt={productName}
                      className="absolute inset-0 w-full h-full object-cover opacity-85"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => setPreviewModalOpen(true)}
                        aria-label="Open interactive app preview"
                        className="w-44 h-28 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 flex flex-col items-center justify-center gap-2 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                      >
                        <div
                          style={{ backgroundColor: accentColor }}
                          className="w-10 h-10 rounded-full flex items-center justify-center shadow-md"
                        >
                          <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                        </div>
                        <span className="text-xs font-semibold text-sky-200">
                          TAP TO PREVIEW
                        </span>
                      </button>
                    </div>
                  )}

                  <div className="relative z-10 flex items-center justify-between gap-2 min-h-[24px]">
                    {showPricingBadge ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FBBC04] text-[#0B1426] text-xs font-bold">
                        {pricing}
                      </span>
                    ) : (
                      <span />
                    )}
                    {showCategoryBadge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-black/50 border border-white/15 text-xs">
                        {category}
                      </span>
                    )}
                  </div>

                  <div className="relative z-10 mt-auto pt-12 bg-gradient-to-t from-black/90 via-black/55 to-transparent -mx-4 -mb-4 p-4 space-y-2">
                    <div className="flex items-center gap-2.5">
                      {iconUrl ? (
                        <img
                          src={iconUrl}
                          alt={productName}
                          className="w-9 h-9 rounded-xl object-cover shrink-0 border border-white/20"
                        />
                      ) : (
                        <div
                          style={{ backgroundColor: accentColor }}
                          className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white text-sm shrink-0"
                        >
                          {(productName || "A").slice(0, 2).toUpperCase()}
                        </div>
                      )}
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
                      <button
                        type="button"
                        onClick={() => setPreviewModalOpen(true)}
                        style={{ backgroundColor: accentColor }}
                        className="inline-flex w-full items-center justify-center gap-1.5 py-2 rounded-full text-white text-xs font-semibold hover:opacity-90 active:scale-[0.98] transition-all duration-200 cursor-pointer shadow-md"
                      >
                        <span>{ctaText || "Open App"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className={`w-full rounded-[24px] overflow-hidden relative text-white p-5 shadow-xl space-y-4 transition-all duration-300 ${
                    cardTheme === "violet"
                      ? "bg-gradient-to-br from-[#190B33] via-[#3B0764] to-[#6D28D9]"
                      : cardTheme === "emerald"
                      ? "bg-gradient-to-br from-[#032118] via-[#064E3B] to-[#047857]"
                      : cardTheme === "obsidian"
                      ? "bg-gradient-to-br from-[#111827] via-[#1F2937] to-[#374151]"
                      : "bg-gradient-to-br from-[#071124] via-[#0E2447] to-[#1D4ED8]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 min-h-[24px]">
                      {showPricingBadge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-xs font-semibold">
                          {pricing}
                        </span>
                      )}
                      {showCategoryBadge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-xs">
                          {category}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-sky-200">
                      {isWebsite
                        ? displayUrl
                        : `v${versionNumber || "1.0.0"} · ${appSize || "45 MB"}`}
                    </span>
                  </div>

                  <div className="rounded-2xl overflow-hidden bg-black/30 border border-white/15 flex items-center justify-center relative">
                    {savedMagazineDesign ? (
                      <div className="w-full">
                        <MagazineCanvasRenderer
                          design={savedMagazineDesign}
                          interactive
                        />
                      </div>
                    ) : bannerUrl ? (
                      <img
                        src={bannerUrl}
                        alt={productName}
                        className="w-full h-36 object-cover"
                      />
                    ) : videoUrl ? (
                      <video
                        src={videoUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-36 object-cover"
                      />
                    ) : (
                      <div className="h-36 flex flex-col items-center justify-center text-center px-4">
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
                      <button
                        type="button"
                        onClick={() => setPreviewModalOpen(true)}
                        style={{ color: accentColor }}
                        className="px-4 py-1.5 rounded-full bg-white hover:bg-slate-100 active:scale-[0.98] text-xs font-bold transition-all duration-200 cursor-pointer shadow-sm"
                      >
                        {ctaText === "Open App"
                          ? `Explore ${productName || "App"} ↗`
                          : `${ctaText} ↗`}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Customize Appearance Controls */}
              <div className="pt-4 border-t border-[#E2E8F0] space-y-4">
                <div className="text-xs font-bold text-[#0B1426]">
                  Customize Appearance
                </div>

                {/* CTA Button Label + Presets */}
                <div className="space-y-2">
                  <label
                    htmlFor="cta-text-input"
                    className="block text-xs font-semibold text-[#334155]"
                  >
                    Button Label
                  </label>
                  <input
                    id="cta-text-input"
                    type="text"
                    value={ctaText}
                    onChange={(e) => setCtaText(e.target.value)}
                    placeholder="Open App"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-xs font-semibold text-[#0B1426] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-colors"
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {(isWebsite
                      ? ["Visit Site", "Try Free", "Explore", "Open Site"]
                      : ["Open App", "Try Free", "Download", "Visit Site"]
                    ).map(
                      (preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setCtaText(preset)}
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                            ctaText === preset
                              ? "bg-[#0B1426] text-white border-[#0B1426]"
                              : "bg-[#F8FAFD] text-[#475569] border-[#E2E8F0] hover:text-[#0B1426]"
                          }`}
                        >
                          {preset}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Accent Color Swatches + Picker */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#334155]">
                    Button &amp; Accent Color
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      "#1D4ED8",
                      "#7C3AED",
                      "#0EA5E9",
                      "#10B981",
                      "#EA580C",
                      "#0B1426",
                    ].map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setAccentColor(hex)}
                        aria-label={`Select accent color ${hex}`}
                        style={{ backgroundColor: hex }}
                        className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                          accentColor.toLowerCase() === hex.toLowerCase()
                            ? "border-[#0B1426] scale-110 ring-2 ring-[#CBD5E1]"
                            : "border-white shadow-xs hover:scale-105"
                        }`}
                      />
                    ))}
                    <label
                      title="Custom color"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F8FAFD] border border-[#E2E8F0] text-xs font-semibold text-[#334155] cursor-pointer hover:bg-white"
                    >
                      <input
                        type="color"
                        value={accentColor}
                        onChange={(e) => setAccentColor(e.target.value)}
                        className="w-4 h-4 rounded-full border-0 bg-transparent cursor-pointer"
                      />
                      <span>Custom</span>
                    </label>
                  </div>
                </div>

                {/* Card Backdrop Theme */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#334155]">
                    Card Backdrop
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {(
                      [
                        { id: "navy", label: "Navy" },
                        { id: "violet", label: "Violet" },
                        { id: "emerald", label: "Emerald" },
                        { id: "obsidian", label: "Obsidian" },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setCardTheme(t.id)}
                        className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          cardTheme === t.id
                            ? "bg-[#0B1426] text-white border-[#0B1426]"
                            : "bg-[#F8FAFD] text-[#475569] border-[#E2E8F0] hover:text-[#0B1426]"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Icon Upload + Badge Toggles */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-2">
                    <label className="px-3 py-1.5 rounded-full bg-[#EEF2FF] hover:bg-[#DBEAFE] text-[#1D4ED8] text-xs font-semibold cursor-pointer transition-colors">
                      <span>{iconUrl ? "Change Icon" : "Upload Icon"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          if (iconUrl) URL.revokeObjectURL(iconUrl);
                          setIconUrl(URL.createObjectURL(file));
                          setIconFile(file);
                        }}
                        className="hidden"
                      />
                    </label>
                    {iconUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          URL.revokeObjectURL(iconUrl);
                          setIconUrl(null);
                          setIconFile(null);
                        }}
                        className="px-2.5 py-1.5 rounded-full bg-[#F1F5F9] text-[#475569] text-xs font-semibold hover:text-[#0B1426] cursor-pointer"
                      >
                        Reset
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowPricingBadge((v) => !v)}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        showPricingBadge
                          ? "bg-[#0B1426] text-white border-[#0B1426]"
                          : "bg-white text-[#64748B] border-[#E2E8F0]"
                      }`}
                    >
                      Pricing
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCategoryBadge((v) => !v)}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        showCategoryBadge
                          ? "bg-[#0B1426] text-white border-[#0B1426]"
                          : "bg-white text-[#64748B] border-[#E2E8F0]"
                      }`}
                    >
                      Category
                    </button>
                  </div>
                </div>
              </div>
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
                    background: `linear-gradient(to right, #0B1426 0%, #13294B ${sliderPct}%, #E2E8F0 ${sliderPct}%, #E2E8F0 100%)`,
                  }}
                  className="w-full h-3 rounded-full appearance-none cursor-pointer accent-[#0B1426]"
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

      {/* Interactive App Preview Modal (shows actual Theatre video, Magazine card, & App Dossier) */}
      {previewModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Live App Preview"
          onClick={() => setPreviewModalOpen(false)}
          className="fixed inset-0 z-50 bg-[#0B1426]/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-[28px] bg-white border border-[#E2E8F0] p-5 sm:p-6 shadow-[0_24px_64px_-12px_rgba(11,20,38,0.45)] space-y-4 max-h-[92vh] overflow-y-auto"
          >
            {/* Modal Header + View Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                {iconUrl ? (
                  <img
                    src={iconUrl}
                    alt={productName || "AppFinder"}
                    className="w-10 h-10 rounded-xl object-cover border border-[#E2E8F0] shrink-0"
                  />
                ) : (
                  <div
                    style={{ backgroundColor: accentColor }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-sm shrink-0"
                  >
                    {(productName || "A").slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="text-base font-extrabold text-[#0B1426] truncate">
                    {productName || "AppFinder"} — Live Preview
                  </h3>
                  <div className="text-xs font-semibold text-[#64748B] truncate">
                    {developerName || "PLAZZA Developer"} · {category} · {pricing}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F1F5F9]">
                  {(
                    [
                      { id: "theatre", label: "Theatre Video" },
                      { id: "magazine", label: "Magazine" },
                      {
                        id: "details",
                        label: isWebsite ? "Website Details" : "App Details",
                      },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPreviewModalView(tab.id)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        previewModalView === tab.id
                          ? "bg-white text-[#0B1426] shadow-xs"
                          : "text-[#64748B] hover:text-[#0B1426]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewModalOpen(false)}
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] flex items-center justify-center text-[#475569] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 1. Theatre Video Feed Preview */}
            {previewModalView === "theatre" && (
              <div className="flex justify-center">
                <div className="relative w-full max-w-[340px] aspect-[9/16] rounded-[28px] overflow-hidden bg-[#090B14] text-white shadow-[0_20px_50px_-12px_rgba(11,20,38,0.5)] border border-[#1E293B]">
                  {/* Actual Uploaded Video / Image or Animated Stage */}
                  {videoUrl ? (
                    <video
                      src={videoUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      controls
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : bannerUrl ? (
                    <img
                      src={bannerUrl}
                      alt={productName || "AppFinder"}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
                      style={{
                        background: `radial-gradient(circle at 30% 25%, ${accentColor}88 0%, #090B14 68%)`,
                      }}
                    >
                      <div className="w-14 h-14 rounded-full bg-white/12 backdrop-blur-md border border-white/25 flex items-center justify-center mb-3">
                        <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                      </div>
                      <p className="text-xs font-semibold text-white/85">
                        {productName || "AppFinder"} Showcase
                      </p>
                      <p className="text-xs text-white/60 mt-1">
                        Upload a video or image to see your live media here
                      </p>
                    </div>
                  )}

                  {/* Subtle bottom scrim for readability */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
                  />

                  {/* Right-Side Theatre Action Rail */}
                  <div className="absolute right-3 bottom-24 z-20 flex flex-col items-center gap-3.5">
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-md border border-white/20 flex items-center justify-center">
                        <Heart className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-xs font-semibold text-white/90">128</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-md border border-white/20 flex items-center justify-center">
                        <MessageCircle className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-xs font-semibold text-white/90">14</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-md border border-white/20 flex items-center justify-center">
                      <Bookmark className="w-4 h-4 text-white" />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-md border border-white/20 flex items-center justify-center">
                      <Share2 className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  {/* Bottom-Left Theatre Overlay (matches VideoFeed.tsx) */}
                  <div className="absolute left-4 right-16 bottom-4 z-20 space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {monthlySpend > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-[#FBBC04] text-[#202124] text-xs font-bold uppercase tracking-wider">
                          Sponsored
                        </span>
                      )}
                      {showCategoryBadge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-black/60 border border-white/20 text-xs font-semibold text-white">
                          #{placement.worldRank || 1} {category}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/50 border border-white/15 text-[#FBBC04] text-xs font-semibold">
                        <Star className="w-3 h-3 fill-[#FBBC04]" />
                        5.00
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      {iconUrl ? (
                        <img
                          src={iconUrl}
                          alt={productName || "AppFinder"}
                          className="w-10 h-10 rounded-xl object-cover border border-white/25 shrink-0"
                        />
                      ) : (
                        <div
                          style={{ backgroundColor: accentColor }}
                          className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-xs border border-white/25 shrink-0"
                        >
                          {(productName || "AF").slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-white truncate">
                          {productName || "AppFinder"}
                        </div>
                        <div className="text-xs text-white/80 truncate">
                          {developerName || "PLAZZA Developer"} · {category}
                          {showPricingBadge ? ` · ${pricing}` : ""}
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-white/95 line-clamp-2 leading-snug">
                      {displayHook}
                    </p>

                    <div className="flex items-center gap-2 pt-0.5">
                      <span
                        style={{ backgroundColor: accentColor }}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-4 rounded-full text-white text-xs font-semibold shadow-lg"
                      >
                        <span>{ctaText || "Open App"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Magazine Card Preview */}
            {previewModalView === "magazine" && (
              <div className="rounded-2xl border border-[#E2E8F0] overflow-hidden bg-[#FAFBFD]">
                <div className="relative bg-[#0B1426] flex items-center justify-center overflow-hidden">
                  {savedMagazineDesign ? (
                    <div className="w-full">
                      <MagazineCanvasRenderer
                        design={savedMagazineDesign}
                        interactive
                      />
                    </div>
                  ) : bannerUrl ? (
                    <img
                      src={bannerUrl}
                      alt={productName || "AppFinder"}
                      className="w-full h-56 object-cover"
                    />
                  ) : videoUrl ? (
                    <video
                      src={videoUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      controls
                      className="w-full h-56 object-cover"
                    />
                  ) : (
                    <div
                      className="w-full h-56 flex flex-col items-center justify-center text-white p-6"
                      style={{
                        background: `linear-gradient(135deg, #0B1426 0%, ${accentColor} 100%)`,
                      }}
                    >
                      <BookOpen className="w-8 h-8 mb-2 opacity-90" />
                      <span className="text-xs font-semibold opacity-85">
                        PLAZZA Magazine Feature Cover
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-5 space-y-3 bg-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#1D4ED8] text-xs font-semibold">
                      {category} · {pricing}
                    </span>
                    <span className="text-xs font-semibold text-[#64748B]">
                      {displayUrl}
                    </span>
                  </div>
                  <h4 className="text-lg font-extrabold text-[#0B1426]">
                    {productName || "AppFinder"}
                  </h4>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {description || tagline || "Your full app description will appear here."}
                  </p>
                  <span
                    style={{ backgroundColor: accentColor }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-white text-xs font-semibold"
                  >
                    <span>{ctaText || "Open App"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            )}

            {/* 3. App Dossier / Details View */}
            {previewModalView === "details" && (
              <div className="space-y-4">
                <p className="text-sm text-[#334155] leading-relaxed">
                  {description || tagline || "Your full app description will appear here."}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                  {isWebsite ? (
                    <>
                      <div className="rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] p-2.5">
                        <div className="text-[#64748B]">Website</div>
                        <div className="font-bold text-[#0B1426] mt-0.5 truncate">
                          {displayUrl}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] p-2.5">
                        <div className="text-[#64748B]">Category</div>
                        <div className="font-bold text-[#0B1426] mt-0.5">
                          {category}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] p-2.5">
                        <div className="text-[#64748B]">Pricing</div>
                        <div className="font-bold text-[#0B1426] mt-0.5">
                          {pricing}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] p-2.5">
                        <div className="text-[#64748B]">Languages</div>
                        <div className="font-bold text-[#0B1426] mt-0.5 truncate">
                          {languages || "English"}
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] p-2.5">
                        <div className="text-[#64748B]">Version</div>
                        <div className="font-bold text-[#0B1426] mt-0.5">
                          {versionNumber || "1.0.0"}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] p-2.5">
                        <div className="text-[#64748B]">Size</div>
                        <div className="font-bold text-[#0B1426] mt-0.5">
                          {appSize || "45 MB"}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] p-2.5">
                        <div className="text-[#64748B]">Age Rating</div>
                        <div className="font-bold text-[#0B1426] mt-0.5">{ageRating}</div>
                      </div>
                      <div className="rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] p-2.5">
                        <div className="text-[#64748B]">Languages</div>
                        <div className="font-bold text-[#0B1426] mt-0.5 truncate">
                          {languages || "English"}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {features.trim() && (
                  <div className="flex flex-wrap gap-1.5">
                    {features
                      .split(",")
                      .map((f) => f.trim())
                      .filter(Boolean)
                      .map((feat) => (
                        <span
                          key={feat}
                          className="px-3 py-1 rounded-full bg-[#EEF2FF] text-[#1D4ED8] text-xs font-semibold"
                        >
                          {feat}
                        </span>
                      ))}
                  </div>
                )}

                {!isWebsite && releaseNotes.trim() && (
                  <div className="rounded-2xl bg-[#F8FAFD] border border-[#E2E8F0] p-3.5 space-y-1">
                    <div className="text-xs font-bold text-[#0B1426]">
                      Release Notes
                    </div>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      {releaseNotes}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E2E8F0]">
              {iosStoreUrl.trim() && (
                <a
                  href={iosStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: accentColor }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-white text-xs font-semibold hover:opacity-90"
                >
                  <span>iOS App Store</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {websiteUrl.trim() && (
                <a
                  href={websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B1426] text-white text-xs font-semibold hover:bg-[#13294B]"
                >
                  <span>Visit Website</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {supportUrl.trim() && (
                <a
                  href={supportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-full bg-[#F1F5F9] text-[#334155] text-xs font-semibold hover:bg-[#E2E8F0]"
                >
                  Support
                </a>
              )}
              {privacyUrl.trim() && (
                <a
                  href={privacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-full bg-[#F1F5F9] text-[#334155] text-xs font-semibold hover:bg-[#E2E8F0]"
                >
                  Privacy
                </a>
              )}
              <button
                type="button"
                onClick={() => setPreviewModalOpen(false)}
                className="ml-auto px-4 py-2 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0B1426] text-xs font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      <MagazineEditorModal
        isOpen={magEditorOpen}
        initialDesign={savedMagazineDesign}
        seedValues={{
          title: productName.trim() || undefined,
          subtitle: displayHook,
          category,
          productType: productKind ?? "app",
          websiteUrl: websiteUrl.trim() || iosStoreUrl.trim() || undefined,
          ctaText: ctaText.trim() || undefined,
          accentColor,
          imageUrl: bannerUrl,
        }}
        onClose={() => setMagEditorOpen(false)}
        onDone={(saved) => {
          setSavedMagazineDesign(saved);
          showToast("Magazine design saved — carry on to publish when ready");
        }}
      />

      <VideoAdEditorModal
        isOpen={videoEditorOpen}
        productName={productName}
        initialVideoUrl={videoUrl}
        initialVideoFileName={videoFileName}
        initialVideoFile={videoFile}
        initialHook={tagline}
        initialCtaText={ctaText}
        initialAccentColor={accentColor}
        initialCardTheme={cardTheme}
        onClose={() => setVideoEditorOpen(false)}
        onDone={(res) => {
          setVideoUrl(res.videoUrl);
          setVideoFileName(res.videoFileName);
          setVideoFile(res.videoFile);
          setTagline(res.hook);
          setCtaText(res.ctaText);
          setAccentColor(res.accentColor);
          setCardTheme(res.cardTheme);
          setVideoAdSaved(true);
          showToast("Video ad saved — carry on to publish when ready");
        }}
      />
    </div>
  );
}
