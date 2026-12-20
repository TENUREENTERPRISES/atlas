"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Upload,
  LayoutGrid,
  Smartphone,
  Monitor,
  Star,
  TrendingUp,
  Sparkles,
  Eye,
  Download,
  Users,
  ArrowUpRight,
  Play,
  MousePointerClick,
  Bookmark,
  Globe,
  Zap,
  Award,
  FileText,
  CheckSquare,
  FolderKanban,
  Database,
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import {
  MAGAZINE_SPREADS,
  MagazineFilter,
  MagazineSpread,
} from "@/lib/magazines-data";
import { useAtlas } from "@/components/AtlasProvider";
import { MagazineDesign, Product } from "@/lib/types";
import {
  MagazineCanvasRenderer,
  MagazineEditorModal,
} from "@/components/MagazineEditorModal";

type DisplaySpread = MagazineSpread & {
  iconUrl?: string;
  imageUrl?: string;
  hasVideo?: boolean;
};

const FILTERS: {
  id: MagazineFilter;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "All", icon: LayoutGrid },
  { id: "Apps", icon: Smartphone },
  { id: "Websites", icon: Monitor },
  { id: "Featured", icon: Star },
  { id: "Trending", icon: TrendingUp },
  { id: "New", icon: Sparkles },
  { id: "Most Viewed", icon: Eye },
];

const SPREAD_THEMES = [
  {
    themeGradient: "from-[#0B1220] via-[#13294B] to-[#1D4ED8]",
    haloColor: "rgba(56, 189, 248, 0.35)",
    mockupBg: "from-[#0B1426] via-[#112240] to-[#1E3A8A]",
    sparkColor: "#38BDF8",
  },
  {
    themeGradient: "from-[#140A2B] via-[#2E1065] to-[#6D28D9]",
    haloColor: "rgba(167, 139, 250, 0.35)",
    mockupBg: "from-[#190B33] via-[#2E1065] to-[#4C1D95]",
    sparkColor: "#A78BFA",
  },
  {
    themeGradient: "from-[#041F1A] via-[#064E3B] to-[#059669]",
    haloColor: "rgba(52, 211, 153, 0.32)",
    mockupBg: "from-[#032118] via-[#064E3B] to-[#047857]",
    sparkColor: "#34D399",
  },
];

function productToMagazineSpread(p: Product, idx: number): DisplaySpread {
  const theme = SPREAD_THEMES[idx % SPREAD_THEMES.length];
  const featList =
    p.features && p.features.length > 0
      ? p.features.slice(0, 5)
      : [p.category, p.pricing || "Free", p.type === "app" ? "Mobile & Web" : "Web App"];
  const views = p.viewsCount || 1200;
  const likes = p.likesCount || 48;
  const saves = p.savesCount || 24;

  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    tagline: p.tagline || `Discover ${p.name} on PLAZZA.`,
    description: p.description || p.tagline || `Featured ${p.category} showcase on PLAZZA.`,
    type: p.type,
    category: p.category,
    badgeLabel: p.isSponsored ? "Sponsored" : "New",
    isEditorsChoice: p.isSponsored,
    isTrending: p.growthRate >= 50,
    isNew: true,
    rating: p.ratingAvg || 5.0,
    reviewsLabel: `${p.reviewCount || 1} review${(p.reviewCount || 1) === 1 ? "" : "s"}`,
    downloadsLabel: views >= 1000 ? `${(views / 1000).toFixed(1)}K` : `${views}`,
    audienceTitle: p.developerName || "PLAZZA Builder",
    audienceSub: p.pricing || "Free",
    features: featList,
    themeGradient: theme.themeGradient,
    haloColor: theme.haloColor,
    mockupBg: theme.mockupBg,
    mockupSidebar: ["Overview", "Features", "Live Demo", "Reviews"],
    mockupTitle: p.name,
    mockupCards: featList.slice(0, 4).map((label, cIdx) => ({
      label,
      color:
        cIdx % 4 === 0
          ? "bg-blue-500/30 text-blue-100 border border-blue-400/30"
          : cIdx % 4 === 1
          ? "bg-violet-500/30 text-violet-100 border border-violet-400/30"
          : cIdx % 4 === 2
          ? "bg-emerald-500/30 text-emerald-100 border border-emerald-400/30"
          : "bg-sky-500/30 text-sky-100 border border-sky-400/30",
    })),
    mockupRecent: [
      { title: `${p.category} Showcase`, time: "Live", dot: "bg-emerald-400" },
      { title: p.tagline.slice(0, 28) || "Featured Release", time: "New", dot: "bg-sky-400" },
    ],
    phoneTagline: p.category + "\n" + (p.pricing || "Featured"),
    growthPct: p.growthRate || 100,
    sparkColor: theme.sparkColor,
    viewsCount: views,
    viewsLabel: `${views.toLocaleString()} views`,
    clicksLabel: `${likes.toLocaleString()} clicks`,
    savesLabel: `${saves.toLocaleString()} saves`,
    iconUrl: p.iconUrl,
    imageUrl: p.imageUrl,
    hasVideo: p.adFormat === "combined",
  };
}

