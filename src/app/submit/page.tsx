"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Video,
  BookOpen,
  Layers,
  Upload,
  Globe,
  Sparkles,
  CheckCircle2,
  Lock,
  Unlock,
  TrendingUp,
  Eye,
  MousePointerClick,
  Users,
  Rocket,
  Play,
  ArrowUpRight,
  Star,
  Calendar,
  ShieldCheck,
  X,
} from "lucide-react";
import { useAtlas } from "@/components/AtlasProvider";
import { CATEGORIES } from "@/lib/seed-data";
import { Category } from "@/lib/types";

type AdFormat = "video" | "magazine" | "combined";

interface SpendTier {
  id: string;
  minSpend: number;
  name: string;
  tagline: string;
  perks: string[];
}

const SPEND_TIERS: SpendTier[] = [
  {
    id: "basic",
    minSpend: 250,
    name: "Basic Listing",
    tagline: "Essential visibility across PLAZZA discovery feeds.",
    perks: ["Standard Theatre rotation", "Category directory card"],
  },
  {
    id: "boosted",
    minSpend: 1000,
    name: "Boosted Placement",
    tagline: "2.4x higher feed frequency and regional targeting.",
    perks: ["Priority feed rotation", "Audience category boost"],
  },
  {
    id: "featured",
    minSpend: 5000,
    name: "Featured Badge & Priority",
    tagline: "Official Featured badge with top-of-feed priority.",
    perks: ["Featured badge on all cards", "Top 3 feed slot priority"],
  },
  {
    id: "premium",
    minSpend: 10000,
    name: "Premium Homepage Exposure",
    tagline: "Homepage spotlight and PLAZZA Magazines feature spread.",
    perks: ["Homepage hero pin", "Full-bleed Magazine spread"],
  },
  {
    id: "elite",
    minSpend: 25000,
    name: "Elite Category Takeover",
    tagline: "Total category dominance across Theatre, Rankings & Magazines.",
    perks: ["100% category takeover", "Global launch blast & concierge"],
  },
];

const DURATIONS = [
  { months: 1, label: "1 Month", discount: 0 },
  { months: 3, label: "3 Months", discount: 0.1 },
  { months: 6, label: "6 Months", discount: 0.15 },
  { months: 12, label: "12 Months", discount: 0.2 },
];

function formatCompact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return String(n);
}

