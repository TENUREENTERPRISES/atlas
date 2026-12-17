export type ProductType = "app" | "website";

export type Category =
  | "All"
  | "AI"
  | "Finance"
  | "Design"
  | "Productivity"
  | "Education"
  | "Games"
  | "Business"
  | "Developer Tools";

export type FeedTab = "For You" | "Following" | "Trending" | "New";

export type RankingListType =
  | "top-apps"
  | "top-websites"
  | "highest-rated"
  | "fastest-growing"
  | "new-rising"
  | "categories";

export type UserRole = "user" | "developer" | "admin";

export interface Profile {
  id: string;
  username: string;
  displayName: string;
  avatarColor: string;
  avatarInitials: string;
  bio: string;
  role: UserRole;
  verified: boolean;
  followersCount: number;
  followingCount: number;
  location?: string;
  previousJobs?: { appName: string; role: string; summary: string }[];
  savedGames?: { name: string; genre: string; platform: string }[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  type: ProductType;
  category: Exclude<Category, "All">;
  logoBg: string;
  logoText: string;
  iconUrl?: string;
  imageUrl?: string;
  websiteUrl: string;
  downloadUrl?: string;
  developerId: string;
  developerName: string;
  developerUsername: string;
  developerVerified: boolean;
  ratingAvg: number;
  reviewCount: number;
  likesCount: number;
  savesCount: number;
  viewsCount: number;
  growthRate: number; // 30d % growth
  rankPosition: number;
  previousRank: number | null; // null = NEW
  isSponsored: boolean;
  sponsorTier?: "spotlight" | "category" | "global";
  status: "pending" | "approved" | "rejected";
  pricing: string;
  platforms: string[];
  accentColor: string;
  ctaText?: string;
  adFormat?: "video" | "magazine" | "combined";
  features?: string[];
  subscription?: ProductSubscription;
  createdAt: string;
}

export interface ProductSubscription {
  monthlySpend: number;
  nextBillingDate: string;
  pendingMonthlySpend?: number;
  pendingBillingDate?: string;
  lastBilledDate?: string;
}

export interface VideoShowcase {
  id: string;
  productId: string;
  creatorId: string;
  title: string;
  caption: string;
  videoUrl?: string; // optional real MP4/WebM URL
  imageUrl?: string; // optional banner image URL
  visualTheme: "neural" | "fintech" | "spatial" | "terminal" | "editorial" | "gaming" | "commerce" | "academy";
  durationSeconds: number;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  savesCount: number;
  isSponsored: boolean;
  feedTags: FeedTab[];
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  authorName: string;
  authorUsername: string;
  authorVerified: boolean;
  rating: number;
  title: string;
  body: string;
  helpfulCount: number;
  notHelpfulCount?: number;
  createdAt: string;
}

export interface VideoComment {
  id: string;
  videoId: string;
  userId: string;
  authorName: string;
  authorUsername: string;
  authorVerified: boolean;
  body: string;
  likesCount: number;
  createdAt: string;
}

export interface RaiseIdea {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  type: ProductType;
  category: Exclude<Category, "All">;
  creatorName: string;
  creatorUsername: string;
  goalUsd: number;
  raisedUsd: number;
  backersCount: number;
  daysLeft: number;
  accentColor: string;
  createdAt: string;
}

export interface SponsorshipCampaign {
  id: string;
  productName: string;
  sponsorName: string;
  contactEmail: string;
  tier: "spotlight" | "category" | "global";
  budgetUsd: number;
  impressions: number;
  clicks: number;
  status: "pending" | "active" | "completed" | "paused";
  startDate: string;
  endDate: string;
}

export interface MagazineCanvasElement {
  id: string;
  kind: "text" | "image" | "button" | "shape";
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  zIndex: number;
  opacity?: number;
  text?: string;
  fontSize?: number;
  fontWeight?: "normal" | "semibold" | "bold" | "extrabold";
  color?: string;
  align?: "left" | "center" | "right";
  src?: string;
  objectFit?: "cover" | "contain";
  borderRadius?: number;
  href?: string;
  bgColor?: string;
  textColor?: string;
  shapeType?: "rect" | "rounded" | "circle" | "pill";
  fillColor?: string;
  borderColor?: string;
  borderWidth?: number;
}

export interface MagazineDesign {
  id: string;
  userId?: string;
  authorName?: string;
  title: string;
  subtitle: string;
  category: Exclude<Category, "All">;
  productType: ProductType;
  websiteUrl?: string;
  background: {
    type: "gradient" | "solid" | "image";
    value: string;
  };
  elements: MagazineCanvasElement[];
  status: "draft" | "published";
  viewsCount?: number;
  likesCount?: number;
  savesCount?: number;
  createdAt: string;
  updatedAt: string;
}