function SpreadLogo({ spread }: { spread: DisplaySpread }) {
  if (spread.iconUrl) {
    return (
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-white/20 shadow-xl overflow-hidden shrink-0">
        <img
          src={spread.iconUrl}
          alt={spread.name}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }
  if (spread.id === "notion") {
    return (
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-white/20 shadow-xl flex items-center justify-center shrink-0">
        <span className="font-serif font-black text-4xl sm:text-5xl text-[#0F172A] leading-none">
          N
        </span>
      </div>
    );
  }
  if (spread.id === "canva") {
    return (
      <div className="shrink-0">
        <span className="font-serif italic font-bold text-4xl sm:text-5xl text-white tracking-tight drop-shadow">
          Canva
        </span>
      </div>
    );
  }
  if (spread.id === "chatgpt") {
    return (
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white shadow-xl flex items-center justify-center shrink-0">
        <svg
          viewBox="0 0 24 24"
          className="w-10 h-10 sm:w-12 sm:h-12 text-[#0F172A]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M12 3.2c2.1 0 3.9 1.3 4.6 3.1a4.8 4.8 0 0 1 3.7 4.7c0 1.4-.6 2.7-1.6 3.6a4.8 4.8 0 0 1-2.1 6.1 4.8 4.8 0 0 1-5.8-.7 4.8 4.8 0 0 1-6-1.9 4.8 4.8 0 0 1 1-5.9A4.8 4.8 0 0 1 7.4 6.3 4.8 4.8 0 0 1 12 3.2Z" />
          <path
            d="M9.5 8.5 14.5 11.4v5.7M14.5 8.5 9.5 11.4v5.7M7 12.8l5-2.9 5 2.9"
            strokeWidth="1.35"
          />
        </svg>
      </div>
    );
  }
  if (spread.id === "figma") {
    return (
      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/15 border border-white/25 shadow-xl flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-10 h-10">
          <circle cx="14.5" cy="12" r="2.6" fill="#1ABCFE" />
          <path d="M9.5 4.2h2.6v5.2H9.5a2.6 2.6 0 1 1 0-5.2Z" fill="#F24E1E" />
          <path
            d="M12.1 4.2h2.6a2.6 2.6 0 1 1 0 5.2h-2.6V4.2Z"
            fill="#FF7262"
          />
          <path d="M9.5 9.4h2.6v5.2H9.5a2.6 2.6 0 1 1 0-5.2Z" fill="#A259FF" />
          <path
            d="M9.5 14.6h2.6v2.6a2.6 2.6 0 1 1-2.6-2.6Z"
            fill="#0ACF83"
          />
        </svg>
      </div>
    );
  }
  return (
    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border border-white/20 shadow-xl flex items-center justify-center shrink-0">
      <span className="font-serif font-black text-3xl sm:text-4xl text-[#0F172A] leading-none">
        {spread.name.slice(0, 1).toUpperCase()}
      </span>
    </div>
  );
}

function FeatureIcon({ idx }: { idx: number }) {
  const icons = [FileText, CheckSquare, FolderKanban, Users, Database];
  const Icon = icons[idx % icons.length];
  return <Icon className="w-3.5 h-3.5 text-white/80" />;
}

export default function MagazinesPage() {
  const { products, magazineDesigns, currentUser, deleteMagazineDesign } = useAtlas();
  const [activeFilter, setActiveFilter] = useState<MagazineFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingDesign, setEditingDesign] = useState<MagazineDesign | null>(null);
  const [focusedDesign, setFocusedDesign] = useState<MagazineDesign | null>(null);
  const [focusedSpread, setFocusedSpread] = useState<DisplaySpread | null>(null);

  const savedDrafts = useMemo(
    () => magazineDesigns.filter((d) => d.status === "draft"),
    [magazineDesigns]
  );

  const publishedDesigns = useMemo(() => {
    let list = magazineDesigns.filter((d) => d.status === "published");
    if (activeFilter === "Apps") {
      list = list.filter((d) => d.productType === "app");
    } else if (activeFilter === "Websites") {
      list = list.filter((d) => d.productType === "website");
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.subtitle.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q)
      );
    }
    return list;
  }, [magazineDesigns, activeFilter, searchQuery]);

  const allSpreads = useMemo<DisplaySpread[]>(() => {
    const staticSlugs = new Set(MAGAZINE_SPREADS.map((s) => s.slug));
    const publishedTitles = new Set(
      publishedDesigns.map((d) => d.title.trim().toLowerCase())
    );
    const seenSlugs = new Set<string>();
    const customMagazineProducts = products.filter((p) => {
      if (
        p.status !== "approved" ||
        staticSlugs.has(p.slug) ||
        seenSlugs.has(p.slug) ||
        publishedTitles.has(p.name.trim().toLowerCase()) ||
        (p.adFormat !== "magazine" && p.adFormat !== "combined")
      ) {
        return false;
      }
      seenSlugs.add(p.slug);
      return true;
    });
    const dynamicSpreads = customMagazineProducts.map((p, idx) =>
      productToMagazineSpread(p, idx)
    );
    return [...dynamicSpreads, ...MAGAZINE_SPREADS];
  }, [products, publishedDesigns]);

  const filteredSpreads = useMemo(() => {
    let list = [...allSpreads];

    if (activeFilter === "Apps") {
      list = list.filter((s) => s.type === "app");
    } else if (activeFilter === "Websites") {
      list = list.filter((s) => s.type === "website");
    } else if (activeFilter === "Featured") {
      list = list.filter((s) => s.badgeLabel === "Featured" || s.isEditorsChoice);
    } else if (activeFilter === "Trending") {
      list = list.filter((s) => s.isTrending);
    } else if (activeFilter === "New") {
      list = list.filter((s) => s.isNew || s.badgeLabel === "New");
    } else if (activeFilter === "Most Viewed") {
      list.sort((a, b) => b.viewsCount - a.viewsCount);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          s.tagline.toLowerCase().includes(q)
      );
    }

    return list;
  }, [allSpreads, activeFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#0F172A] pb-28">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-12 pt-6">
        {/* Search Bar */}
        <div className="mb-4 max-w-md">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search apps, websites and more..."
              className="w-full pl-9 pr-4 py-2.5 rounded-full bg-white/95 border border-white text-xs text-[#0F172A] placeholder:text-[#64748B] shadow-[0_4px_16px_-4px_rgba(15,23,42,0.06)] focus:outline-none focus:bg-white"
            />
          </div>
        </div>

        {/* Sub-Header: Title + Divider + Subtitle + Create Magazine CTA */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
          <div>
            <div className="text-xs font-bold tracking-[0.14em] uppercase text-[#1D4ED8] mb-0.5">
              PLAZZA MAGAZINES
            </div>
            <div className="flex flex-wrap items-center gap-3 sm:gap-5">
              <h1 className="text-3xl sm:text-[40px] font-extrabold tracking-tight text-[#0F172A] leading-none">
                Magazines
              </h1>
              <div className="hidden sm:block h-8 w-px bg-[#CBD5E1]" />
              <p className="text-xs sm:text-[13px] text-[#475569] leading-snug max-w-sm">
                Showcase your app or website with a custom magazine. Designed by
                builders, for a global audience.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => {
                setEditingDesign(null);
                setEditorOpen(true);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs sm:text-sm font-semibold shadow-[0_10px_26px_-6px_rgba(29,78,216,0.5)] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create Magazine</span>
            </button>

            <Link
              href="/submit"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-[#F8FAFF] border border-[#E2E8F0] text-[#0F172A] text-xs sm:text-sm font-semibold shadow-xs transition-colors"
            >
              <Upload className="w-4 h-4 text-[#1D4ED8]" />
              <span>Promote on PLAZZA</span>
            </Link>
          </div>
        </div>

        {/* Saved Drafts Bar */}
        {savedDrafts.length > 0 && (
          <div className="mt-4 rounded-2xl bg-white border border-[#E2E8F0] p-3.5 shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold text-[#0F172A]">
                Saved Magazine Drafts ({savedDrafts.length})
              </span>
              <span className="text-xs text-[#64748B]">
                Click a draft to continue editing
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {savedDrafts.map((draft) => (
                <div
                  key={draft.id}
                  className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setEditingDesign(draft);
                      setEditorOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 hover:text-[#1D4ED8] cursor-pointer"
                  >
                    <Pencil className="w-3 h-3 text-[#1D4ED8]" />
                    <span>{draft.title}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteMagazineDesign(draft.id)}
                    aria-label={`Delete ${draft.title}`}
                    className="p-1 rounded-full hover:bg-[#FCE8E6] text-[#64748B] hover:text-[#C5221F] cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Filter Pills Row */}
        <div
          data-no-page-swipe="true"
          className="mt-5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          {FILTERS.map((f) => {
            const Icon = f.icon;
            const active = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#1D4ED8] text-white shadow-[0_6px_16px_-4px_rgba(29,78,216,0.45)]"
                    : "bg-white/90 border border-white text-[#334155] hover:bg-white shadow-xs"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{f.id}</span>
              </button>
            );
          })}
        </div>

        {/* Stacked Full-Width Magazine Spreads */}
        <div className="mt-5 -mx-1 sm:mx-0 space-y-6">
          {/* Published Custom Canvas Magazines — Full-Width Customizable Spread */}
          {publishedDesigns.map((design) => (
            <section
              key={design.id}
              onClick={() => {
                if (typeof window !== "undefined" && window.innerWidth < 768) {
                  setFocusedDesign(design);
                }
              }}
              className="relative group overflow-hidden rounded-[26px] sm:rounded-[28px] shadow-[0_24px_60px_-16px_rgba(15,23,42,0.45)] cursor-pointer md:cursor-default active:scale-[0.99] md:active:scale-100 transition-transform"
            >
              <div className="scale-[1.03] sm:scale-100 origin-center">
                <MagazineCanvasRenderer design={design} interactive />
              </div>

              {(!design.userId || design.userId === currentUser?.id) && (
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 flex items-center gap-2 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingDesign(design);
                      setEditorOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/65 hover:bg-black/85 backdrop-blur-md border border-white/20 text-white text-xs font-semibold shadow-lg transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit Magazine</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteMagazineDesign(design.id);
                    }}
                    aria-label="Delete magazine"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/65 hover:bg-rose-600/90 backdrop-blur-md border border-white/20 text-white shadow-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
              <span className="md:hidden pointer-events-none absolute bottom-2.5 right-3 z-20 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10px] font-semibold text-white/95">
                Tap to read
              </span>
            </section>
          ))}

          {filteredSpreads.length === 0 && publishedDesigns.length === 0 ? (
            <div className="p-12 rounded-[28px] bg-white border border-white text-center text-sm text-[#64748B] shadow-sm">
              No magazine showcases match your current filter.
            </div>
          ) : (
            filteredSpreads.map((spread) => (
              <section
                key={spread.id}
                onClick={() => {
                  if (typeof window !== "undefined" && window.innerWidth < 768) {
                    setFocusedSpread(spread);
                  }
                }}
                className={`relative overflow-hidden rounded-[26px] sm:rounded-[28px] bg-gradient-to-br ${spread.themeGradient} text-white p-5 sm:p-6 lg:p-8 min-h-[290px] sm:min-h-0 shadow-[0_24px_60px_-16px_rgba(15,23,42,0.45)] cursor-pointer md:cursor-default active:scale-[0.99] md:active:scale-100 transition-transform`}
              >
                <span className="md:hidden pointer-events-none absolute top-4 right-4 z-20 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[10px] font-semibold text-white/95">
                  Tap to read
                </span>
                {/* Luminous Planetary Halo Behind Center Mockup */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/4 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-3xl opacity-75"
                  style={{
                    background: `radial-gradient(circle, ${spread.haloColor} 0%, transparent 68%)`,
                  }}
                />
                {/* Subtle Dark Planetary Ground Horizon */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 to-transparent"
                />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.05fr_1.15fr_0.55fr] gap-3.5 sm:gap-5 lg:gap-7 items-center">
                  {/* LEFT COLUMN: Identity, Metrics, Features & CTAs */}
                  <div className="space-y-2.5 sm:space-y-4 lg:space-y-5">
                    {/* Badges */}
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 border border-white/15 text-xs font-semibold text-white">
                        {spread.badgeLabel === "Sponsored" ? (
                          <Zap className="w-3 h-3 text-amber-300 fill-amber-300" />
                        ) : (
                          <Star className="w-3 h-3 text-white fill-white" />
                        )}
                        <span>{spread.badgeLabel}</span>
                      </span>
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-white/90">
                        {spread.category}
                      </span>
                    </div>

                    {/* App Logo + Big Title + Tagline */}
                    <div className="flex items-center gap-4">
                      {spread.id !== "canva" && <SpreadLogo spread={spread} />}
                      <div className="min-w-0">
                        {spread.id === "canva" ? (
                          <div className="flex items-center gap-4 flex-wrap">
                            <SpreadLogo spread={spread} />
                            <p className="text-xs sm:text-sm text-white/90 max-w-xs leading-snug">
                              {spread.tagline}
                            </p>
                          </div>
                        ) : (
                          <>
                            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-none">
                              {spread.name}
                            </h2>
                            <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-white/85 leading-snug max-w-sm line-clamp-2 sm:line-clamp-none">
                              {spread.tagline}
                            </p>
                          </>
                        )}
                      </div>
                    </div>

                    {/* 3-Metric Telemetry Strip */}
                    <div className="grid grid-cols-3 gap-3 pt-1">
                      <div className="flex items-center gap-2">
                        <Star className="w-5 h-5 fill-[#FACC15] text-[#FACC15] shrink-0" />
                        <div>
                          <div className="text-sm sm:text-base font-bold leading-none">
                            {spread.rating.toFixed(1)}
                          </div>
                          <div className="text-xs text-white/70 mt-0.5 truncate">
                            ({spread.reviewsLabel})
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Download className="w-5 h-5 text-white/85 shrink-0" />
                        <div>
                          <div className="text-sm sm:text-base font-bold leading-none">
                            {spread.downloadsLabel}
                          </div>
                          <div className="text-xs text-white/70 mt-0.5">
                            Downloads
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-white/85 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm sm:text-base font-bold leading-none truncate">
                            {spread.audienceTitle}
                          </div>
                          <div className="text-xs text-white/70 mt-0.5 truncate">
                            {spread.audienceSub}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Feature Chips */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {spread.features.map((feat, idx) => (
                        <span
                          key={feat}
                          className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/10 border border-white/15 text-xs sm:text-xs font-semibold text-white/95 ${
                            idx >= 3 ? "hidden sm:inline-flex" : ""
                          }`}
                        >
                          <FeatureIcon idx={idx} />
                          <span>{feat}</span>
                        </span>
                      ))}
                    </div>

                    {/* Editorial Paragraph */}
                    <p className="hidden sm:block text-xs text-white/75 leading-relaxed max-w-md">
                      {spread.description}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-0.5 sm:pt-1">
                      <Link
                        href={`/product/${spread.slug}`}
                        className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white hover:bg-white/90 text-[#0F172A] text-xs sm:text-sm font-bold shadow-lg transition-colors"
                      >
                        <span>Explore {spread.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </Link>
                      <Link
                        href="/theatre"
                        className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-semibold transition-colors"
                      >
                        <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-white" />
                        <span>Watch Demo</span>
                      </Link>
                      {currentUser && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingDesign({
                              id:
                                typeof crypto !== "undefined" &&
                                typeof crypto.randomUUID === "function"
                                  ? crypto.randomUUID()
                                  : `mag-${Date.now()}`,
                              authorName:
                                currentUser.displayName || "PLAZZA Builder",
                              title: spread.name,
                              subtitle: spread.tagline,
                              category: spread.category,
                              productType: spread.type,
                              websiteUrl: `/product/${spread.slug}`,
                              background: {
                                type: "gradient",
                                value:
                                  "linear-gradient(135deg, #0B1220 0%, #13294B 52%, #1D4ED8 100%)",
                              },
                              elements: [
                                {
                                  id: "el-title",
                                  kind: "text",
                                  text: spread.name,
                                  x: 48,
                                  y: 36,
                                  width: 460,
                                  height: 52,
                                  rotation: 0,
                                  zIndex: 2,
                                  fontSize: 38,
                                  fontWeight: "extrabold",
                                  color: "#FFFFFF",
                                  align: "left",
                                },
                                {
                                  id: "el-sub",
                                  kind: "text",
                                  text: spread.tagline,
                                  x: 48,
                                  y: 98,
                                  width: 440,
                                  height: 56,
                                  rotation: 0,
                                  zIndex: 3,
                                  fontSize: 15,
                                  fontWeight: "semibold",
                                  color: "#CBD5E1",
                                  align: "left",
                                },
                                {
                                  id: "el-cta",
                                  kind: "button",
                                  text: `Explore ${spread.name}`,
                                  href: `/product/${spread.slug}`,
                                  x: 48,
                                  y: 170,
                                  width: 200,
                                  height: 40,
                                  rotation: 0,
                                  zIndex: 4,
                                  bgColor: "#FFFFFF",
                                  textColor: "#0F172A",
                                  borderRadius: 999,
                                  fontSize: 13,
                                  fontWeight: "bold",
                                },
                              ],
                              status: "published",
                              createdAt: new Date().toISOString(),
                              updatedAt: new Date().toISOString(),
                            });
                            setEditorOpen(true);
                          }}
                          className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>Edit Magazine</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* CENTER COLUMN: Laptop + Overlapping Phone Mockup */}
                  <div className="relative flex items-center justify-center py-2 lg:py-0">
                    {/* Laptop Screen Frame */}
                    <div
                      className={`w-full max-w-[440px] rounded-2xl bg-gradient-to-br ${spread.mockupBg} border border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.55)] overflow-hidden`}
                    >
                      {/* Laptop Top Bar */}
                      <div className="px-3.5 py-2 border-b border-white/10 flex items-center justify-between bg-black/25">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                          <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                          <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="text-xs font-semibold text-white/75">
                          {spread.name}
                        </span>
                        <span className="w-8" />
                      </div>

                      {/* Laptop App Body */}
                      {spread.imageUrl ? (
                        <div className="relative w-full h-[180px] sm:h-[225px] bg-black/30 overflow-hidden">
                          <img
                            src={spread.imageUrl}
                            alt={spread.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-[96px_1fr] min-h-[132px] sm:min-h-[225px]">
                          {/* Sidebar */}
                          <div className="hidden sm:block border-r border-white/10 p-2.5 space-y-1 bg-black/20">
                            {spread.mockupSidebar.map((item, idx) => (
                              <div
                                key={item}
                                className={`px-2 py-1 rounded-md text-xs truncate ${
                                  idx === 0
                                    ? "bg-[#1D4ED8] text-white font-semibold"
                                    : "text-white/65"
                                }`}
                              >
                                {item}
                              </div>
                            ))}
                          </div>

                          {/* Main Canvas */}
                          <div className="p-3.5 pr-12 sm:pr-16 space-y-3">
                            <div className="text-sm font-bold text-white">
                              {spread.mockupTitle}
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                              {spread.mockupCards.map((c) => (
                                <div
                                  key={c.label}
                                  className={`px-2 py-2 rounded-lg text-xs font-semibold text-center shadow-xs ${c.color}`}
                                >
                                  {c.label}
                                </div>
                              ))}
                            </div>

                            <div className="space-y-1.5 pt-1">
                              <div className="text-xs font-semibold text-white/70">
                                Recent
                              </div>
                              {spread.mockupRecent.map((r) => (
                                <div
                                  key={r.title}
                                  className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white/8 text-xs"
                                >
                                  <div className="flex items-center gap-1.5 truncate">
                                    <span
                                      className={`w-1.5 h-1.5 rounded-full ${r.dot}`}
                                    />
                                    <span className="text-white/90 truncate">
                                      {r.title}
                                    </span>
                                  </div>
                                  <span className="text-white/50 text-xs shrink-0">
                                    {r.time}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Overlapping Mobile Phone Frame */}
                    <div className="flex flex-col justify-between absolute right-1 lg:-right-2 -bottom-1 sm:-bottom-2 w-[66px] h-[116px] sm:w-[108px] sm:h-[196px] rounded-[14px] sm:rounded-[20px] bg-[#0B1220] border-2 border-white/30 shadow-[0_20px_44px_rgba(0,0,0,0.65)] p-1.5 sm:p-3 text-center">
                      <div className="w-6 sm:w-8 h-1 rounded-full bg-white/25 mx-auto" />
                      <div className="space-y-1 sm:space-y-1.5 my-auto">
                        <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-white text-[#0F172A] font-serif font-black text-sm sm:text-lg flex items-center justify-center mx-auto shadow">
                          {spread.name.slice(0, 1)}
                        </div>
                        <div className="text-xs sm:text-xs font-bold text-white">
                          {spread.name}
                        </div>
                        <div className="text-xs sm:text-xs text-white/70 whitespace-pre-line leading-tight">
                          {spread.phoneTagline}
                        </div>
                      </div>
                      <div className="h-1 w-8 sm:w-10 rounded-full bg-white/35 mx-auto" />
                    </div>
                  </div>

                  {/* RIGHT COLUMN: Editor's Choice + Growth + Engagement + Platforms */}
                  <div className="grid grid-cols-2 lg:flex lg:flex-col gap-2.5 lg:gap-3">
                    {spread.isEditorsChoice && (
                      <div className="hidden lg:flex items-center justify-center gap-2 py-1 text-center">
                        <Award className="w-5 h-5 text-white/90" />
                        <div>
                          <div className="text-xs font-bold tracking-wide text-white">
                            Editor&apos;s Choice
                          </div>
                          <div className="text-xs font-mono tracking-[0.2em] uppercase text-white/70">
                            PLAZZA
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Growth Card */}
                    <div className="rounded-2xl bg-white/8 border border-white/15 px-4 py-3 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-xl font-extrabold text-[#4ADE80] leading-none">
                          +{spread.growthPct}%
                        </div>
                        <div className="text-xs text-white/75 mt-1">
                          Growth (30d)
                        </div>
                      </div>
                      <svg
                        viewBox="0 0 56 24"
                        className="w-14 h-6 shrink-0"
                        aria-hidden="true"
                      >
                        <path
                          d="M2,20 C12,18 20,12 30,13 C39,14 46,7 54,3"
                          fill="none"
                          stroke={spread.sparkColor}
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>

                    {/* Views / Clicks / Saves Card */}
                    <div className="rounded-2xl bg-white/8 border border-white/15 px-4 py-3 space-y-2 text-xs">
                      <div className="flex items-center gap-2.5 text-white/90">
                        <Eye className="w-3.5 h-3.5 text-white/70 shrink-0" />
                        <span className="font-semibold">{spread.viewsLabel}</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-white/90">
                        <MousePointerClick className="w-3.5 h-3.5 text-white/70 shrink-0" />
                        <span className="font-semibold">
                          {spread.clicksLabel}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5 text-white/90">
                        <Bookmark className="w-3.5 h-3.5 text-white/70 shrink-0" />
                        <span className="font-semibold">{spread.savesLabel}</span>
                      </div>
                    </div>

                    {/* Available On Card */}
                    <div className="hidden lg:block rounded-2xl bg-white/8 border border-white/15 px-4 py-3">
                      <div className="text-xs text-white/70 mb-2">
                        Available on
                      </div>
                      <div className="flex items-center justify-between text-white/90">
                        <span className="text-xs font-bold"></span>
                        <Monitor className="w-3.5 h-3.5" />
                        <Globe className="w-3.5 h-3.5" />
                        <Smartphone className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            ))
          )}
        </div>
      </div>

      <MagazineEditorModal
        isOpen={editorOpen}
        initialDesign={editingDesign}
        onClose={() => setEditorOpen(false)}
      />

      {/* Mobile Centre-Stage Magazine Reader Modal */}
      {(focusedDesign || focusedSpread) && (
        <div
          className="md:hidden fixed inset-0 z-[80] bg-black/80 backdrop-blur-md flex items-center justify-center p-3"
          onClick={() => {
            setFocusedDesign(null);
            setFocusedSpread(null);
          }}
        >
          <button
            type="button"
            aria-label="Close magazine reader"
            onClick={() => {
              setFocusedDesign(null);
              setFocusedSpread(null);
            }}
            className="absolute top-4 right-4 z-[90] w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white flex items-center justify-center backdrop-blur-md cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="w-full max-w-[96vw] max-h-[86dvh] overflow-y-auto rounded-[28px] shadow-[0_32px_80px_-16px_rgba(0,0,0,0.8)]"
            onClick={(e) => e.stopPropagation()}
          >
            {focusedDesign && (
              <div className="bg-[#0B1220] rounded-[28px] overflow-hidden">
                <MagazineCanvasRenderer design={focusedDesign} interactive />
                <div className="p-5 space-y-2 text-white">
                  <div className="text-xs font-semibold uppercase tracking-[0.08em] text-sky-300">
                    {focusedDesign.category}
                  </div>
                  <h3 className="text-xl font-extrabold">{focusedDesign.title}</h3>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {focusedDesign.subtitle}
                  </p>
                </div>
              </div>
            )}

            {focusedSpread && (
              <div
                className={`relative overflow-hidden rounded-[28px] bg-gradient-to-br ${focusedSpread.themeGradient} text-white p-6 space-y-5`}
              >
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-semibold">
                    {focusedSpread.badgeLabel}
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold">
                    {focusedSpread.category}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  {focusedSpread.id !== "canva" && <SpreadLogo spread={focusedSpread} />}
                  <div className="min-w-0">
                    <h3 className="text-2xl font-extrabold leading-tight">
                      {focusedSpread.name}
                    </h3>
                    <p className="text-sm text-white/85 mt-1">{focusedSpread.tagline}</p>
                  </div>
                </div>

                <p className="text-sm text-white/90 leading-relaxed">
                  {focusedSpread.description}
                </p>

                <div className="grid grid-cols-3 gap-2 pt-1">
                  <div className="rounded-2xl bg-white/10 border border-white/15 p-3 text-center">
                    <div className="text-sm font-bold">{focusedSpread.rating.toFixed(1)}</div>
                    <div className="text-[11px] text-white/70">Rating</div>
                  </div>
                  <div className="rounded-2xl bg-white/10 border border-white/15 p-3 text-center">
                    <div className="text-sm font-bold">{focusedSpread.downloadsLabel}</div>
                    <div className="text-[11px] text-white/70">Views</div>
                  </div>
                  <div className="rounded-2xl bg-white/10 border border-white/15 p-3 text-center">
                    <div className="text-sm font-bold">+{focusedSpread.growthPct}%</div>
                    <div className="text-[11px] text-white/70">Growth</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {focusedSpread.features.map((feat) => (
                    <span
                      key={feat}
                      className="px-3 py-1.5 rounded-full bg-white/12 border border-white/15 text-xs font-semibold"
                    >
                      {feat}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/product/${focusedSpread.slug}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-white text-[#0F172A] text-sm font-bold shadow-lg"
                >
                  <span>Explore {focusedSpread.name}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