export default function CampaignCreatorPage() {
  const { showToast } = useAtlas();

  // Stage 1: Create Advertisement
  const [adFormat, setAdFormat] = useState<AdFormat>("combined");
  const [productName, setProductName] = useState("Nova Studio");
  const [websiteUrl, setWebsiteUrl] = useState("https://novastudio.ai");
  const [category, setCategory] = useState<Category>("AI");
  const [description, setDescription] = useState(
    "Design, prototype, and ship AI-native interfaces in seconds."
  );
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [mediaKind, setMediaKind] = useState<"video" | "image" | null>(null);
  const [mediaFileName, setMediaFileName] = useState<string | null>(null);
  const [previewTab, setPreviewTab] = useState<"theatre" | "magazine">("theatre");

  // Stage 2: Set Spend & Reach
  const [monthlySpend, setMonthlySpend] = useState<number>(5000);
  const [durationMonths, setDurationMonths] = useState<number>(3);

  // Stage 3: Launch State
  const [launchedId, setLaunchedId] = useState<string | null>(null);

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

  // Dynamic Tier & Reach Calculation
  const activeTier = useMemo(() => {
    let current = SPEND_TIERS[0];
    for (const tier of SPEND_TIERS) {
      if (monthlySpend >= tier.minSpend) current = tier;
    }
    return current;
  }, [monthlySpend]);

  const formatMultiplier =
    adFormat === "combined" ? 1.25 : adFormat === "video" ? 1.1 : 1.0;

  const estImpressions = Math.round(monthlySpend * 68 * formatMultiplier);
  const estClicks = Math.round(estImpressions * 0.042);
  const estReach = Math.round(estImpressions * 0.72);

  const selectedDuration =
    DURATIONS.find((d) => d.months === durationMonths) || DURATIONS[0];
  const discountedMonthly = Math.round(
    monthlySpend * (1 - selectedDuration.discount)
  );
  const totalCost = discountedMonthly * durationMonths;
  const sliderPct = ((monthlySpend - 250) / (25000 - 250)) * 100;

  const handleLaunch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName.trim() || !websiteUrl.trim()) {
      showToast("Please add your product name and website URL.");
      return;
    }
    const id = `CMP-${Math.floor(100000 + Math.random() * 900000)}`;
    setLaunchedId(id);
    showToast(`Campaign ${id} launched on PLAZZA!`);
  };

  if (launchedId) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#F4F8FF] via-[#F8FAFD] to-white text-[#0B1426] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-xl rounded-[32px] bg-white/90 backdrop-blur-xl border border-white p-8 sm:p-10 shadow-[0_24px_60px_-14px_rgba(10,102,255,0.18)] text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#E8F0FE] text-[#0A66FF] flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F4EA] text-[#137333] text-[11px] font-mono font-semibold uppercase tracking-wider">
              Live · {launchedId}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1426] mt-3">
              Campaign Launched
            </h1>
            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
              <strong>{productName}</strong> is now scheduled across{" "}
              <span className="font-semibold text-[#0B1426]">
                {adFormat === "combined"
                  ? "PLAZZA Theatre & Magazines"
                  : adFormat === "video"
                  ? "PLAZZA Theatre"
                  : "PLAZZA Magazines"}
              </span>{" "}
              under the <strong>{activeTier.name}</strong> tier.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-left rounded-2xl bg-[#F4F8FF] border border-[#DCE7FB] p-4">
            <div>
              <div className="text-[10px] font-mono uppercase text-[#64748B]">
                Monthly
              </div>
              <div className="text-base font-bold text-[#0B1426]">
                £{discountedMonthly.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase text-[#64748B]">
                Est. Reach
              </div>
              <div className="text-base font-bold text-[#0A66FF]">
                {formatCompact(estReach)}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase text-[#64748B]">
                Total ({durationMonths}mo)
              </div>
              <div className="text-base font-bold text-[#0B1426]">
                £{totalCost.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/theatre"
              className="flex-1 py-3 px-5 rounded-full bg-[#0A66FF] hover:bg-[#0952CC] text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_-6px_rgba(10,102,255,0.45)]"
            >
              <span>View Theatre</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => setLaunchedId(null)}
              className="py-3 px-5 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0B1426] font-semibold text-sm transition-colors"
            >
              Create Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F4F8FF] via-[#F7FAFF] to-[#FFFFFF] text-[#0B1426] pb-32">
      {/* Apple-Inspired Ice Blue & Deep Navy Header */}
      <header className="relative overflow-hidden border-b border-[#E2E8F0]/80 bg-white/80 backdrop-blur-md">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_15%_0%,rgba(10,102,255,0.09),transparent_60%),radial-gradient(ellipse_55%_55%_at_85%_0%,rgba(56,189,248,0.1),transparent_60%)]"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F0FE] border border-[#0A66FF]/20 text-[#0A66FF] text-[11px] font-mono uppercase tracking-[0.14em] font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>PLAZZA — Campaign Creator</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0B1426] leading-[1.08]">
                Advertise on PLAZZA
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#475569] max-w-xl leading-relaxed">
                Create your advertisement, dial in your monthly spend and reach,
                and launch across PLAZZA Theatre and Magazines in minutes.
              </p>
            </div>

            {/* 3-Stage Progress Pills */}
            <div className="flex items-center gap-2 text-xs font-semibold overflow-x-auto no-scrollbar pb-1">
              <a
                href="#stage-1"
                className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0B1426] text-white"
              >
                <span className="w-4 h-4 rounded-full bg-[#0A66FF] text-[10px] flex items-center justify-center">
                  1
                </span>
                <span>Create Ad</span>
              </a>
              <a
                href="#stage-2"
                className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#DCE7FB] text-[#0B1426] hover:border-[#0A66FF]/40 transition-colors"
              >
                <span className="w-4 h-4 rounded-full bg-[#E8F0FE] text-[#0A66FF] text-[10px] flex items-center justify-center">
                  2
                </span>
                <span>Spend &amp; Reach</span>
              </a>
              <a
                href="#stage-3"
                className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#DCE7FB] text-[#0B1426] hover:border-[#0A66FF]/40 transition-colors"
              >
                <span className="w-4 h-4 rounded-full bg-[#E8F0FE] text-[#0A66FF] text-[10px] flex items-center justify-center">
                  3
                </span>
                <span>Launch</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <form
        onSubmit={handleLaunch}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10"
      >
        {/* ============================================================
            STAGE 1: CREATE ADVERTISEMENT
           ============================================================ */}
        <section id="stage-1" className="scroll-mt-6 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#0B1426] text-white text-xs font-bold flex items-center justify-center">
              1
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0B1426]">
                Create Advertisement
              </h2>
              <p className="text-xs sm:text-sm text-[#475569]">
                Choose your placement format, upload media, and preview live.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 items-start">
            {/* Left: Form Glass Panel */}
            <div className="rounded-[28px] bg-white/90 backdrop-blur-md border border-white p-5 sm:p-7 shadow-[0_18px_48px_-14px_rgba(15,23,42,0.08)] space-y-6">
              {/* Format Selector */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] font-semibold mb-2.5">
                  Campaign Format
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
                        badge: "+25% Reach",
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
                        className={`relative text-left p-3.5 rounded-2xl border transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] ${
                          active
                            ? "bg-[#0B1426] text-white border-[#0B1426] shadow-[0_10px_24px_-8px_rgba(11,20,38,0.45)]"
                            : "bg-[#F8FAFD] text-[#0B1426] border-[#E2E8F0] hover:bg-white hover:border-[#0A66FF]/40"
                        }`}
                      >
                        {"badge" in opt && opt.badge && (
                          <span
                            className={`absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold ${
                              active
                                ? "bg-[#0A66FF] text-white"
                                : "bg-[#E8F0FE] text-[#0A66FF]"
                            }`}
                          >
                            {opt.badge}
                          </span>
                        )}
                        <Icon
                          className={`w-4 h-4 mb-2 ${
                            active ? "text-[#38BDF8]" : "text-[#0A66FF]"
                          }`}
                        />
                        <div className="text-xs sm:text-sm font-bold">
                          {opt.title}
                        </div>
                        <div
                          className={`text-[11px] mt-0.5 ${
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

              {/* Media Upload Dropzone */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] font-semibold">
                    Upload Video or Promotional Banner
                  </label>
                  {mediaFileName && (
                    <button
                      type="button"
                      onClick={clearMedia}
                      className="inline-flex items-center gap-1 text-[11px] text-[#0A66FF] font-semibold hover:underline"
                    >
                      <X className="w-3 h-3" />
                      Remove
                    </button>
                  )}
                </div>

                <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#CBD5E1] hover:border-[#0A66FF] bg-[#F8FAFD] hover:bg-[#F0F6FF] p-5 text-center cursor-pointer transition-colors">
                  <div className="w-10 h-10 rounded-full bg-[#E8F0FE] text-[#0A66FF] flex items-center justify-center">
                    <Upload className="w-4 h-4" />
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-[#0B1426]">
                    {mediaFileName
                      ? `Loaded: ${mediaFileName}`
                      : "Drop MP4 video or landscape banner image"}
                  </div>
                  <div className="text-[11px] text-[#64748B]">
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

              {/* Product Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] font-semibold mb-1.5">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="e.g. Nova Studio"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#0A66FF] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] font-semibold mb-1.5">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#0A66FF] focus:bg-white transition-colors"
                  >
                    {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] font-semibold mb-1.5">
                  Website URL *
                </label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="url"
                    required
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="https://yourproduct.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#0A66FF] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#475569] font-semibold mb-1.5">
                  Description / Hook
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe why users will love your product..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0B1426] focus:outline-none focus:border-[#0A66FF] focus:bg-white transition-colors resize-none"
                />
              </div>
            </div>

            {/* Right: Live Preview Panel */}
            <div className="rounded-[28px] bg-white/90 backdrop-blur-md border border-white p-5 sm:p-6 shadow-[0_18px_48px_-14px_rgba(15,23,42,0.08)] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#34A853] animate-pulse" />
                  <span className="text-xs font-mono uppercase tracking-wider font-semibold text-[#0B1426]">
                    Live Ad Preview
                  </span>
                </div>

                {adFormat === "combined" && (
                  <div className="inline-flex p-0.5 rounded-full bg-[#F1F5F9] border border-[#E2E8F0]">
                    <button
                      type="button"
                      onClick={() => setPreviewTab("theatre")}
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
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
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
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
                  {/* Media Layer */}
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
                      <div className="w-40 h-28 rounded-2xl bg-white/8 border border-white/15 backdrop-blur-sm flex flex-col items-center justify-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-[#0A66FF]/90 flex items-center justify-center">
                          <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                        </div>
                        <span className="text-[10px] font-mono text-sky-200">
                          THEATRE PREVIEW
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FBBC04] text-[#0B1426] text-[10px] font-bold uppercase tracking-wider">
                      Sponsored
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-black/50 border border-white/15 text-[10px] font-mono">
                      {category}
                    </span>
                  </div>

                  <div className="relative z-10 mt-auto pt-12 bg-gradient-to-t from-black/90 via-black/55 to-transparent -mx-4 -mb-4 p-4 space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#0A66FF] flex items-center justify-center font-serif font-bold text-white text-sm shrink-0">
                        {(productName || "A").slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold truncate">
                          {productName || "Your Product"}
                        </div>
                        <div className="text-[10px] text-sky-200 truncate">
                          {websiteUrl.replace(/^https?:\/\//, "")}
                        </div>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-200 line-clamp-2 leading-snug">
                      {description || "Your product tagline appears here."}
                    </p>
                    <div className="pt-1">
                      <span className="inline-flex w-full items-center justify-center gap-1.5 py-2 rounded-full bg-[#0A66FF] text-white text-[11px] font-semibold">
                        Visit Website <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                /* Magazine Preview Card */
                <div className="w-full rounded-[24px] overflow-hidden relative bg-gradient-to-br from-[#071124] via-[#0E2447] to-[#0A66FF] text-white p-5 shadow-xl space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] font-semibold">
                        Sponsored
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[10px]">
                        {category}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-sky-200">
                      +{activeTier.minSpend >= 5000 ? "24" : "14"}% Growth
                    </span>
                  </div>

                  {/* Landscape Banner Area */}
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
                        <div className="text-xs font-bold text-white/90">
                          {productName || "Your Product"} Workspace
                        </div>
                        <div className="text-[10px] text-sky-200 mt-1">
                          16:9 Magazine Showcase Banner
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-extrabold truncate">
                        {productName || "Your Product"}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-xs font-bold">
                        <Star className="w-3.5 h-3.5 fill-[#FACC15] text-[#FACC15]" />
                        4.9
                      </span>
                    </div>
                    <p className="text-xs text-slate-200 line-clamp-2">
                      {description || "Your product tagline appears here."}
                    </p>
                    <div className="pt-1 flex items-center gap-2">
                      <span className="px-4 py-1.5 rounded-full bg-white text-[#0B1426] text-[11px] font-bold">
                        Explore {productName || "Product"} ↗
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ============================================================
            STAGE 2: SET SPEND & REACH
           ============================================================ */}
        <section id="stage-2" className="scroll-mt-6 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#0B1426] text-white text-xs font-bold flex items-center justify-center">
              2
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0B1426]">
                Set Spend &amp; Reach
              </h2>
              <p className="text-xs sm:text-sm text-[#475569]">
                Drag the slider to unlock higher visibility tiers and scale your
                monthly reach.
              </p>
            </div>
          </div>

          <div className="rounded-[28px] bg-white/90 backdrop-blur-md border border-white p-5 sm:p-8 shadow-[0_18px_48px_-14px_rgba(15,23,42,0.08)] space-y-7">
            {/* Top Budget Display + Dynamic Reach Telemetry */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-6 items-center">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#64748B]">
                  Monthly Advertising Budget
                </div>
                <div className="flex items-baseline gap-2.5 mt-1">
                  <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B1426]">
                    £{monthlySpend.toLocaleString()}
                  </span>
                  <span className="text-sm font-medium text-[#64748B]">
                    / month
                  </span>
                </div>
                <div className="mt-2.5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8F0FE] text-[#0A66FF] text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Unlocked: {activeTier.name}</span>
                </div>
              </div>

              {/* 3 Live Telemetry Cards */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
                <div className="rounded-2xl bg-[#F4F8FF] border border-[#DCE7FB] p-3.5 sm:p-4">
                  <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-mono uppercase text-[#475569]">
                    <Eye className="w-3.5 h-3.5 text-[#0A66FF]" />
                    <span>Impressions</span>
                  </div>
                  <div className="text-lg sm:text-2xl font-extrabold text-[#0B1426] mt-1">
                    {formatCompact(estImpressions)}
                  </div>
                  <div className="text-[10px] text-[#64748B]">per month</div>
                </div>

                <div className="rounded-2xl bg-[#F4F8FF] border border-[#DCE7FB] p-3.5 sm:p-4">
                  <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-mono uppercase text-[#475569]">
                    <MousePointerClick className="w-3.5 h-3.5 text-[#0A66FF]" />
                    <span>Est. Clicks</span>
                  </div>
                  <div className="text-lg sm:text-2xl font-extrabold text-[#0B1426] mt-1">
                    {formatCompact(estClicks)}
                  </div>
                  <div className="text-[10px] text-[#64748B]">~4.2% CTR</div>
                </div>

                <div className="rounded-2xl bg-[#0B1426] text-white p-3.5 sm:p-4 shadow-md">
                  <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-mono uppercase text-sky-200">
                    <Users className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Est. Reach</span>
                  </div>
                  <div className="text-lg sm:text-2xl font-extrabold text-white mt-1">
                    {formatCompact(estReach)}
                  </div>
                  <div className="text-[10px] text-slate-300">unique users</div>
                </div>
              </div>
            </div>

            {/* Large Interactive Slider */}
            <div className="space-y-3">
              <div className="relative py-2">
                <input
                  type="range"
                  min={250}
                  max={25000}
                  step={250}
                  value={monthlySpend}
                  onChange={(e) => setMonthlySpend(Number(e.target.value))}
                  aria-label="Monthly spending slider"
                  style={{
                    background: `linear-gradient(to right, #0A66FF 0%, #0A66FF ${sliderPct}%, #E2E8F0 ${sliderPct}%, #E2E8F0 100%)`,
                  }}
                  className="w-full h-3 rounded-full appearance-none cursor-pointer accent-[#0A66FF]"
                />
              </div>

              {/* Quick-Select Tier Jump Buttons */}
              <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar pb-1">
                {SPEND_TIERS.map((tier) => {
                  const unlocked = monthlySpend >= tier.minSpend;
                  const isCurrent = activeTier.id === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setMonthlySpend(tier.minSpend)}
                      className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-mono font-semibold border transition-colors ${
                        isCurrent
                          ? "bg-[#0A66FF] text-white border-[#0A66FF] shadow-sm"
                          : unlocked
                          ? "bg-[#E8F0FE] text-[#0A66FF] border-[#0A66FF]/25"
                          : "bg-[#F8FAFD] text-[#64748B] border-[#E2E8F0] hover:text-[#0B1426]"
                      }`}
                    >
                      £{tier.minSpend.toLocaleString()}/mo
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Progressive Unlockable Tier Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {SPEND_TIERS.map((tier) => {
                const unlocked = monthlySpend >= tier.minSpend;
                const isCurrent = activeTier.id === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setMonthlySpend(tier.minSpend)}
                    className={`text-left rounded-2xl p-4 border transition-[transform,background-color,border-color,opacity] duration-200 will-change-transform ${
                      isCurrent
                        ? "bg-gradient-to-br from-[#0B1426] to-[#13294B] text-white border-[#0A66FF] shadow-[0_14px_32px_-10px_rgba(10,102,255,0.4)] -translate-y-0.5"
                        : unlocked
                        ? "bg-[#F4F8FF] text-[#0B1426] border-[#0A66FF]/35"
                        : "bg-[#F8FAFD] text-[#64748B] border-[#E2E8F0] opacity-75 hover:opacity-100"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`text-[11px] font-mono font-bold ${
                          isCurrent
                            ? "text-[#38BDF8]"
                            : unlocked
                            ? "text-[#0A66FF]"
                            : "text-[#64748B]"
                        }`}
                      >
                        £{tier.minSpend.toLocaleString()}/mo
                      </span>
                      {unlocked ? (
                        <Unlock
                          className={`w-3.5 h-3.5 ${
                            isCurrent ? "text-[#4ADE80]" : "text-[#0A66FF]"
                          }`}
                        />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-[#94A3B8]" />
                      )}
                    </div>

                    <div className="text-sm font-bold leading-snug">
                      {tier.name}
                    </div>
                    <p
                      className={`text-[11px] mt-1 leading-snug ${
                        isCurrent ? "text-slate-300" : "text-[#64748B]"
                      }`}
                    >
                      {tier.tagline}
                    </p>

                    <ul className="mt-3 space-y-1">
                      {tier.perks.map((perk) => (
                        <li
                          key={perk}
                          className={`flex items-center gap-1.5 text-[10px] ${
                            isCurrent ? "text-slate-200" : "text-[#475569]"
                          }`}
                        >
                          <CheckCircle2
                            className={`w-3 h-3 shrink-0 ${
                              isCurrent
                                ? "text-[#4ADE80]"
                                : unlocked
                                ? "text-[#0A66FF]"
                                : "text-[#CBD5E1]"
                            }`}
                          />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </button>
                );
              })}
            </div>

            {/* Campaign Duration Selector */}
            <div className="pt-2 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0B1426]">
                <Calendar className="w-4 h-4 text-[#0A66FF]" />
                <span>Campaign Duration</span>
              </div>

              <div className="grid grid-cols-2 sm:flex items-center gap-2">
                {DURATIONS.map((dur) => {
                  const active = durationMonths === dur.months;
                  return (
                    <button
                      key={dur.months}
                      type="button"
                      onClick={() => setDurationMonths(dur.months)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                        active
                          ? "bg-[#0B1426] text-white border-[#0B1426]"
                          : "bg-white text-[#475569] border-[#E2E8F0] hover:border-[#0A66FF]/40"
                      }`}
                    >
                      {dur.label}
                      {dur.discount > 0 && (
                        <span
                          className={`ml-1.5 text-[10px] font-mono ${
                            active ? "text-[#4ADE80]" : "text-[#16A34A]"
                          }`}
                        >
                          -{dur.discount * 100}%
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            STAGE 3: LAUNCH CAMPAIGN
           ============================================================ */}
        <section id="stage-3" className="scroll-mt-6 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-[#0B1426] text-white text-xs font-bold flex items-center justify-center">
              3
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0B1426]">
                Launch Campaign
              </h2>
              <p className="text-xs sm:text-sm text-[#475569]">
                Review your complete campaign summary and go live on PLAZZA.
              </p>
            </div>
          </div>

          <div className="rounded-[28px] bg-gradient-to-br from-[#0B1426] via-[#0F213E] to-[#132E57] text-white p-6 sm:p-8 shadow-[0_24px_60px_-14px_rgba(11,20,38,0.45)]">
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 items-center">
              {/* Summary Grid */}
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#0A66FF] flex items-center justify-center font-serif font-bold text-lg shadow-lg shrink-0">
                    {(productName || "A").slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono uppercase tracking-wider text-sky-300">
                      {adFormat === "combined"
                        ? "Combined Theatre + Magazine Campaign"
                        : adFormat === "video"
                        ? "Theatre Video Campaign"
                        : "Magazine Feature Campaign"}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold truncate">
                      {productName || "Your Product"} ·{" "}
                      <span className="text-sky-200 font-semibold text-base">
                        {category}
                      </span>
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 pt-2">
                  <div className="rounded-2xl bg-white/8 border border-white/12 p-3.5">
                    <div className="text-[10px] font-mono uppercase text-slate-300">
                      Monthly Spend
                    </div>
                    <div className="text-lg font-bold mt-0.5">
                      £{discountedMonthly.toLocaleString()}
                      <span className="text-xs font-normal text-slate-300">
                        /mo
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/8 border border-white/12 p-3.5">
                    <div className="text-[10px] font-mono uppercase text-slate-300">
                      Duration
                    </div>
                    <div className="text-lg font-bold mt-0.5">
                      {selectedDuration.label}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/8 border border-white/12 p-3.5">
                    <div className="text-[10px] font-mono uppercase text-slate-300">
                      Selected Tier
                    </div>
                    <div className="text-sm font-bold text-[#38BDF8] mt-1 truncate">
                      {activeTier.name}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/8 border border-white/12 p-3.5">
                    <div className="text-[10px] font-mono uppercase text-slate-300">
                      Estimated Reach
                    </div>
                    <div className="text-lg font-bold text-[#4ADE80] mt-0.5">
                      {formatCompact(estReach)} / mo
                    </div>
                  </div>

                  <div className="col-span-2 rounded-2xl bg-white/10 border border-white/20 p-3.5 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-mono uppercase text-sky-200">
                        Total Campaign Cost
                      </div>
                      <div className="text-2xl font-extrabold mt-0.5">
                        £{totalCost.toLocaleString()}
                      </div>
                    </div>
                    <TrendingUp className="w-6 h-6 text-[#4ADE80]" />
                  </div>
                </div>
              </div>

              {/* Prominent Launch Button Panel */}
              <div className="rounded-3xl bg-white/8 border border-white/15 p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs text-sky-200">
                  <ShieldCheck className="w-4 h-4 text-[#4ADE80] shrink-0" />
                  <span>
                    Transparent billing. Pause or adjust spend at any time.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-full bg-[#0A66FF] hover:bg-[#1A75FF] active:scale-[0.98] text-white font-bold text-base shadow-[0_14px_34px_-6px_rgba(10,102,255,0.65)] transition-[transform,background-color] duration-150 inline-flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <Rocket className="w-5 h-5" />
                  <span>Launch Campaign</span>
                </button>

                <div className="text-[11px] text-center text-slate-300">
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
