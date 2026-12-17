"use client";

import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import {
  MagazineDesign,
  Product,
  ProductSubscription,
  Profile,
  RaiseIdea,
  Review,
  SponsorshipCampaign,
  VideoComment,
  VideoShowcase,
} from "@/lib/types";
import {
  SEED_CAMPAIGNS,
  SEED_COMMENTS,
  SEED_PRODUCTS,
  SEED_PROFILES,
  SEED_RAISE_IDEAS,
  SEED_REVIEWS,
  SEED_VIDEOS,
} from "@/lib/seed-data";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export type ColorBlindMode =
  | "none"
  | "protanopia"
  | "deuteranopia"
  | "tritanopia"
  | "achromatopsia";

export interface AccessibilitySettings {
  colorBlindMode: ColorBlindMode;
  highContrast: boolean;
  reduceMotion: boolean;
  textScale: "100" | "112" | "125";
  dyslexiaSpacing: boolean;
  focusRings: boolean;
  underlineLinks: boolean;
  alwaysShowCaptions: boolean;
}

export const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  colorBlindMode: "none",
  highContrast: false,
  reduceMotion: false,
  textScale: "100",
  dyslexiaSpacing: false,
  focusRings: false,
  underlineLinks: false,
  alwaysShowCaptions: false,
};

export interface AppNotification {
  id: string;
  kind: "owned_app" | "saved_app" | "billing" | "review" | "account";
  title: string;
  message: string;
  href?: string;
  createdAt: string;
  read: boolean;
}

interface AtlasContextValue {
  currentUser: Profile | null;
  currentEmail: string | null;
  isHydrated: boolean;
  isSupabaseLive: boolean;
  products: Product[];
  videos: VideoShowcase[];
  profiles: Profile[];
  reviews: Review[];
  comments: VideoComment[];
  campaigns: SponsorshipCampaign[];
  raiseIdeas: RaiseIdea[];
  likedVideoIds: string[];
  savedProductIds: string[];
  followedProfileIds: string[];
  reviewVotes: Record<string, "helpful" | "not_helpful">;
  notifications: AppNotification[];
  unreadNotificationCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  accessibility: AccessibilitySettings;
  updateAccessibility: (updates: Partial<AccessibilitySettings>) => void;
  resetAccessibility: () => void;
  toastMessage: string | null;
  theatreTheme: "dark" | "light";
  toggleTheatreTheme: () => void;
  showToast: (msg: string) => void;
  signInDemo: (role?: "user" | "developer" | "admin") => void;
  signInWithEmail: (email: string, password: string) => Promise<{ error?: string }>;
  signUpWithEmail: (
    email: string,
    password: string,
    displayName: string,
    username: string
  ) => Promise<{ error?: string; needsConfirmation?: boolean }>;
  signInWithOAuth: (
    provider: "google" | "apple" | "azure" | "github" | "discord",
    nextPath?: string
  ) => Promise<{ error?: string }>;
  signInWithMagicLink: (email: string, nextPath?: string) => Promise<{ error?: string }>;
  sendPasswordReset: (email: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<Pick<Profile, "displayName" | "username" | "bio" | "location">>) => void;
  updateEmail: (newEmail: string) => Promise<{ error?: string }>;
  resetPassword: (currentPassword: string, newPassword: string) => Promise<{ error?: string }>;
  toggleLike: (videoId: string) => void;
  toggleSave: (productId: string) => void;
  toggleFollow: (profileId: string) => void;
  addComment: (videoId: string, body: string) => void;
  addReview: (productId: string, rating: number, title: string, body: string) => void;
  voteReviewHelpful: (reviewId: string, vote: "helpful" | "not_helpful") => void;
  submitProduct: (data: {
    name: string;
    tagline: string;
    description: string;
    type: "app" | "website";
    category: Product["category"];
    websiteUrl: string;
    downloadUrl?: string;
    pricing: string;
    platforms: string[];
    videoTitle: string;
    videoCaption: string;
    autoApprove?: boolean;
    isSponsored?: boolean;
    developerName?: string;
    videoUrl?: string;
    imageUrl?: string;
    iconUrl?: string;
    accentColor?: string;
    ctaText?: string;
    adFormat?: "video" | "magazine" | "combined";
    features?: string[];
    rankPosition?: number;
    monthlySpend?: number;
    nextBillingDate?: string;
    mediaFile?: File | null;
    bannerFile?: File | null;
    iconFile?: File | null;
  }) => Product;
  updateProductSubscription: (
    productId: string,
    updates: { nextBillingDate: string; monthlySpend: number }
  ) => void;
  moderateProduct: (productId: string, status: "approved" | "rejected") => void;
  createCampaign: (data: {
    productName: string;
    sponsorName: string;
    contactEmail: string;
    tier: "spotlight" | "category" | "global";
    budgetUsd: number;
  }) => void;
  updateCampaignStatus: (
    campaignId: string,
    status: SponsorshipCampaign["status"]
  ) => void;
  donateToIdea: (ideaId: string, amountUsd: number) => void;
  createRaiseIdea: (data: {
    title: string;
    tagline: string;
    description: string;
    type: "app" | "website";
    category: RaiseIdea["category"];
    goalUsd: number;
  }) => void;
  magazineDesigns: MagazineDesign[];
  saveMagazineDesign: (design: MagazineDesign) => Promise<MagazineDesign>;
  publishMagazineDesign: (design: MagazineDesign) => Promise<MagazineDesign>;
  deleteMagazineDesign: (id: string) => Promise<void>;
}

const AtlasContext = createContext<AtlasContextValue | null>(null);

const STORAGE_KEY = "atlas_platform_state_v1";
const ACCOUNTS_STORAGE_KEY = "plazza_accounts_v1";
const SHARED_THEATRE_STORAGE_KEY = "plazza_shared_theatre_v1";

function readSharedTheatre(): { products: Product[]; videos: VideoShowcase[] } {
  try {
    const raw = localStorage.getItem(SHARED_THEATRE_STORAGE_KEY);
    if (!raw) return { products: [], videos: [] };
    const parsed = JSON.parse(raw);
    return {
      products: Array.isArray(parsed.products) ? parsed.products : [],
      videos: Array.isArray(parsed.videos) ? parsed.videos : [],
    };
  } catch {
    return { products: [], videos: [] };
  }
}

function writeSharedTheatre(data: { products: Product[]; videos: VideoShowcase[] }) {
  try {
    localStorage.setItem(SHARED_THEATRE_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

function mergeById<T extends { id: string }>(...lists: T[][]): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const list of lists) {
    for (const item of list) {
      if (item?.id && !seen.has(item.id)) {
        seen.add(item.id);
        out.push(item);
      }
    }
  }
  return out;
}

interface StoredAccount {
  email: string;
  password: string;
  profile: Profile;
  customProducts?: Product[];
  customVideos?: VideoShowcase[];
  customReviews?: Review[];
  subscriptionOverrides?: Record<string, ProductSubscription>;
  likedVideoIds?: string[];
  savedProductIds?: string[];
  followedProfileIds?: string[];
  reviewVotes?: Record<string, "helpful" | "not_helpful">;
}

function getDefaultNextBillingDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 30);
  return d.toISOString().slice(0, 10);
}

function readAccounts(): Record<string, StoredAccount> {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, StoredAccount>) : {};
  } catch {
    return {};
  }
}

function writeAccounts(accounts: Record<string, StoredAccount>) {
  try {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
  } catch {
    // ignore
  }
}

const SEED_PRODUCT_IDS = new Set(SEED_PRODUCTS.map((p) => p.id));
const SEED_VIDEO_IDS = new Set(SEED_VIDEOS.map((v) => v.id));
const SEED_REVIEW_IDS = new Set(SEED_REVIEWS.map((r) => r.id));

