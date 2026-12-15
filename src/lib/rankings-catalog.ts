export interface RankedEntry {
  rank: number;
  name: string;
  slug: string;
  category: string;
  type: "app" | "website";
  rating: number;
  reviewsLabel: string;
  reviewCount: number;
  growthPct: number;
  sparkColor: string;
  badgeBg: string;
  iconKey: string;
  isNew?: boolean;
}

const RAW_100: [
  string, // name
  string, // category
  "app" | "website",
  number, // rating
  string, // reviewsLabel
  number, // reviewCount
  number, // growthPct
  string, // sparkColor
  string, // badgeBg
  string, // iconKey
  boolean? // isNew
][] = [
  ["ChatGPT", "AI", "app", 4.9, "12.4M reviews", 12400000, 6.4, "#1D4ED8", "bg-white", "chatgpt"],
  ["YouTube", "Entertainment", "website", 4.8, "84.1M reviews", 84100000, 2.8, "#EA4335", "bg-[#FF0000]", "youtube"],
  ["Spotify", "Music", "app", 4.8, "34.7M reviews", 34700000, 3.1, "#1DB954", "bg-[#1ED760]", "spotify"],
  ["Notion", "Productivity", "website", 4.7, "2.4M reviews", 2400000, 3.6, "#D946EF", "bg-white border border-[#E2E8F0]", "notion"],
  ["Canva", "Design", "website", 4.7, "8.9M reviews", 8900000, 2.4, "#EC4899", "bg-gradient-to-br from-[#00C4CC] via-[#5A4FF3] to-[#7D2AE8]", "canva"],
  ["Duolingo", "Education", "app", 4.6, "19.2M reviews", 19200000, 4.1, "#22C55E", "bg-[#58CC02]", "duolingo"],
  ["Google Drive", "Productivity", "website", 4.6, "14.8M reviews", 14800000, 1.8, "#22C55E", "bg-white border border-[#E2E8F0]", "gdrive"],
  ["Discord", "Social", "app", 4.6, "11.5M reviews", 11500000, 2.1, "#6366F1", "bg-[#5865F2]", "discord"],
  ["TikTok", "Entertainment", "app", 4.5, "62.3M reviews", 62300000, 1.4, "#EC4899", "bg-[#0F0F13]", "tiktok"],
  ["Instagram", "Social", "app", 4.5, "91.0M reviews", 91000000, 0.9, "#EC4899", "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]", "instagram"],
  ["CapCut", "Video", "app", 4.6, "9.4M reviews", 9400000, 5.2, "#6366F1", "bg-white border border-[#E2E8F0]", "capcut", true],
  ["WhatsApp", "Communication", "app", 4.6, "112M reviews", 112000000, 1.0, "#22C55E", "bg-[#25D366]", "whatsapp"],
  ["Netflix", "Entertainment", "website", 4.6, "24.1M reviews", 24100000, 0.6, "#F43F5E", "bg-[#0B0B0D]", "netflix"],
  ["Figma", "Design", "website", 4.7, "1.8M reviews", 1800000, 4.8, "#8B5CF6", "bg-[#1E1E1E]", "figma", true],
  ["Microsoft 365", "Productivity", "website", 4.6, "7.3M reviews", 7300000, 2.2, "#6366F1", "bg-white border border-[#E2E8F0]", "m365"],
  ["Steam", "Games", "app", 4.7, "15.6M reviews", 15600000, 3.9, "#22C55E", "bg-gradient-to-b from-[#111D2E] to-[#1B4B7A]", "steam"],
  ["Reddit", "Social", "website", 4.5, "6.4M reviews", 6400000, 1.5, "#F97316", "bg-[#FF4500]", "reddit"],
  ["X", "Social", "website", 4.4, "21.8M reviews", 21800000, 0.8, "#22C55E", "bg-[#0F0F13]", "x"],
  ["Claude", "AI", "website", 4.9, "2.1M reviews", 2100000, 9.4, "#F97316", "bg-[#D97757]", "CL", true],
  ["Perplexity", "AI", "app", 4.8, "1.6M reviews", 1600000, 8.7, "#06B6D4", "bg-[#111827]", "PX", true],
  ["Cursor", "Developer Tools", "app", 4.9, "420k reviews", 420000, 11.2, "#6366F1", "bg-[#0F172A]", "CU", true],
  ["GitHub", "Developer Tools", "website", 4.8, "5.2M reviews", 5200000, 3.4, "#22C55E", "bg-[#18181B]", "GH"],
  ["Linear", "Productivity", "website", 4.9, "310k reviews", 310000, 7.6, "#6366F1", "bg-[#5E6AD2]", "LN", true],
  ["Vercel", "Developer Tools", "website", 4.8, "490k reviews", 490000, 6.2, "#0F172A", "bg-[#09090B]", "▲"],
  ["Slack", "Business", "app", 4.5, "4.9M reviews", 4900000, 1.9, "#EC4899", "bg-[#4A154B]", "SL"],
  ["Zoom", "Communication", "app", 4.5, "8.2M reviews", 8200000, 1.3, "#2563EB", "bg-[#2D8CFF]", "ZM"],
  ["Google Maps", "Navigation", "app", 4.7, "38.5M reviews", 38500000, 1.7, "#22C55E", "bg-[#1D4ED8]", "GM"],
  ["Gmail", "Communication", "website", 4.6, "29.4M reviews", 29400000, 1.1, "#EA4335", "bg-[#EA4335]", "M"],
  ["Google Chrome", "Utilities", "app", 4.6, "44.0M reviews", 44000000, 1.2, "#4285F4", "bg-[#4285F4]", "GC"],
  ["Uber", "Travel", "app", 4.6, "26.3M reviews", 26300000, 2.3, "#0F172A", "bg-[#09090B]", "UB"],
  ["Airbnb", "Travel", "website", 4.7, "11.9M reviews", 11900000, 2.9, "#F43F5E", "bg-[#FF385C]", "AB"],
  ["Amazon", "Shopping", "website", 4.6, "58.2M reviews", 58200000, 1.5, "#F97316", "bg-[#232F3E]", "AZ"],
  ["Shopify", "Business", "website", 4.7, "3.4M reviews", 3400000, 4.3, "#22C55E", "bg-[#95BF47]", "SH"],
  ["Stripe", "Finance", "website", 4.8, "1.9M reviews", 1900000, 4.7, "#6366F1", "bg-[#635BFF]", "ST"],
  ["Revolut", "Finance", "app", 4.8, "6.7M reviews", 6700000, 5.8, "#0F172A", "bg-[#191C1F]", "R"],
  ["Wise", "Finance", "app", 4.8, "3.1M reviews", 3100000, 4.9, "#22C55E", "bg-[#9FE870]", "W"],
  ["Coinbase", "Finance", "app", 4.5, "4.2M reviews", 4200000, 3.8, "#2563EB", "bg-[#0052FF]", "CB"],
  ["Robinhood", "Finance", "app", 4.4, "4.8M reviews", 4800000, 2.7, "#22C55E", "bg-[#00C805]", "RH"],
  ["PayPal", "Finance", "website", 4.5, "31.2M reviews", 31200000, 1.2, "#2563EB", "bg-[#003087]", "PP"],
  ["Cash App", "Finance", "app", 4.7, "9.1M reviews", 9100000, 3.2, "#22C55E", "bg-[#00D632]", "$"],
  ["Pinterest", "Design", "website", 4.6, "18.4M reviews", 18400000, 2.1, "#E11D48", "bg-[#E60023]", "P"],
  ["Snapchat", "Social", "app", 4.4, "35.6M reviews", 35600000, 1.1, "#EAB308", "bg-[#FFFC00]", "SC"],
  ["Telegram", "Communication", "app", 4.7, "22.5M reviews", 22500000, 3.5, "#0EA5E9", "bg-[#26A5E4]", "TG"],
  ["Signal", "Communication", "app", 4.8, "2.8M reviews", 2800000, 2.6, "#3B82F6", "bg-[#3A76F0]", "SG"],
  ["LinkedIn", "Business", "website", 4.5, "13.7M reviews", 13700000, 2.0, "#0A66C2", "bg-[#0A66C2]", "in"],
  ["Twitch", "Entertainment", "website", 4.5, "9.8M reviews", 9800000, 1.8, "#8B5CF6", "bg-[#9146FF]", "TW"],
  ["Roblox", "Games", "app", 4.5, "41.2M reviews", 41200000, 3.3, "#0F172A", "bg-[#111827]", "RB"],
  ["Minecraft", "Games", "app", 4.8, "18.9M reviews", 18900000, 2.4, "#22C55E", "bg-[#3C8527]", "MC"],
  ["Epic Games", "Games", "app", 4.5, "5.4M reviews", 5400000, 2.5, "#0F172A", "bg-[#18181B]", "EG"],
  ["Brawl Stars", "Games", "app", 4.7, "28.4M reviews", 28400000, 4.4, "#F59E0B", "bg-[#F59E0B]", "BS"],
  ["Clash Royale", "Games", "app", 4.6, "36.1M reviews", 36100000, 2.1, "#2563EB", "bg-[#1D4ED8]", "CR"],
  ["Chess.com", "Games", "website", 4.8, "4.7M reviews", 4700000, 4.6, "#22C55E", "bg-[#769656]", "CH"],
  ["Strava", "Health", "app", 4.7, "3.9M reviews", 3900000, 3.9, "#F97316", "bg-[#FC4C02]", "SV"],
  ["MyFitnessPal", "Health", "app", 4.6, "4.4M reviews", 4400000, 1.9, "#2563EB", "bg-[#0066EE]", "MF"],
  ["Headspace", "Health", "app", 4.8, "2.1M reviews", 2100000, 2.2, "#F97316", "bg-[#F47D31]", "HS"],
  ["Calm", "Health", "app", 4.8, "2.7M reviews", 2700000, 2.4, "#3B82F6", "bg-[#2C73D2]", "CM"],
  ["Kindle", "Education", "app", 4.7, "5.9M reviews", 5900000, 1.4, "#0EA5E9", "bg-[#1B365D]", "KN"],
  ["Audible", "Entertainment", "app", 4.8, "6.1M reviews", 6100000, 2.3, "#F97316", "bg-[#F7991C]", "AU"],
  ["Apple Music", "Music", "app", 4.7, "11.2M reviews", 11200000, 1.9, "#F43F5E", "bg-[#FA243C]", "AM"],
  ["SoundCloud", "Music", "website", 4.6, "7.8M reviews", 7800000, 1.6, "#F97316", "bg-[#FF5500]", "SC"],
  ["Shazam", "Music", "app", 4.8, "8.3M reviews", 8300000, 1.7, "#0EA5E9", "bg-[#0088FF]", "SZ"],
  ["Midjourney", "AI", "website", 4.8, "1.1M reviews", 1100000, 6.8, "#6366F1", "bg-[#111827]", "MJ", true],
  ["Runway", "AI", "website", 4.7, "540k reviews", 540000, 7.9, "#8B5CF6", "bg-[#18181B]", "RW", true],
  ["ElevenLabs", "AI", "website", 4.8, "620k reviews", 620000, 8.5, "#0F172A", "bg-[#09090B]", "XI", true],
  ["Suno", "AI", "website", 4.7, "480k reviews", 480000, 9.1, "#EC4899", "bg-[#1E1B4B]", "SN", true],
  ["Framer", "Design", "website", 4.8, "390k reviews", 390000, 6.4, "#0EA5E9", "bg-[#0055FF]", "FR", true],
  ["Webflow", "Design", "website", 4.7, "680k reviews", 680000, 4.1, "#2563EB", "bg-[#146EF5]", "WF"],
  ["Adobe Lightroom", "Design", "app", 4.7, "3.2M reviews", 3200000, 2.2, "#38BDF8", "bg-[#001E36]", "Lr"],
  ["Photoshop", "Design", "app", 4.7, "4.5M reviews", 4500000, 2.0, "#38BDF8", "bg-[#001E36]", "Ps"],
  ["Blender", "Design", "app", 4.9, "940k reviews", 940000, 3.8, "#F97316", "bg-[#EA7600]", "BL"],
  ["OBS Studio", "Video", "app", 4.8, "1.3M reviews", 1300000, 3.1, "#0F172A", "bg-[#18181B]", "OB"],
  ["Loom", "Video", "website", 4.7, "890k reviews", 890000, 3.5, "#6366F1", "bg-[#625DF5]", "LM"],
  ["Supabase", "Developer Tools", "website", 4.9, "410k reviews", 410000, 8.2, "#22C55E", "bg-[#1C1C1C]", "SB", true],
  ["Cloudflare", "Developer Tools", "website", 4.8, "760k reviews", 760000, 5.4, "#F97316", "bg-[#F38020]", "CF"],
  ["Raycast", "Productivity", "app", 4.9, "290k reviews", 290000, 7.3, "#F43F5E", "bg-[#FF6363]", "RC", true],
  ["Arc Browser", "Utilities", "app", 4.7, "510k reviews", 510000, 6.1, "#EC4899", "bg-[#4F46E5]", "AR", true],
  ["Brave", "Utilities", "app", 4.7, "2.9M reviews", 2900000, 3.4, "#F97316", "bg-[#FB542B]", "BR"],
  ["1Password", "Utilities", "app", 4.8, "1.5M reviews", 1500000, 2.5, "#2563EB", "bg-[#0094F5]", "1P"],
  ["Bitwarden", "Utilities", "app", 4.8, "880k reviews", 880000, 4.2, "#2563EB", "bg-[#175DDC]", "BW"],
  ["Proton Mail", "Communication", "website", 4.7, "1.2M reviews", 1200000, 3.7, "#8B5CF6", "bg-[#6D4AFF]", "PM"],
  ["Obsidian", "Productivity", "app", 4.9, "740k reviews", 740000, 5.6, "#8B5CF6", "bg-[#483699]", "OB"],
  ["Todoist", "Productivity", "app", 4.7, "1.9M reviews", 1900000, 2.3, "#EA4335", "bg-[#E44332]", "TD"],
  ["Trello", "Productivity", "website", 4.5, "2.2M reviews", 2200000, 1.4, "#2563EB", "bg-[#0079BF]", "TR"],
  ["Asana", "Business", "website", 4.5, "1.6M reviews", 1600000, 2.0, "#F43F5E", "bg-[#F06A6A]", "AS"],
  ["Monday.com", "Business", "website", 4.6, "1.8M reviews", 1800000, 2.8, "#EC4899", "bg-[#FF3D57]", "MN"],
  ["Airtable", "Business", "website", 4.7, "950k reviews", 950000, 3.1, "#F59E0B", "bg-[#18BFFF]", "AT"],
  ["Miro", "Design", "website", 4.7, "1.3M reviews", 1300000, 3.0, "#EAB308", "bg-[#FFD02F]", "MR"],
  ["Calendly", "Business", "website", 4.7, "1.1M reviews", 1100000, 2.4, "#2563EB", "bg-[#006BFF]", "CL"],
  ["Grammarly", "Productivity", "website", 4.6, "3.8M reviews", 3800000, 2.6, "#22C55E", "bg-[#15C39A]", "GR"],
  ["DeepL", "AI", "website", 4.8, "1.4M reviews", 1400000, 4.5, "#0F172A", "bg-[#0F2B46]", "DL"],
  ["Coursera", "Education", "website", 4.7, "2.5M reviews", 2500000, 2.8, "#2563EB", "bg-[#0056D2]", "CS"],
  ["Khan Academy", "Education", "website", 4.9, "3.6M reviews", 3600000, 2.1, "#22C55E", "bg-[#14BF96]", "KA"],
  ["Quizlet", "Education", "app", 4.7, "4.1M reviews", 4100000, 1.8, "#6366F1", "bg-[#4255FF]", "QZ"],
  ["Wikipedia", "Education", "website", 4.8, "14.2M reviews", 14200000, 1.3, "#64748B", "bg-[#334155]", "W"],
  ["Substack", "Media", "website", 4.7, "920k reviews", 920000, 5.1, "#F97316", "bg-[#FF6719]", "SS"],
  ["Medium", "Media", "website", 4.5, "3.1M reviews", 3100000, 1.5, "#0F172A", "bg-[#111827]", "MD"],
  ["Goodreads", "Entertainment", "website", 4.4, "4.6M reviews", 4600000, 1.1, "#D97706", "bg-[#553B08]", "GR"],
  ["TradingView", "Finance", "website", 4.8, "2.3M reviews", 2300000, 4.9, "#2563EB", "bg-[#131722]", "TV"],
  ["Dropbox", "Productivity", "website", 4.5, "5.7M reviews", 5700000, 1.2, "#2563EB", "bg-[#0061FF]", "DB"],
  ["VLC", "Utilities", "app", 4.8, "6.9M reviews", 6900000, 1.4, "#F97316", "bg-[#FF8800]", "VL"],
];

export const RANKED_CATALOG: RankedEntry[] = RAW_100.map((row, index) => ({
  rank: index + 1,
  name: row[0],
  slug: row[0]
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, ""),
  category: row[1],
  type: row[2],
  rating: row[3],
  reviewsLabel: row[4],
  reviewCount: row[5],
  growthPct: row[6],
  sparkColor: row[7],
  badgeBg: row[8],
  iconKey: row[9],
  isNew: row[10],
}));
