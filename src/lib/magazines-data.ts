export type MagazineFilter =
  | "All"
  | "Apps"
  | "Websites"
  | "Featured"
  | "Trending"
  | "New"
  | "Most Viewed";

export interface MagazineSpread {
  id: string;
  slug: string;
  name: string;
  badgeLabel: "Featured" | "Sponsored" | "Trending" | "New";
  category: string;
  type: "app" | "website";
  tagline: string;
  description: string;
  rating: number;
  reviewsLabel: string;
  downloadsLabel: string;
  audienceTitle: string;
  audienceSub: string;
  features: string[];
  growthPct: number;
  viewsCount: number;
  viewsLabel: string;
  clicksLabel: string;
  savesLabel: string;
  isEditorsChoice?: boolean;
  isNew?: boolean;
  isTrending?: boolean;
  themeGradient: string;
  haloColor: string;
  sparkColor: string;
  mockupBg: string;
  mockupTitle: string;
  mockupSidebar: string[];
  mockupCards: { label: string; color: string }[];
  mockupRecent: { title: string; time: string; dot: string }[];
  phoneTagline: string;
}

export const MAGAZINE_SPREADS: MagazineSpread[] = [
  {
    id: "notion",
    slug: "notion",
    name: "Notion",
    badgeLabel: "Featured",
    category: "Productivity",
    type: "website",
    tagline:
      "The all-in-one workspace for notes, tasks, docs, projects and more.",
    description:
      "Plan, write, organise and collaborate in one powerful, flexible workspace. Trusted by millions of individuals and the world's leading companies.",
    rating: 4.8,
    reviewsLabel: "124,367 reviews",
    downloadsLabel: "10M+",
    audienceTitle: "Teams",
    audienceSub: "Individuals, teams & enterprises",
    features: ["Docs", "Tasks", "Projects", "Team", "Databases"],
    growthPct: 24,
    viewsCount: 248000,
    viewsLabel: "248K views",
    clicksLabel: "36K clicks",
    savesLabel: "12K saves",
    isEditorsChoice: true,
    isTrending: true,
    themeGradient:
      "from-[#050B16] via-[#0A182E] to-[#081224]",
    haloColor: "rgba(56, 189, 248, 0.42)",
    sparkColor: "#22C55E",
    mockupBg: "from-[#0F1B2E] to-[#091220]",
    mockupTitle: "My Workspace",
    mockupSidebar: ["Home", "Inbox", "Projects", "Tasks", "Calendar", "Team", "Settings"],
    mockupCards: [
      { label: "Projects", color: "bg-white/95 text-[#0F172A]" },
      { label: "Tasks", color: "bg-white/95 text-[#0F172A]" },
      { label: "Docs", color: "bg-white/95 text-[#0F172A]" },
      { label: "Team", color: "bg-white/95 text-[#0F172A]" },
    ],
    mockupRecent: [
      { title: "Product Roadmap", time: "2h ago", dot: "bg-sky-400" },
      { title: "Marketing Plan", time: "4h ago", dot: "bg-violet-400" },
      { title: "Team Sync", time: "Yesterday", dot: "bg-emerald-400" },
    ],
    phoneTagline: "Capture.\nOrganise.\nBuild.",
  },
  {
    id: "canva",
    slug: "canva",
    name: "Canva",
    badgeLabel: "Sponsored",
    category: "Design",
    type: "website",
    tagline:
      "Design anything. From social posts to presentations, all in one place.",
    description:
      "Create stunning graphics, decks, videos, and brand kits with drag-and-drop simplicity and Magic Studio AI tools built for teams.",
    rating: 4.7,
    reviewsLabel: "98,421 reviews",
    downloadsLabel: "100M+",
    audienceTitle: "For everyone",
    audienceSub: "Individuals, teams & businesses",
    features: ["Templates", "Magic Studio", "Brand Kit", "Video", "Print"],
    growthPct: 18,
    viewsCount: 192000,
    viewsLabel: "192K views",
    clicksLabel: "44K clicks",
    savesLabel: "19K saves",
    isTrending: true,
    themeGradient:
      "from-[#3B3CE8] via-[#6D28D9] to-[#7C3AED]",
    haloColor: "rgba(56, 189, 248, 0.45)",
    sparkColor: "#C084FC",
    mockupBg: "from-[#1E40AF] to-[#1D4ED8]",
    mockupTitle: "What will you design today?",
    mockupSidebar: ["Home", "Templates", "Projects", "Brand", "Apps", "Settings"],
    mockupCards: [
      { label: "Presentation", color: "bg-[#14B8A6] text-white" },
      { label: "Social Media", color: "bg-[#EC4899] text-white" },
      { label: "Video", color: "bg-[#6366F1] text-white" },
      { label: "Print", color: "bg-[#8B5CF6] text-white" },
    ],
    mockupRecent: [
      { title: "Launch Keynote Deck", time: "1h ago", dot: "bg-pink-400" },
      { title: "Q4 Social Campaign", time: "3h ago", dot: "bg-cyan-300" },
      { title: "Brand Guidelines", time: "Yesterday", dot: "bg-amber-300" },
    ],
    phoneTagline: "Create.\nPresent.\nPublish.",
  },
  {
    id: "chatgpt",
    slug: "chatgpt",
    name: "ChatGPT",
    badgeLabel: "Featured",
    category: "AI",
    type: "app",
    tagline:
      "Your intelligent assistant for writing, coding, voice, and instant research.",
    description:
      "Reason across text, code, images, and real-time voice conversations on desktop, web, and mobile with instant memory and custom GPTs.",
    rating: 4.9,
    reviewsLabel: "12.4M reviews",
    downloadsLabel: "250M+",
    audienceTitle: "Everyone",
    audienceSub: "Creators, developers & teams",
    features: ["Voice", "Canvas", "Deep Research", "Code", "Vision"],
    growthPct: 31,
    viewsCount: 412000,
    viewsLabel: "412K views",
    clicksLabel: "89K clicks",
    savesLabel: "34K saves",
    isEditorsChoice: true,
    isTrending: true,
    isNew: true,
    themeGradient:
      "from-[#041B1D] via-[#063237] to-[#0A192F]",
    haloColor: "rgba(16, 185, 129, 0.42)",
    sparkColor: "#34D399",
    mockupBg: "from-[#0B1F24] to-[#08151A]",
    mockupTitle: "New Conversation",
    mockupSidebar: ["Explore GPTs", "Canvas", "Library", "Projects", "Voice", "Settings"],
    mockupCards: [
      { label: "Analyze", color: "bg-emerald-500/20 text-emerald-200 border border-emerald-400/30" },
      { label: "Write Code", color: "bg-sky-500/20 text-sky-200 border border-sky-400/30" },
      { label: "Brainstorm", color: "bg-violet-500/20 text-violet-200 border border-violet-400/30" },
      { label: "Summarize", color: "bg-amber-500/20 text-amber-200 border border-amber-400/30" },
    ],
    mockupRecent: [
      { title: "Architecture Spec v3", time: "Just now", dot: "bg-emerald-400" },
      { title: "SQL Query Optimizer", time: "1h ago", dot: "bg-cyan-400" },
      { title: "Product Launch Brief", time: "Yesterday", dot: "bg-indigo-400" },
    ],
    phoneTagline: "Ask.\nReason.\nCreate.",
  },
  {
    id: "figma",
    slug: "figma",
    name: "Figma",
    badgeLabel: "New",
    category: "Design",
    type: "website",
    tagline:
      "Collaborative interface design, prototyping, and dev handoff in the browser.",
    description:
      "Design systems, variables, auto-layout, and multiplayer cursors built for modern product teams shipping at 120Hz.",
    rating: 4.7,
    reviewsLabel: "1.8M reviews",
    downloadsLabel: "25M+",
    audienceTitle: "Design Teams",
    audienceSub: "Designers, PMs & engineers",
    features: ["Multiplayer", "Dev Mode", "Variables", "Prototypes", "Slides"],
    growthPct: 22,
    viewsCount: 164000,
    viewsLabel: "164K views",
    clicksLabel: "29K clicks",
    savesLabel: "15K saves",
    isEditorsChoice: true,
    isNew: true,
    themeGradient:
      "from-[#120B24] via-[#1E133D] to-[#0F172A]",
    haloColor: "rgba(167, 139, 250, 0.42)",
    sparkColor: "#A78BFA",
    mockupBg: "from-[#1A1432] to-[#110D22]",
    mockupTitle: "Design System 2026",
    mockupSidebar: ["Drafts", "Components", "Tokens", "Prototypes", "Dev Mode", "Library"],
    mockupCards: [
      { label: "UI Kit", color: "bg-[#F24E1E]/20 text-orange-200 border border-orange-400/30" },
      { label: "Tokens", color: "bg-[#A259FF]/20 text-purple-200 border border-purple-400/30" },
      { label: "Flows", color: "bg-[#1ABCFE]/20 text-sky-200 border border-sky-400/30" },
      { label: "Specs", color: "bg-[#0ACF83]/20 text-emerald-200 border border-emerald-400/30" },
    ],
    mockupRecent: [
      { title: "PLAZZA Mobile V4", time: "25m ago", dot: "bg-pink-400" },
      { title: "Glass Button Tokens", time: "2h ago", dot: "bg-sky-400" },
      { title: "Checkout Flow", time: "Yesterday", dot: "bg-emerald-400" },
    ],
    phoneTagline: "Design.\nPrototype.\nShip.",
  },
];