export function AtlasProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<Profile | null>(null);
  const [currentEmail, setCurrentEmail] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [videos, setVideos] = useState<VideoShowcase[]>(SEED_VIDEOS);
  const [profiles, setProfiles] = useState<Profile[]>(SEED_PROFILES);
  const [reviews, setReviews] = useState<Review[]>(SEED_REVIEWS);
  const [comments, setComments] = useState<VideoComment[]>(SEED_COMMENTS);
  const [campaigns, setCampaigns] = useState<SponsorshipCampaign[]>(SEED_CAMPAIGNS);
  const [raiseIdeas, setRaiseIdeas] = useState<RaiseIdea[]>(SEED_RAISE_IDEAS);
  const [magazineDesigns, setMagazineDesigns] = useState<MagazineDesign[]>([]);
  const [likedVideoIds, setLikedVideoIds] = useState<string[]>(["vid-1"]);
  const [savedProductIds, setSavedProductIds] = useState<string[]>(["prod-1", "prod-2"]);
  const [followedProfileIds, setFollowedProfileIds] = useState<string[]>([
    "prof-1",
    "prof-2",
    "prof-4",
  ]);
  const [reviewVotes, setReviewVotes] = useState<
    Record<string, "helpful" | "not_helpful">
  >({});
  const [subscriptionOverrides, setSubscriptionOverrides] = useState<
    Record<string, ProductSubscription>
  >({});
  const [instantNotifications, setInstantNotifications] = useState<
    Omit<AppNotification, "read">[]
  >([]);
  const [readNotificationIds, setReadNotificationIds] = useState<string[]>([]);
  const [accessibility, setAccessibility] =
    useState<AccessibilitySettings>(DEFAULT_ACCESSIBILITY);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [theatreTheme, setTheatreTheme] = useState<"dark" | "light">("dark");
  const isSupabaseLive = isSupabaseConfigured();

  const pushNotification = useCallback(
    (item: Omit<AppNotification, "id" | "createdAt" | "read">) => {
      const entry: Omit<AppNotification, "read"> = {
        ...item,
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
      };
      setInstantNotifications((prev) => {
        const next = [entry, ...prev].slice(0, 30);
        try {
          localStorage.setItem("plazza_instant_notifs_v1", JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    []
  );

  const markNotificationRead = useCallback((id: string) => {
    setReadNotificationIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        localStorage.setItem("plazza_read_notifs_v1", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const notifications = useMemo<AppNotification[]>(() => {
    if (!currentUser) return [];
    const readSet = new Set(readNotificationIds);
    const owned = products.filter(
      (p) =>
        p.developerId === currentUser.id ||
        p.developerUsername === currentUser.username
    );
    const saved = products.filter((p) => savedProductIds.includes(p.id));

    const derived: Omit<AppNotification, "read">[] = [
      ...instantNotifications,
      ...owned.map((p) => ({
        id: `owned-${p.id}`,
        kind: "owned_app" as const,
        title: `${p.name} · Live App Stats`,
        message: `Rank #${p.rankPosition} · ${p.viewsCount.toLocaleString()} views · ${p.likesCount.toLocaleString()} likes · ${p.ratingAvg.toFixed(1)} ★ (${p.reviewCount} reviews)`,
        href: `/product/${p.slug}`,
        createdAt: p.createdAt,
      })),
      ...owned
        .filter((p) => Boolean(p.subscription))
        .map((p) => {
          const sub = p.subscription!;
          const nextAmt = sub.pendingMonthlySpend ?? sub.monthlySpend;
          const nextDate = sub.pendingBillingDate || sub.nextBillingDate;
          return {
            id: `billing-${p.id}-${nextDate}-${nextAmt}`,
            kind: "billing" as const,
            title: `${p.name} · Billing Schedule`,
            message: `£${nextAmt.toLocaleString()}/mo scheduled for ${nextDate}`,
            href: "/profile",
            createdAt: p.createdAt,
          };
        }),
      ...saved.map((p) => ({
        id: `saved-${p.id}`,
        kind: "saved_app" as const,
        title: `${p.name} · Saved App Update`,
        message: `Currently #${p.rankPosition} in ${p.category} · ${p.ratingAvg.toFixed(1)} ★ · ${p.likesCount.toLocaleString()} likes`,
        href: `/product/${p.slug}`,
        createdAt: p.createdAt,
      })),
    ];

    const seen = new Set<string>();
    return derived
      .filter((item) => {
        if (seen.has(item.id)) return false;
        seen.add(item.id);
        return true;
      })
      .map((item) => ({
        ...item,
        read: readSet.has(item.id),
      }));
  }, [
    currentUser,
    products,
    savedProductIds,
    instantNotifications,
    readNotificationIds,
  ]);

  const unreadNotificationCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const markAllNotificationsRead = useCallback(() => {
    const allIds = notifications.map((n) => n.id);
    setReadNotificationIds(allIds);
    try {
      localStorage.setItem("plazza_read_notifs_v1", JSON.stringify(allIds));
    } catch {
      // ignore
    }
  }, [notifications]);

  const toggleTheatreTheme = useCallback(() => {
    setTheatreTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("atlas_theatre_theme", next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  }, []);

  const updateAccessibility = useCallback(
    (updates: Partial<AccessibilitySettings>) => {
      setAccessibility((prev) => {
        const next = { ...prev, ...updates };
        try {
          localStorage.setItem("plazza_a11y_v1", JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    []
  );

  const resetAccessibility = useCallback(() => {
    setAccessibility(DEFAULT_ACCESSIBILITY);
    try {
      localStorage.setItem("plazza_a11y_v1", JSON.stringify(DEFAULT_ACCESSIBILITY));
    } catch {
      // ignore
    }
    showToast("Accessibility settings reset to defaults");
  }, [showToast]);

  // Apply accessibility preferences to documentElement
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("plazza-reduce-motion", accessibility.reduceMotion);
    root.classList.toggle("plazza-dyslexia-spacing", accessibility.dyslexiaSpacing);
    root.classList.toggle("plazza-focus-rings", accessibility.focusRings);
    root.classList.toggle("plazza-underline-links", accessibility.underlineLinks);

    root.style.fontSize =
      accessibility.textScale === "125"
        ? "125%"
        : accessibility.textScale === "112"
        ? "112%"
        : "";

    const filters: string[] = [];
    if (accessibility.colorBlindMode === "protanopia") {
      filters.push("url(#plazza-cb-protanopia)");
    } else if (accessibility.colorBlindMode === "deuteranopia") {
      filters.push("url(#plazza-cb-deuteranopia)");
    } else if (accessibility.colorBlindMode === "tritanopia") {
      filters.push("url(#plazza-cb-tritanopia)");
    } else if (accessibility.colorBlindMode === "achromatopsia") {
      filters.push("grayscale(100%)");
    }
    if (accessibility.highContrast) {
      filters.push("contrast(1.2)");
    }
    root.style.filter = filters.join(" ");
  }, [accessibility]);

  // Hydrate persisted local engagement & account state
  useEffect(() => {
    try {
      const a11yRaw = localStorage.getItem("plazza_a11y_v1");
      if (a11yRaw) {
        const parsedA11y = JSON.parse(a11yRaw);
        setAccessibility({ ...DEFAULT_ACCESSIBILITY, ...parsedA11y });
      }
      const instantNotifRaw = localStorage.getItem("plazza_instant_notifs_v1");
      if (instantNotifRaw) {
        const parsedNotifs = JSON.parse(instantNotifRaw);
        if (Array.isArray(parsedNotifs)) setInstantNotifications(parsedNotifs);
      }
      const readNotifRaw = localStorage.getItem("plazza_read_notifs_v1");
      if (readNotifRaw) {
        const parsedRead = JSON.parse(readNotifRaw);
        if (Array.isArray(parsedRead)) setReadNotificationIds(parsedRead);
      }
      const shared = readSharedTheatre();
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.likedVideoIds) setLikedVideoIds(parsed.likedVideoIds);
        if (parsed.savedProductIds) setSavedProductIds(parsed.savedProductIds);
        if (parsed.followedProfileIds) setFollowedProfileIds(parsed.followedProfileIds);
        if (parsed.reviewVotes) setReviewVotes(parsed.reviewVotes);
        if (parsed.currentUser !== undefined) setCurrentUser(parsed.currentUser);
        if (parsed.currentEmail !== undefined) setCurrentEmail(parsed.currentEmail);
        const subOverrides: Record<string, ProductSubscription> =
          parsed.subscriptionOverrides || {};
        setSubscriptionOverrides(subOverrides);

        const customProds: Product[] = Array.isArray(parsed.customProducts)
          ? parsed.customProducts
          : [];
        const customVids: VideoShowcase[] = Array.isArray(parsed.customVideos)
          ? parsed.customVideos
          : [];
        const mergedProds = mergeById(customProds, shared.products, SEED_PRODUCTS).map(
          (p) => (subOverrides[p.id] ? { ...p, subscription: subOverrides[p.id] } : p)
        );
        setProducts(mergedProds);
        setVideos(mergeById(customVids, shared.videos, SEED_VIDEOS));

        if (Array.isArray(parsed.customReviews) && parsed.customReviews.length > 0) {
          setReviews([...parsed.customReviews, ...SEED_REVIEWS]);
        }
      } else if (shared.products.length > 0 || shared.videos.length > 0) {
        setProducts(mergeById(shared.products, SEED_PRODUCTS));
        setVideos(mergeById(shared.videos, SEED_VIDEOS));
      }
      const savedTheme = localStorage.getItem("atlas_theatre_theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        setTheatreTheme(savedTheme);
      }
    } catch {
      // ignore storage errors
    } finally {
      if (!isSupabaseConfigured()) {
        setIsHydrated(true);
      }
    }
  }, []);

  // Load shared permanent Theatre ads for all users
  useEffect(() => {
    let cancelled = false;
    fetch("/api/theatre-ads")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data?.ads || !Array.isArray(data.ads) || data.ads.length === 0) {
          return;
        }
        const serverAds = data.ads as { product: Product; video: VideoShowcase }[];
        setProducts((prev) => {
          const map = new Map(prev.map((p) => [p.id, p]));
          for (const ad of serverAds) {
            if (ad.product?.id) {
              const existing = map.get(ad.product.id);
              map.set(
                ad.product.id,
                existing?.subscription
                  ? { ...ad.product, subscription: existing.subscription }
                  : ad.product
              );
            }
          }
          const serverIds = new Set(serverAds.map((a) => a.product?.id).filter(Boolean));
          const orderedServer = serverAds
            .map((a) => map.get(a.product.id))
            .filter((p): p is Product => Boolean(p));
          const rest = prev.filter((p) => !serverIds.has(p.id));
          return [...orderedServer, ...rest];
        });
        setVideos((prev) => {
          const serverIds = new Set(serverAds.map((a) => a.video?.id).filter(Boolean));
          const orderedServer = serverAds
            .map((a) => a.video)
            .filter((v): v is VideoShowcase => Boolean(v));
          const rest = prev.filter((v) => !serverIds.has(v.id));
          return [...orderedServer, ...rest];
        });
      })
      .catch(() => {
        // ignore network errors
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("plazza_magazine_designs_v1");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setMagazineDesigns(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  // Sync Supabase auth session & live database tables if configured
  useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;

    const loadSupabaseData = async () => {
      try {
        const videoCutoffIso = new Date(
          Date.now() - 180 * 24 * 60 * 60 * 1000
        ).toISOString();
        const [
          { data: authData },
          { data: dbProducts },
          { data: dbVideos },
          { data: dbReviews },
          { data: dbMagazines },
        ] = await Promise.all([
          supabase.auth.getUser(),
          supabase
            .from("products")
            .select("*")
            .order("created_at", { ascending: false }),
          supabase
            .from("videos")
            .select("*")
            .or(`is_sponsored.eq.true,created_at.gte.${videoCutoffIso}`)
            .order("created_at", { ascending: false }),
          supabase
            .from("reviews")
            .select("*")
            .order("created_at", { ascending: false }),
          supabase
            .from("magazine_designs")
            .select("*")
            .order("updated_at", { ascending: false }),
        ]);

        if (Array.isArray(dbMagazines) && dbMagazines.length > 0) {
          const mappedMags: MagazineDesign[] = dbMagazines.map((row) => ({
            id: row.id,
            userId: row.user_id || undefined,
            authorName: row.author_name || "PLAZZA Builder",
            title: row.title,
            subtitle: row.subtitle || "",
            category: row.category || "AI",
            productType: row.product_type || "app",
            websiteUrl: row.website_url || undefined,
            background: row.background || {
              type: "gradient",
              value: "linear-gradient(135deg, #0B1220 0%, #13294B 52%, #1D4ED8 100%)",
            },
            elements: Array.isArray(row.elements) ? row.elements : [],
            status: row.status === "published" ? "published" : "draft",
            viewsCount: Number(row.views_count ?? 120),
            likesCount: Number(row.likes_count ?? 12),
            savesCount: Number(row.saves_count ?? 4),
            createdAt: row.created_at,
            updatedAt: row.updated_at || row.created_at,
          }));
          setMagazineDesigns((prev) => mergeById(mappedMags, prev));
        }

        if (Array.isArray(dbProducts) && dbProducts.length > 0) {
          const mappedProds: Product[] = dbProducts.map((row) => ({
            id: row.id,
            slug: row.slug,
            name: row.name,
            tagline: row.tagline,
            description: row.description,
            type: row.type,
            category: row.category,
            logoBg: "bg-gradient-to-br from-indigo-500 to-blue-700",
            logoText: String(row.name || "PL").slice(0, 2).toUpperCase(),
            iconUrl: row.icon_url || undefined,
            imageUrl: row.image_url || undefined,
            websiteUrl: row.website_url || "https://plazza.app",
            downloadUrl: row.download_url || undefined,
            developerId: row.developer_id || "prof-demo",
            developerName: row.developer_name || "PLAZZA Creator",
            developerUsername: row.developer_username || "creator",
            developerVerified: true,
            ratingAvg: Number(row.rating_avg ?? 5),
            reviewCount: Number(row.review_count ?? 1),
            likesCount: Number(row.likes_count ?? 1),
            savesCount: Number(row.saves_count ?? 0),
            viewsCount: Number(row.views_count ?? 120),
            growthRate: Number(row.growth_rate ?? 100),
            rankPosition: Number(row.rank_position ?? 99),
            previousRank: row.previous_rank ?? null,
            isSponsored: Boolean(row.is_sponsored),
            status: row.status || "approved",
            pricing: row.pricing || "Free app",
            platforms: Array.isArray(row.platforms) ? row.platforms : ["Web"],
            accentColor: row.accent_color || "#1D4ED8",
            ctaText: row.cta_text || undefined,
            adFormat:
              Array.isArray(dbVideos) &&
              dbVideos.some((v) => v.product_id === row.id)
                ? "combined"
                : "magazine",
            subscription: row.subscription || undefined,
            createdAt: row.created_at,
          }));
          setProducts((prev) => mergeById(mappedProds, prev, SEED_PRODUCTS));
        }

        if (Array.isArray(dbVideos) && dbVideos.length > 0) {
          const mappedVids: VideoShowcase[] = dbVideos.map((row) => ({
            id: row.id,
            productId: row.product_id,
            creatorId: row.creator_id || "prof-demo",
            title: row.title,
            caption: row.caption,
            videoUrl: row.video_url || undefined,
            imageUrl: row.image_url || undefined,
            visualTheme: row.visual_theme || "neural",
            durationSeconds: Number(row.duration_seconds ?? 25),
            likesCount: Number(row.likes_count ?? 1),
            commentsCount: Number(row.comments_count ?? 0),
            sharesCount: Number(row.shares_count ?? 0),
            savesCount: Number(row.saves_count ?? 0),
            isSponsored: Boolean(row.is_sponsored),
            feedTags: Array.isArray(row.feed_tags) ? row.feed_tags : ["New"],
            createdAt: row.created_at,
          }));
          setVideos((prev) => mergeById(mappedVids, prev, SEED_VIDEOS));
        }

        if (Array.isArray(dbReviews) && dbReviews.length > 0) {
          const mappedRevs: Review[] = dbReviews.map((row) => ({
            id: row.id,
            productId: row.product_id,
            userId: row.user_id,
            authorName: "PLAZZA Member",
            authorUsername: "member",
            authorVerified: true,
            rating: Number(row.rating),
            title: row.title,
            body: row.body,
            helpfulCount: Number(row.helpful_count ?? 0),
            notHelpfulCount: Number(row.not_helpful_count ?? 0),
            createdAt: row.created_at,
          }));
          setReviews((prev) => mergeById(mappedRevs, prev, SEED_REVIEWS));
        }

        if (authData?.user) {
          const u = authData.user;
          const meta = u.user_metadata || {};
          const { data: profRow } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", u.id)
            .maybeSingle();

          const displayName =
            profRow?.display_name ||
            meta.full_name ||
            meta.name ||
            meta.display_name ||
            u.email?.split("@")[0] ||
            "Member";
          const rawBase = (
            profRow?.username ||
            meta.username ||
            meta.user_name ||
            meta.preferred_username ||
            u.email?.split("@")[0] ||
            "member"
          )
            .toLowerCase()
            .replace(/[^a-z0-9_]+/g, "_");
          const username =
            profRow?.username || `${rawBase}_${u.id.replace(/-/g, "").slice(0, 6)}`;

          if (!profRow) {
            await supabase
              .from("profiles")
              .upsert(
                {
                  id: u.id,
                  username,
                  display_name: displayName,
                  avatar_url: meta.avatar_url || null,
                  verified: true,
                },
                { onConflict: "id" }
              );
          }

          setCurrentUser({
            id: u.id,
            username,
            displayName,
            avatarColor: "from-amber-400 to-yellow-600",
            avatarInitials: displayName.slice(0, 2).toUpperCase(),
            bio: profRow?.bio || meta.bio || "PLAZZA verified member.",
            role: (profRow?.role as Profile["role"]) || "user",
            verified: Boolean(profRow?.verified ?? true),
            followersCount: Number(profRow?.followers_count ?? 0),
            followingCount: Number(profRow?.following_count ?? 0),
          });
          if (u.email) setCurrentEmail(u.email);

          const [{ data: likes }, { data: saves }, { data: votes }] =
            await Promise.all([
              supabase.from("video_likes").select("video_id").eq("user_id", u.id),
              supabase.from("product_saves").select("product_id").eq("user_id", u.id),
              supabase.from("review_votes").select("review_id, vote").eq("user_id", u.id),
            ]);
          if (Array.isArray(likes)) {
            setLikedVideoIds(likes.map((l) => l.video_id));
          }
          if (Array.isArray(saves)) {
            setSavedProductIds(saves.map((s) => s.product_id));
          }
          if (Array.isArray(votes)) {
            const vMap: Record<string, "helpful" | "not_helpful"> = {};
            for (const v of votes) {
              vMap[v.review_id] = v.vote as "helpful" | "not_helpful";
            }
            setReviewVotes(vMap);
          }
        }
      } catch {
        // fallback gracefully to local state if tables aren't migrated yet
      } finally {
        setIsHydrated(true);
      }
    };

    loadSupabaseData();

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        loadSupabaseData();
      } else {
        setCurrentUser(null);
        setCurrentEmail(null);
      }
    });

    return () => {
      sub?.subscription?.unsubscribe();
    };
  }, []);

  const persist = useCallback(
    (next: {
      likedVideoIds?: string[];
      savedProductIds?: string[];
      followedProfileIds?: string[];
      reviewVotes?: Record<string, "helpful" | "not_helpful">;
      currentUser?: Profile | null;
      currentEmail?: string | null;
      customProducts?: Product[];
      customVideos?: VideoShowcase[];
      customReviews?: Review[];
      subscriptionOverrides?: Record<string, ProductSubscription>;
    }) => {
      try {
        const curCustomProducts =
          next.customProducts ?? products.filter((p) => !SEED_PRODUCT_IDS.has(p.id));
        const curCustomVideos =
          next.customVideos ?? videos.filter((v) => !SEED_VIDEO_IDS.has(v.id));
        const curCustomReviews =
          next.customReviews ?? reviews.filter((r) => !SEED_REVIEW_IDS.has(r.id));
        const curSubOverrides = next.subscriptionOverrides ?? subscriptionOverrides;
        const curLiked = next.likedVideoIds ?? likedVideoIds;
        const curSaved = next.savedProductIds ?? savedProductIds;
        const curFollowed = next.followedProfileIds ?? followedProfileIds;
        const curVotes = next.reviewVotes ?? reviewVotes;
        const curUser = next.currentUser !== undefined ? next.currentUser : currentUser;
        const curEmail =
          next.currentEmail !== undefined ? next.currentEmail : currentEmail;

        const payload = {
          likedVideoIds: curLiked,
          savedProductIds: curSaved,
          followedProfileIds: curFollowed,
          reviewVotes: curVotes,
          currentUser: curUser,
          currentEmail: curEmail,
          customProducts: curCustomProducts,
          customVideos: curCustomVideos,
          customReviews: curCustomReviews,
          subscriptionOverrides: curSubOverrides,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));

        if (curEmail && curUser) {
          const accounts = readAccounts();
          const existing = accounts[curEmail];
          if (existing) {
            accounts[curEmail] = {
              ...existing,
              profile: curUser,
              customProducts: curCustomProducts,
              customVideos: curCustomVideos,
              customReviews: curCustomReviews,
              subscriptionOverrides: curSubOverrides,
              likedVideoIds: curLiked,
              savedProductIds: curSaved,
              followedProfileIds: curFollowed,
              reviewVotes: curVotes,
            };
            writeAccounts(accounts);
          }
        }
      } catch {
        // ignore
      }
    },
    [
      likedVideoIds,
      savedProductIds,
      followedProfileIds,
      reviewVotes,
      currentUser,
      currentEmail,
      products,
      videos,
      reviews,
      subscriptionOverrides,
    ]
  );

  const restoreAccount = (account: StoredAccount) => {
    const subOverrides = account.subscriptionOverrides || {};
    const customProds = account.customProducts || [];
    const customVids = account.customVideos || [];
    const customRevs = account.customReviews || [];
    const nextLiked = account.likedVideoIds || ["vid-1"];
    const nextSaved = account.savedProductIds || [];
    const nextFollowed = account.followedProfileIds || [];
    const nextVotes = account.reviewVotes || {};

    const shared = readSharedTheatre();
    setCurrentUser(account.profile);
    setCurrentEmail(account.email);
    setSubscriptionOverrides(subOverrides);
    setProducts((prev) =>
      mergeById(customProds, shared.products, prev, SEED_PRODUCTS).map((p) =>
        subOverrides[p.id] ? { ...p, subscription: subOverrides[p.id] } : p
      )
    );
    setVideos((prev) => mergeById(customVids, shared.videos, prev, SEED_VIDEOS));
    setReviews([...customRevs, ...SEED_REVIEWS]);
    setLikedVideoIds(nextLiked);
    setSavedProductIds(nextSaved);
    setFollowedProfileIds(nextFollowed);
    setReviewVotes(nextVotes);

    persist({
      currentUser: account.profile,
      currentEmail: account.email,
      customProducts: customProds,
      customVideos: customVids,
      customReviews: customRevs,
      subscriptionOverrides: subOverrides,
      likedVideoIds: nextLiked,
      savedProductIds: nextSaved,
      followedProfileIds: nextFollowed,
      reviewVotes: nextVotes,
    });
  };

  const signInDemo = (role: "user" | "developer" | "admin" = "user") => {
    const demoEmail = `demo_${role}@plazza.app`;
    const accounts = readAccounts();
    if (accounts[demoEmail]) {
      restoreAccount(accounts[demoEmail]);
      showToast(`Signed in as ${accounts[demoEmail].profile.displayName}`);
      return;
    }
    const demo: Profile = {
      id: role === "admin" ? "prof-admin" : "prof-demo",
      username: role === "admin" ? "atlas_editor" : "elena_vance",
      displayName:
        role === "admin"
          ? "PLAZZA Editorial Admin"
          : role === "developer"
          ? "Elena Vance (Dev)"
          : "Elena Vance",
      avatarColor: "from-amber-400 to-yellow-600",
      avatarInitials: role === "admin" ? "AA" : "EV",
      bio: "Curating the world's finest digital products on PLAZZA.",
      role,
      verified: true,
      followersCount: 1240,
      followingCount: followedProfileIds.length,
      location: "New York, NY",
    };
    accounts[demoEmail] = {
      email: demoEmail,
      password: "",
      profile: demo,
      customProducts: products.filter((p) => !SEED_PRODUCT_IDS.has(p.id)),
      customVideos: videos.filter((v) => !SEED_VIDEO_IDS.has(v.id)),
      customReviews: reviews.filter((r) => !SEED_REVIEW_IDS.has(r.id)),
      subscriptionOverrides,
      likedVideoIds,
      savedProductIds,
      followedProfileIds,
      reviewVotes,
    };
    writeAccounts(accounts);
    setCurrentUser(demo);
    setCurrentEmail(demoEmail);
    persist({ currentUser: demo, currentEmail: demoEmail });
    showToast(`Signed in as ${demo.displayName}`);
  };

  const signInWithEmail = async (email: string, password: string) => {
    const supabase = createClient();
    if (!supabase) {
      const normalized = email.trim().toLowerCase();
      const accounts = readAccounts();
      const existing = accounts[normalized];
      if (!existing) {
        return {
          error:
            "No account found for that email. Please switch to Create Account first.",
        };
      }
      if (existing.password && existing.password !== password) {
        return { error: "Incorrect password. Please try again." };
      }
      restoreAccount(existing);
      showToast(`Welcome back, ${existing.profile.displayName}`);
      return {};
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    if (data?.user) {
      const meta = (data.user.user_metadata || {}) as Record<string, unknown>;
      const name =
        (typeof meta.display_name === "string" && meta.display_name) ||
        (typeof meta.full_name === "string" && meta.full_name) ||
        data.user.email?.split("@")[0] ||
        "Member";
      const uname =
        (typeof meta.username === "string" && meta.username) ||
        data.user.email?.split("@")[0] ||
        "member";
      setCurrentUser({
        id: data.user.id,
        username: uname,
        displayName: name,
        avatarColor: "from-amber-400 to-yellow-600",
        avatarInitials: name.slice(0, 2).toUpperCase(),
        bio: (typeof meta.bio === "string" && meta.bio) || "PLAZZA verified member.",
        role: (meta.role as Profile["role"]) || "user",
        verified: true,
        followersCount: 0,
        followingCount: 0,
      });
      setCurrentEmail(data.user.email ?? email);
    }
    showToast("Welcome back to PLAZZA");
    return {};
  };

  const signUpWithEmail = async (
    email: string,
    password: string,
    displayName: string,
    username: string
  ) => {
    const supabase = createClient();
    if (!supabase) {
      const normalized = email.trim().toLowerCase();
      const accounts = readAccounts();
      if (accounts[normalized]) {
        return { error: "An account with this email already exists. Please sign in." };
      }
      const created: Profile = {
        id: `prof-${Date.now()}`,
        username: username.trim().replace(/^@/, ""),
        displayName: displayName.trim(),
        avatarColor: "from-amber-400 to-yellow-600",
        avatarInitials: displayName.trim().slice(0, 2).toUpperCase(),
        bio: "New PLAZZA member.",
        role: "user",
        verified: false,
        followersCount: 0,
        followingCount: 0,
      };
      const newAccount: StoredAccount = {
        email: normalized,
        password,
        profile: created,
        customProducts: [],
        customVideos: [],
        customReviews: [],
        subscriptionOverrides: {},
        likedVideoIds: [],
        savedProductIds: [],
        followedProfileIds: [],
        reviewVotes: {},
      };
      accounts[normalized] = newAccount;
      writeAccounts(accounts);
      restoreAccount(newAccount);
      showToast(`Account created for ${created.displayName}`);
      return {};
    }
    const emailRedirectTo =
      typeof window !== "undefined"
        ? `${window.location.origin}/auth/callback?next=${encodeURIComponent("/profile")}`
        : undefined;
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: displayName, username }, emailRedirectTo },
    });
    if (error) return { error: error.message };
    if (data?.user && data?.session) {
      setCurrentUser({
        id: data.user.id,
        username: username.trim().replace(/^@/, "") || email.split("@")[0] || "member",
        displayName: displayName.trim() || email.split("@")[0] || "Member",
        avatarColor: "from-amber-400 to-yellow-600",
        avatarInitials: (displayName.trim() || email).slice(0, 2).toUpperCase(),
        bio: "PLAZZA verified member.",
        role: "user",
        verified: true,
        followersCount: 0,
        followingCount: 0,
      });
      setCurrentEmail(data.user.email ?? email);
    }
    showToast(
      data?.session
        ? "Welcome to PLAZZA! Your account is ready."
        : "Check your email to confirm your PLAZZA account"
    );
    return { needsConfirmation: !data?.session };
  };

  const signInWithOAuth = async (
    provider: "google" | "apple" | "azure" | "github" | "discord",
    nextPath = "/profile"
  ) => {
    const supabase = createClient();
    if (!supabase) {
      return { error: "Supabase is not configured for OAuth sign-in." };
    }
    const safeNext = nextPath.startsWith("/") ? nextPath : "/profile";
    const redirectTo =
      typeof window !== "undefined"
        ? `${window.location.origin}/auth/callback?next=${encodeURIComponent(safeNext)}`
        : undefined;
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo,
        scopes: provider === "azure" ? "email" : undefined,
      },
    });
    if (error) return { error: error.message };
    return {};
  };

  const signInWithMagicLink = async (email: string, nextPath = "/profile") => {
    const supabase = createClient();
    if (!supabase) {
      signInDemo("user");
      return {};
    }
    const safeNext = nextPath.startsWith("/") ? nextPath : "/profile";
    const emailRedirectTo =
      typeof window !== "undefined"
        ? `${window.location.origin}/auth/callback?next=${encodeURIComponent(safeNext)}`
        : undefined;
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo },
    });
    if (error) return { error: error.message };
    showToast("Magic sign-in link sent to your email");
    return {};
  };

  const sendPasswordReset = async (email: string) => {
    const supabase = createClient();
    if (!supabase) {
      return { error: "Password reset requires live Supabase configuration." };
    }
    const redirectTo =
      typeof window !== "undefined"
        ? `${window.location.origin}/auth/callback?next=${encodeURIComponent("/profile?tab=settings")}`
        : undefined;
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo,
    });
    if (error) return { error: error.message };
    showToast("Password reset link sent to your email");
    return {};
  };

  const signOut = async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    persist({});
    setCurrentUser(null);
    setCurrentEmail(null);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        parsed.currentUser = null;
        parsed.currentEmail = null;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      }
    } catch {
      // ignore
    }
    showToast("Signed out — your account data is saved");
  };

  const updateProfile: AtlasContextValue["updateProfile"] = (updates) => {
    if (!currentUser) return;
    // Name cannot be changed once entered
    const lockedDisplayName = currentUser.displayName?.trim()
      ? currentUser.displayName
      : updates.displayName || currentUser.displayName;
    const updated: Profile = {
      ...currentUser,
      ...updates,
      displayName: lockedDisplayName,
      avatarInitials: lockedDisplayName.slice(0, 2).toUpperCase(),
    };
    setCurrentUser(updated);
    persist({ currentUser: updated });
    showToast("Profile updated");
  };

  const updateEmail: AtlasContextValue["updateEmail"] = async (newEmail) => {
    const normalized = newEmail.trim().toLowerCase();
    if (!normalized || !normalized.includes("@")) {
      return { error: "Please enter a valid email address." };
    }
    const supabase = createClient();
    if (supabase) {
      const { error } = await supabase.auth.updateUser({ email: normalized });
      if (error) return { error: error.message };
      setCurrentEmail(normalized);
      persist({ currentEmail: normalized });
      showToast(`Confirmation sent to ${normalized}`);
      return {};
    }
    const accounts = readAccounts();
    if (accounts[normalized] && normalized !== currentEmail) {
      return { error: "That email is already registered to another account." };
    }
    if (currentEmail && accounts[currentEmail]) {
      const existing = accounts[currentEmail];
      delete accounts[currentEmail];
      accounts[normalized] = { ...existing, email: normalized };
      writeAccounts(accounts);
    } else if (currentUser) {
      accounts[normalized] = {
        email: normalized,
        password: "",
        profile: currentUser,
        customProducts: products.filter((p) => !SEED_PRODUCT_IDS.has(p.id)),
        customVideos: videos.filter((v) => !SEED_VIDEO_IDS.has(v.id)),
        customReviews: reviews.filter((r) => !SEED_REVIEW_IDS.has(r.id)),
        subscriptionOverrides,
        likedVideoIds,
        savedProductIds,
        followedProfileIds,
        reviewVotes,
      };
      writeAccounts(accounts);
    }
    setCurrentEmail(normalized);
    persist({ currentEmail: normalized });
    showToast(`Account email updated to ${normalized}`);
    return {};
  };

  const resetPassword: AtlasContextValue["resetPassword"] = async (
    currentPassword,
    newPassword
  ) => {
    if (!newPassword || newPassword.length < 6) {
      return { error: "New password must be at least 6 characters." };
    }
    const supabase = createClient();
    if (supabase) {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) return { error: error.message };
      showToast("Password updated successfully");
      return {};
    }
    if (!currentEmail) {
      return { error: "Please sign in or set an account email first." };
    }
    const accounts = readAccounts();
    const existing = accounts[currentEmail];
    if (existing && existing.password && existing.password !== currentPassword) {
      return { error: "Current password is incorrect." };
    }
    if (existing) {
      accounts[currentEmail] = { ...existing, password: newPassword };
      writeAccounts(accounts);
    }
    showToast("Password updated successfully");
    return {};
  };

  const toggleLike = (videoId: string) => {
    const isLiked = likedVideoIds.includes(videoId);
    const next = isLiked
      ? likedVideoIds.filter((id) => id !== videoId)
      : [...likedVideoIds, videoId];
    setLikedVideoIds(next);
    setVideos((prev) =>
      prev.map((v) =>
        v.id === videoId
          ? { ...v, likesCount: v.likesCount + (isLiked ? -1 : 1) }
          : v
      )
    );
    persist({ likedVideoIds: next });
  };

  const toggleSave = (productId: string) => {
    const isSaved = savedProductIds.includes(productId);
    const next = isSaved
      ? savedProductIds.filter((id) => id !== productId)
      : [...savedProductIds, productId];
    setSavedProductIds(next);
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? { ...p, savesCount: p.savesCount + (isSaved ? -1 : 1) }
          : p
      )
    );
    persist({ savedProductIds: next });
    const targetProd = products.find((p) => p.id === productId);
    if (!isSaved && targetProd) {
      pushNotification({
        kind: "saved_app",
        title: `Saved ${targetProd.name}`,
        message: `Instant updates enabled · Rank #${targetProd.rankPosition} · ${targetProd.ratingAvg.toFixed(1)} ★`,
        href: `/product/${targetProd.slug}`,
      });
    }
    showToast(isSaved ? "Removed from Saved" : "Saved to your PLAZZA collection");
  };

  const toggleFollow = (profileId: string) => {
    const isFollowing = followedProfileIds.includes(profileId);
    const next = isFollowing
      ? followedProfileIds.filter((id) => id !== profileId)
      : [...followedProfileIds, profileId];
    setFollowedProfileIds(next);
    setProfiles((prev) =>
      prev.map((pr) =>
        pr.id === profileId
          ? { ...pr, followersCount: pr.followersCount + (isFollowing ? -1 : 1) }
          : pr
      )
    );
    persist({ followedProfileIds: next });
    const target = profiles.find((p) => p.id === profileId);
    if (target) {
      showToast(isFollowing ? `Unfollowed ${target.displayName}` : `Following ${target.displayName}`);
    }
  };

  const addComment = (videoId: string, body: string) => {
    if (!body.trim()) return;
    const author = currentUser || SEED_PROFILES[6];
    const newComment: VideoComment = {
      id: `com-${Date.now()}`,
      videoId,
      userId: author.id,
      authorName: author.displayName,
      authorUsername: author.username,
      authorVerified: author.verified,
      body: body.trim(),
      likesCount: 1,
      createdAt: new Date().toISOString(),
    };
    setComments((prev) => [newComment, ...prev]);
    setVideos((prev) =>
      prev.map((v) =>
        v.id === videoId ? { ...v, commentsCount: v.commentsCount + 1 } : v
      )
    );
  };

  const addReview = (
    productId: string,
    rating: number,
    title: string,
    body: string
  ) => {
    const author = currentUser || SEED_PROFILES[6];
    const targetProduct = products.find((p) => p.id === productId);
    if (
      targetProduct &&
      (author.id === targetProduct.developerId ||
        author.username === targetProduct.developerUsername)
    ) {
      showToast("App owners cannot review their own app");
      return;
    }
    const alreadyReviewed = reviews.some(
      (r) => r.productId === productId && r.userId === author.id
    );
    if (alreadyReviewed) {
      showToast("You can only submit one review per app");
      return;
    }
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId,
      userId: author.id,
      authorName: author.displayName,
      authorUsername: author.username,
      authorVerified: author.verified,
      rating,
      title: title.trim(),
      body: body.trim(),
      helpfulCount: 0,
      notHelpfulCount: 0,
      createdAt: new Date().toISOString(),
    };
    const nextReviews = [newReview, ...reviews];
    setReviews(nextReviews);
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const total = p.ratingAvg * p.reviewCount + rating;
        const nextCount = p.reviewCount + 1;
        return {
          ...p,
          reviewCount: nextCount,
          ratingAvg: Number((total / nextCount).toFixed(2)),
        };
      })
    );
    persist({
      customReviews: nextReviews.filter((r) => !SEED_REVIEW_IDS.has(r.id)),
    });
    showToast("Review published to PLAZZA");
  };

  const voteReviewHelpful = (
    reviewId: string,
    vote: "helpful" | "not_helpful"
  ) => {
    const voter = currentUser || SEED_PROFILES[6];
    const targetReview = reviews.find((r) => r.id === reviewId);
    if (!targetReview) return;
    const targetProduct = products.find(
      (p) => p.id === targetReview.productId
    );
    if (
      targetProduct &&
      (voter.id === targetProduct.developerId ||
        voter.username === targetProduct.developerUsername)
    ) {
      showToast("App owners cannot vote on reviews for their own app");
      return;
    }

    const prevVote = reviewVotes[reviewId];
    const nextVotes = { ...reviewVotes };
    if (prevVote === vote) {
      delete nextVotes[reviewId];
    } else {
      nextVotes[reviewId] = vote;
    }
    setReviewVotes(nextVotes);
    persist({ reviewVotes: nextVotes });

    setReviews((prev) =>
      prev.map((r) => {
        if (r.id !== reviewId) return r;
        let helpful = r.helpfulCount;
        let notHelpful = r.notHelpfulCount ?? 0;

        if (prevVote === "helpful") helpful = Math.max(0, helpful - 1);
        if (prevVote === "not_helpful") notHelpful = Math.max(0, notHelpful - 1);

        if (prevVote !== vote) {
          if (vote === "helpful") helpful += 1;
          if (vote === "not_helpful") notHelpful += 1;
        }

        return {
          ...r,
          helpfulCount: helpful,
          notHelpfulCount: notHelpful,
        };
      })
    );
  };

  const submitProduct: AtlasContextValue["submitProduct"] = (data) => {
    const author = currentUser || SEED_PROFILES[6];
    const slug = data.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const initialSpend = data.monthlySpend ?? 0;
    const initialBillingDate = data.nextBillingDate || getDefaultNextBillingDate();
    const newProd: Product = {
      id: `prod-${Date.now()}`,
      slug: `${slug}-${Math.floor(Math.random() * 900 + 100)}`,
      name: data.name,
      tagline: data.tagline,
      description: data.description,
      type: data.type,
      category: data.category,
      logoBg: "bg-gradient-to-br from-amber-400 to-yellow-700",
      logoText: data.name.slice(0, 2).toUpperCase(),
      iconUrl: data.iconUrl,
      imageUrl: data.imageUrl,
      websiteUrl: data.websiteUrl,
      downloadUrl: data.downloadUrl,
      developerId: author.id,
      developerName: data.developerName || author.displayName,
      developerUsername: author.username,
      developerVerified: author.verified,
      ratingAvg: 5.0,
      reviewCount: 1,
      likesCount: 1,
      savesCount: 0,
      viewsCount: 120,
      growthRate: 100,
      rankPosition: data.rankPosition ?? products.length + 1,
      previousRank: null,
      isSponsored: data.isSponsored ?? initialSpend > 0,
      status: data.autoApprove ? "approved" : "pending",
      pricing: data.pricing || "Freemium",
      platforms: data.platforms.length ? data.platforms : ["Web"],
      accentColor: data.accentColor || "#1D4ED8",
      ctaText: data.ctaText,
      adFormat: data.adFormat || "combined",
      features: data.features,
      subscription: {
        monthlySpend: initialSpend,
        nextBillingDate: initialBillingDate,
      },
      createdAt: new Date().toISOString(),
    };
    const nextProducts = [newProd, ...products];
    setProducts(nextProducts);

    const includeTheatreVideo = (data.adFormat || "combined") !== "magazine";
    const newVid: VideoShowcase | null = includeTheatreVideo
      ? {
          id: `vid-${Date.now()}`,
          productId: newProd.id,
          creatorId: author.id,
          title: data.videoTitle || `Introducing ${data.name}`,
          caption: data.videoCaption || data.tagline,
          videoUrl: data.videoUrl,
          imageUrl: data.imageUrl,
          visualTheme: "neural",
          durationSeconds: 25,
          likesCount: 1,
          commentsCount: 0,
          sharesCount: 0,
          savesCount: 0,
          isSponsored: data.isSponsored ?? initialSpend > 0,
          feedTags: data.isSponsored ? ["Sponsored", "New"] : ["New"],
          createdAt: new Date().toISOString(),
        }
      : null;

    const nextVideos = newVid ? [newVid, ...videos] : videos;
    if (newVid) {
      setVideos(nextVideos);
    }
    persist({
      customProducts: nextProducts.filter((p) => !SEED_PRODUCT_IDS.has(p.id)),
      customVideos: nextVideos.filter((v) => !SEED_VIDEO_IDS.has(v.id)),
    });

    if (data.autoApprove) {
      const prevShared = readSharedTheatre();
      writeSharedTheatre({
        products: mergeById([newProd], prevShared.products),
        videos: newVid
          ? mergeById([newVid], prevShared.videos)
          : prevShared.videos,
      });
    }

    const supabase = createClient();
    if (supabase) {
      (async () => {
        try {
          let finalVideoUrl = newVid?.videoUrl ?? data.videoUrl;
          let finalImageUrl = newVid?.imageUrl ?? data.imageUrl;
          let finalIconUrl = newProd.iconUrl;

          if (data.mediaFile) {
            const ext = data.mediaFile.name.split(".").pop() || "mp4";
            const path = `media/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
            const { error: upErr } = await supabase.storage
              .from("theatre-media")
              .upload(path, data.mediaFile, { upsert: true });
            if (!upErr) {
              const { data: pub } = supabase.storage
                .from("theatre-media")
                .getPublicUrl(path);
              if (data.mediaFile.type.startsWith("video/")) {
                finalVideoUrl = pub.publicUrl;
              } else {
                finalImageUrl = pub.publicUrl;
              }
            }
          }

          if (data.bannerFile) {
            const ext = data.bannerFile.name.split(".").pop() || "png";
            const path = `banners/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
            const { error: banErr } = await supabase.storage
              .from("theatre-media")
              .upload(path, data.bannerFile, { upsert: true });
            if (!banErr) {
              const { data: pub } = supabase.storage
                .from("theatre-media")
                .getPublicUrl(path);
              finalImageUrl = pub.publicUrl;
            }
          }

          if (data.iconFile) {
            const ext = data.iconFile.name.split(".").pop() || "png";
            const path = `icons/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
            const { error: iconErr } = await supabase.storage
              .from("theatre-media")
              .upload(path, data.iconFile, { upsert: true });
            if (!iconErr) {
              const { data: pub } = supabase.storage
                .from("theatre-media")
                .getPublicUrl(path);
              finalIconUrl = pub.publicUrl;
            }
          }

          if (finalImageUrl !== newProd.imageUrl || finalIconUrl !== newProd.iconUrl) {
            setProducts((prev) =>
              prev.map((p) =>
                p.id === newProd.id
                  ? { ...p, imageUrl: finalImageUrl, iconUrl: finalIconUrl }
                  : p
              )
            );
          }

          const { data: insertedProd } = await supabase
            .from("products")
            .insert({
              slug: newProd.slug,
              name: newProd.name,
              tagline: newProd.tagline,
              description: newProd.description,
              type: newProd.type,
              category: newProd.category,
              icon_url: finalIconUrl,
              image_url: finalImageUrl,
              website_url: newProd.websiteUrl,
              download_url: newProd.downloadUrl,
              developer_id: author.id,
              developer_name: newProd.developerName,
              developer_username: newProd.developerUsername,
              rating_avg: newProd.ratingAvg,
              review_count: newProd.reviewCount,
              rank_position: newProd.rankPosition,
              is_sponsored: newProd.isSponsored,
              status: newProd.status,
              pricing: newProd.pricing,
              platforms: newProd.platforms,
              accent_color: newProd.accentColor,
              cta_text: newProd.ctaText,
              subscription: newProd.subscription,
            })
            .select()
            .single();

          if (insertedProd && newVid) {
            await supabase.from("videos").insert({
              product_id: insertedProd.id,
              creator_id: author.id,
              title: newVid.title,
              caption: newVid.caption,
              video_url: finalVideoUrl,
              image_url: finalImageUrl,
              visual_theme: newVid.visualTheme,
              duration_seconds: newVid.durationSeconds,
              is_sponsored: newVid.isSponsored,
              feed_tags: newVid.feedTags,
            });
          }
        } catch {
          // keep local state if Supabase write fails
        }
      })();
    }

    if (data.autoApprove) {
      const formData = new FormData();
      formData.append(
        "payload",
        JSON.stringify({ product: newProd, video: newVid })
      );
      if (data.mediaFile) {
        formData.append("media", data.mediaFile);
      }
      if (data.iconFile) {
        formData.append("icon", data.iconFile);
      }
      fetch("/api/theatre-ads", {
        method: "POST",
        body: formData,
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((resData) => {
          const savedAd = resData?.ad as
            | { product: Product; video: VideoShowcase }
            | undefined;
          if (!savedAd?.product || !savedAd?.video) return;
          const latestShared = readSharedTheatre();
          writeSharedTheatre({
            products: latestShared.products.map((p) =>
              p.id === savedAd.product.id ? savedAd.product : p
            ),
            videos: latestShared.videos.map((v) =>
              v.id === savedAd.video.id ? savedAd.video : v
            ),
          });
          setProducts((prev) =>
            prev.map((p) => (p.id === savedAd.product.id ? savedAd.product : p))
          );
          setVideos((prev) =>
            prev.map((v) => (v.id === savedAd.video.id ? savedAd.video : v))
          );
        })
        .catch(() => {
          // keep local optimistic state if offline
        });
    }

    pushNotification({
      kind: "owned_app",
      title: data.autoApprove
        ? `${data.name} is live on Theatre`
        : `${data.name} sent for admin approval`,
      message: `Payment completed (£${initialSpend.toLocaleString()}/mo) · Rank #${newProd.rankPosition} · Pending admin review`,
      href: data.autoApprove ? `/product/${newProd.slug}` : "/admin",
    });

    showToast(
      data.autoApprove
        ? `${data.name} published live to Theatre!`
        : `${data.name} payment completed — awaiting admin approval`
    );
    return newProd;
  };

  const updateProductSubscription: AtlasContextValue["updateProductSubscription"] = (
    productId,
    { nextBillingDate, monthlySpend }
  ) => {
    const target = products.find((p) => p.id === productId);
    if (!target) return;
    const currentSub: ProductSubscription = target.subscription || {
      monthlySpend: target.isSponsored ? 250 : 0,
      nextBillingDate: getDefaultNextBillingDate(),
    };
    const updatedSub: ProductSubscription = {
      ...currentSub,
      nextBillingDate,
      pendingMonthlySpend: monthlySpend,
      pendingBillingDate: nextBillingDate,
    };
    const nextOverrides = {
      ...subscriptionOverrides,
      [productId]: updatedSub,
    };
    setSubscriptionOverrides(nextOverrides);
    const nextProducts = products.map((p) =>
      p.id === productId ? { ...p, subscription: updatedSub } : p
    );
    setProducts(nextProducts);
    persist({
      subscriptionOverrides: nextOverrides,
      customProducts: nextProducts.filter((p) => !SEED_PRODUCT_IDS.has(p.id)),
    });
    pushNotification({
      kind: "billing",
      title: `Billing updated for ${target.name}`,
      message: `£${monthlySpend.toLocaleString()}/mo will be charged on ${nextBillingDate}.`,
      href: "/profile",
    });
    showToast(
      `Subscription updated: £${monthlySpend.toLocaleString()}/mo will be charged on ${nextBillingDate}`
    );
  };

  const moderateProduct = (productId: string, status: "approved" | "rejected") => {
    const target = products.find((p) => p.id === productId);
    const nextProducts = products.map((p) =>
      p.id === productId ? { ...p, status } : p
    );
    setProducts(nextProducts);
    persist({
      customProducts: nextProducts.filter((p) => !SEED_PRODUCT_IDS.has(p.id)),
    });

    if (target) {
      const supabase = createClient();
      if (supabase) {
        supabase
          .from("products")
          .update({ status })
          .eq("slug", target.slug)
          .then(() => {});
      }

      if (status === "approved") {
        const approvedProd: Product = { ...target, status: "approved" };
        const matchingVid = videos.find((v) => v.productId === target.id);
        const prevShared = readSharedTheatre();
        writeSharedTheatre({
          products: mergeById([approvedProd], prevShared.products),
          videos: matchingVid
            ? mergeById([matchingVid], prevShared.videos)
            : prevShared.videos,
        });
        if (matchingVid) {
          const formData = new FormData();
          formData.append(
            "payload",
            JSON.stringify({ product: approvedProd, video: matchingVid })
          );
          fetch("/api/theatre-ads", { method: "POST", body: formData }).catch(
            () => {}
          );
        }
      }

      pushNotification({
        kind: "owned_app",
        title:
          status === "approved"
            ? `${target.name} approved & live!`
            : `${target.name} was not approved`,
        message:
          status === "approved"
            ? "Your advertisement is now live across Theatre, Magazines & Rankings."
            : "Please review your advertisement details and resubmit.",
        href: status === "approved" ? `/product/${target.slug}` : "/advertise",
      });
    }

    showToast(
      `Advertisement ${status === "approved" ? "approved & published live" : "rejected"}`
    );
  };

  const createCampaign: AtlasContextValue["createCampaign"] = (data) => {
    const newCamp: SponsorshipCampaign = {
      id: `camp-${Date.now()}`,
      productName: data.productName,
      sponsorName: data.sponsorName,
      contactEmail: data.contactEmail,
      tier: data.tier,
      budgetUsd: data.budgetUsd,
      impressions: 0,
      clicks: 0,
      status: "pending",
      startDate: new Date().toISOString().slice(0, 10),
      endDate: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
    };
    setCampaigns((prev) => [newCamp, ...prev]);
    showToast("Sponsorship campaign submitted for activation");
  };

  const updateCampaignStatus = (
    campaignId: string,
    status: SponsorshipCampaign["status"]
  ) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === campaignId ? { ...c, status } : c))
    );
    showToast(`Campaign marked as ${status}`);
  };

  const donateToIdea = (ideaId: string, amountUsd: number) => {
    if (!Number.isFinite(amountUsd) || amountUsd <= 0) return;
    let targetTitle = "";
    let crossedGoal = false;
    setRaiseIdeas((prev) =>
      prev.map((idea) => {
        if (idea.id !== ideaId) return idea;
        targetTitle = idea.title;
        const wasBelow = idea.raisedUsd < idea.goalUsd;
        const nextRaised = idea.raisedUsd + amountUsd;
        if (wasBelow && nextRaised >= idea.goalUsd) crossedGoal = true;
        return {
          ...idea,
          raisedUsd: nextRaised,
          backersCount: idea.backersCount + 1,
        };
      })
    );
    showToast(
      crossedGoal
        ? `🎉 ${targetTitle} just reached 100% funded!`
        : `Backed ${targetTitle} with $${amountUsd.toLocaleString()}`
    );
  };

  const createRaiseIdea: AtlasContextValue["createRaiseIdea"] = (data) => {
    const author = currentUser || SEED_PROFILES[6];
    const slug = data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const newIdea: RaiseIdea = {
      id: `raise-${Date.now()}`,
      slug: `${slug}-${Math.floor(Math.random() * 900 + 100)}`,
      title: data.title,
      tagline: data.tagline,
      description: data.description,
      type: data.type,
      category: data.category,
      creatorName: author.displayName,
      creatorUsername: author.username,
      goalUsd: data.goalUsd,
      raisedUsd: 0,
      backersCount: 0,
      daysLeft: 30,
      accentColor: "#1D4ED8",
      createdAt: new Date().toISOString(),
    };
    setRaiseIdeas((prev) => [newIdea, ...prev]);
    showToast(`Launched raise for ${data.title}`);
  };

  const persistMagazines = (list: MagazineDesign[]) => {
    try {
      localStorage.setItem("plazza_magazine_designs_v1", JSON.stringify(list));
    } catch {
      // ignore quota errors
    }
  };

  const upsertMagazineDesign = async (
    design: MagazineDesign,
    targetStatus: "draft" | "published"
  ): Promise<MagazineDesign> => {
    const now = new Date().toISOString();
    const authorId = design.userId || currentUser?.id;
    const authorName =
      design.authorName || currentUser?.displayName || "PLAZZA Builder";
    const resolved: MagazineDesign = {
      ...design,
      userId: authorId,
      authorName,
      status: targetStatus,
      createdAt: design.createdAt || now,
      updatedAt: now,
    };

    setMagazineDesigns((prev) => {
      const next = [resolved, ...prev.filter((d) => d.id !== resolved.id)];
      persistMagazines(next);
      return next;
    });

    const supabase = createClient();
    if (supabase && authorId) {
      try {
        await supabase.from("magazine_designs").upsert(
          {
            id: resolved.id,
            user_id: authorId,
            author_name: authorName,
            title: resolved.title,
            subtitle: resolved.subtitle,
            category: resolved.category,
            product_type: resolved.productType,
            website_url: resolved.websiteUrl || null,
            background: resolved.background,
            elements: resolved.elements,
            status: targetStatus,
            views_count: resolved.viewsCount ?? 120,
            likes_count: resolved.likesCount ?? 12,
            saves_count: resolved.savesCount ?? 4,
            updated_at: now,
          },
          { onConflict: "id" }
        );
      } catch {
        // local state already saved
      }
    }

    return resolved;
  };

  const saveMagazineDesign = async (design: MagazineDesign) => {
    const saved = await upsertMagazineDesign(design, design.status === "published" ? "published" : "draft");
    showToast(`Saved "${saved.title}"`);
    return saved;
  };

  const publishMagazineDesign = async (design: MagazineDesign) => {
    const published = await upsertMagazineDesign(design, "published");
    pushNotification({
      kind: "owned_app",
      title: `${published.title} published to Magazines`,
      message: `Your custom magazine is now live on PLAZZA Magazines.`,
      href: "/magazines",
    });
    showToast(`Published "${published.title}" to PLAZZA Magazines!`);
    return published;
  };

  const deleteMagazineDesign = async (id: string) => {
    setMagazineDesigns((prev) => {
      const next = prev.filter((d) => d.id !== id);
      persistMagazines(next);
      return next;
    });
    const supabase = createClient();
    if (supabase) {
      try {
        await supabase.from("magazine_designs").delete().eq("id", id);
      } catch {
        // ignore
      }
    }
    showToast("Magazine design deleted");
  };

  const activeVideos = videos.filter(
    (v) =>
      SEED_VIDEO_IDS.has(v.id) ||
      v.isSponsored ||
      !v.createdAt ||
      Date.now() - new Date(v.createdAt).getTime() <= 180 * 24 * 60 * 60 * 1000
  );

  return (
    <AtlasContext.Provider
      value={{
        currentUser,
        currentEmail,
        isHydrated,
        isSupabaseLive,
        products,
        videos: activeVideos,
        profiles,
        reviews,
        comments,
        campaigns,
        raiseIdeas,
        likedVideoIds,
        savedProductIds,
        followedProfileIds,
        reviewVotes,
        notifications,
        unreadNotificationCount,
        markNotificationRead,
        markAllNotificationsRead,
        accessibility,
        updateAccessibility,
        resetAccessibility,
        toastMessage,
        theatreTheme,
        toggleTheatreTheme,
        showToast,
        signInDemo,
        signInWithEmail,
        signUpWithEmail,
        signInWithOAuth,
        signInWithMagicLink,
        sendPasswordReset,
        signOut,
        updateProfile,
        updateEmail,
        resetPassword,
        toggleLike,
        toggleSave,
        toggleFollow,
        addComment,
        addReview,
        voteReviewHelpful,
        submitProduct,
        updateProductSubscription,
        moderateProduct,
        createCampaign,
        updateCampaignStatus,
        donateToIdea,
        createRaiseIdea,
        magazineDesigns,
        saveMagazineDesign,
        publishMagazineDesign,
        deleteMagazineDesign,
      }}
    >
      {/* Color-blindness SVG filter definitions for optional accessibility modes */}
      <svg
        aria-hidden="true"
        className="sr-only w-0 h-0 absolute pointer-events-none"
      >
        <defs>
          <filter id="plazza-cb-protanopia">
            <feColorMatrix
              type="matrix"
              values="0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="plazza-cb-deuteranopia">
            <feColorMatrix
              type="matrix"
              values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="plazza-cb-tritanopia">
            <feColorMatrix
              type="matrix"
              values="0.95 0.05 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>
      {children}
    </AtlasContext.Provider>
  );
}

export function useAtlas() {
  const ctx = useContext(AtlasContext);
  if (!ctx) throw new Error("useAtlas must be used inside AtlasProvider");
  return ctx;
}
