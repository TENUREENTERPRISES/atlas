export type LaunchFilter =
  | "All"
  | "Today"
  | "This Week"
  | "Coming Soon"
  | "Just Launched"
  | "Most Anticipated"
  | "Rising";

export type LaunchIconKey =
  | "flowspace"
  | "notely"
  | "vanta"
  | "cartel"
  | "atlas"
  | "peak"
  | "relay"
  | "renderly"
  | "nexis"
  | "orbit"
  | "layer"
  | "studioplus"
  | "pulse"
  | "frame"
  | "glide";

export interface LaunchItem {
  id: string;
  name: string;
  category: string;
  verified?: boolean;
  iconKey: LaunchIconKey;
  anticipatedK: number; // e.g. 24.9 -> "24.9k"
  scheduleLabel: string; // e.g. "Today, 17:00", "Fri 17 Dec"
  growthPct?: number; // e.g. 42 -> "+42%"
  section: "today" | "week" | "rising";
  status: "upcoming" | "live" | "soon";
  tagline: string;
  maker: string;
  website: string;
  podiumRank?: 1 | 2 | 3;
}

export const LAUNCHPAD_FILTERS: LaunchFilter[] = [
  "All",
  "Today",
  "This Week",
  "Coming Soon",
  "Just Launched",
  "Most Anticipated",
  "Rising",
];

export const TOP_3_ANTICIPATED: LaunchItem[] = [
  {
    id: "top-flowspace",
    name: "Flowspace",
    category: "Productivity",
    verified: true,
    iconKey: "flowspace",
    anticipatedK: 24.9,
    scheduleLabel: "Today, 17:00",
    growthPct: 22,
    section: "today",
    status: "upcoming",
    tagline:
      "Spatial focus canvas that unifies tasks, deep-work timers, and ambient team presence.",
    maker: "@flowspace_hq",
    website: "https://flowspace.app",
    podiumRank: 1,
  },
  {
    id: "top-notely",
    name: "Notely 2.0",
    category: "Productivity",
    verified: true,
    iconKey: "notely",
    anticipatedK: 18.4,
    scheduleLabel: "Fri 17 Dec",
    growthPct: 24,
    section: "week",
    status: "upcoming",
    tagline:
      "Local-first markdown workspace with instant bi-directional sync and AI meeting briefs.",
    maker: "@notelylabs",
    website: "https://notely.so",
    podiumRank: 2,
  },
  {
    id: "top-vanta",
    name: "Vanta AI",
    category: "AI Tools",
    verified: true,
    iconKey: "vanta",
    anticipatedK: 16.9,
    scheduleLabel: "In 3 days",
    growthPct: 47,
    section: "week",
    status: "upcoming",
    tagline:
      "Autonomous workflow copilot that connects your codebase, docs, and customer signals.",
    maker: "@vanta_ai",
    website: "https://vanta.ai",
    podiumRank: 3,
  },
];

export const LAUNCHING_TODAY: LaunchItem[] = [
  {
    id: "today-flowspace",
    name: "Flowspace",
    category: "Productivity",
    verified: true,
    iconKey: "flowspace",
    anticipatedK: 24.9,
    scheduleLabel: "Today, 17:00",
    growthPct: 22,
    section: "today",
    status: "live",
    tagline:
      "Spatial focus canvas that unifies tasks, deep-work timers, and ambient team presence.",
    maker: "@flowspace_hq",
    website: "https://flowspace.app",
  },
  {
    id: "today-cartel",
    name: "Cartel",
    category: "E-commerce",
    verified: true,
    iconKey: "cartel",
    anticipatedK: 11.3,
    scheduleLabel: "Today, 23:30",
    growthPct: 42,
    section: "today",
    status: "upcoming",
    tagline:
      "Headless storefront builder with 60fps checkout and real-time inventory routing.",
    maker: "@cartel_commerce",
    website: "https://cartel.shop",
  },
  {
    id: "today-atlas",
    name: "Atlas",
    category: "Web Browser",
    verified: true,
    iconKey: "atlas",
    anticipatedK: 9.8,
    scheduleLabel: "Today, 20:00",
    section: "today",
    status: "live",
    tagline:
      "GPU-accelerated spatial browser with built-in split workspaces and zero-bloat tabs.",
    maker: "@atlasbrowser",
    website: "https://atlasbrowser.com",
  },
  {
    id: "today-peak",
    name: "Peak",
    category: "Productivity",
    verified: true,
    iconKey: "peak",
    anticipatedK: 8.1,
    scheduleLabel: "Today, 21:00",
    section: "today",
    status: "upcoming",
    tagline:
      "High-velocity sprint planner and daily intention tracker for lean product teams.",
    maker: "@peak_app",
    website: "https://peak.so",
  },
  {
    id: "today-relay",
    name: "Relay",
    category: "Utilities",
    verified: true,
    iconKey: "relay",
    anticipatedK: 7.6,
    scheduleLabel: "Today, 19:30",
    growthPct: 28,
    section: "today",
    status: "live",
    tagline:
      "Instant webhook inspector, tunnel proxy, and edge request debugger for macOS.",
    maker: "@relay_dev",
    website: "https://relay.sh",
  },
  {
    id: "today-renderly",
    name: "Renderly",
    category: "Design",
    verified: true,
    iconKey: "renderly",
    anticipatedK: 6.9,
    scheduleLabel: "Today, 22:00",
    growthPct: 26,
    section: "today",
    status: "upcoming",
    tagline:
      "Real-time 3D product mockups and interactive shaders directly in your browser.",
    maker: "@renderly3d",
    website: "https://renderly.io",
  },
];

export const LAUNCHING_THIS_WEEK: LaunchItem[] = [
  {
    id: "week-notely",
    name: "Notely 2.0",
    category: "Productivity",
    verified: true,
    iconKey: "notely",
    anticipatedK: 18.4,
    scheduleLabel: "Fri 17 Dec",
    growthPct: 24,
    section: "week",
    status: "upcoming",
    tagline:
      "Local-first markdown workspace with instant bi-directional sync and AI meeting briefs.",
    maker: "@notelylabs",
    website: "https://notely.so",
  },
  {
    id: "week-vanta",
    name: "Vanta AI",
    category: "AI Tools",
    verified: true,
    iconKey: "vanta",
    anticipatedK: 16.9,
    scheduleLabel: "In 3 days",
    growthPct: 47,
    section: "week",
    status: "upcoming",
    tagline:
      "Autonomous workflow copilot that connects your codebase, docs, and customer signals.",
    maker: "@vanta_ai",
    website: "https://vanta.ai",
  },
  {
    id: "week-cartel",
    name: "Cartel",
    category: "E-commerce",
    verified: true,
    iconKey: "cartel",
    anticipatedK: 11.3,
    scheduleLabel: "In 6 days",
    growthPct: 42,
    section: "week",
    status: "soon",
    tagline:
      "Headless storefront builder with 60fps checkout and real-time inventory routing.",
    maker: "@cartel_commerce",
    website: "https://cartel.shop",
  },
  {
    id: "week-renderly",
    name: "Renderly",
    category: "Design",
    verified: true,
    iconKey: "renderly",
    anticipatedK: 7.9,
    scheduleLabel: "Sun 21 Dec",
    growthPct: 26,
    section: "week",
    status: "upcoming",
    tagline:
      "Real-time 3D product mockups and interactive shaders directly in your browser.",
    maker: "@renderly3d",
    website: "https://renderly.io",
  },
  {
    id: "week-peak",
    name: "Peak",
    category: "Productivity",
    verified: true,
    iconKey: "peak",
    anticipatedK: 6.4,
    scheduleLabel: "Sun 22 Dec",
    section: "week",
    status: "upcoming",
    tagline:
      "High-velocity sprint planner and daily intention tracker for lean product teams.",
    maker: "@peak_app",
    website: "https://peak.so",
  },
  {
    id: "week-nexis",
    name: "Nexis",
    category: "Dev Tools",
    verified: true,
    iconKey: "nexis",
    anticipatedK: 5.8,
    scheduleLabel: "Mon 23 Dec",
    section: "week",
    status: "soon",
    tagline:
      "Zero-config distributed CI/CD runner with sub-second edge cache hydration.",
    maker: "@nexis_cloud",
    website: "https://nexis.dev",
  },
  {
    id: "week-orbit",
    name: "Orbit",
    category: "AI Tools",
    iconKey: "orbit",
    anticipatedK: 5.6,
    scheduleLabel: "Tue 24 Dec",
    section: "week",
    status: "soon",
    tagline:
      "Automated research agents that monitor competitors, changelogs, and market shifts.",
    maker: "@orbit_hq",
    website: "https://orbit.so",
  },
  {
    id: "week-layer",
    name: "Layer",
    category: "Design",
    iconKey: "layer",
    anticipatedK: 5.1,
    scheduleLabel: "Tue 24 Dec",
    section: "week",
    status: "soon",
    tagline:
      "Vector-to-React design token compiler with live Figma branch previews.",
    maker: "@layerdesign",
    website: "https://layer.build",
  },
  {
    id: "week-studioplus",
    name: "Studio+",
    category: "Creativity",
    iconKey: "studioplus",
    anticipatedK: 4.9,
    scheduleLabel: "Wed 25 Dec",
    section: "week",
    status: "soon",
    tagline:
      "Browser-native multitrack audio and spatial video editor with AI stem isolation.",
    maker: "@studioplus",
    website: "https://studioplus.app",
  },
  {
    id: "week-pulse",
    name: "Pulse",
    category: "Analytics",
    iconKey: "pulse",
    anticipatedK: 4.7,
    scheduleLabel: "Wed 25 Dec",
    section: "week",
    status: "soon",
    tagline:
      "Privacy-first product telemetry and real-time conversion funnels under 2KB.",
    maker: "@pulsemetrics",
    website: "https://pulse.sh",
  },
  {
    id: "week-frame",
    name: "Frame",
    category: "Video",
    iconKey: "frame",
    anticipatedK: 4.3,
    scheduleLabel: "Thu 26 Dec",
    section: "week",
    status: "soon",
    tagline:
      "Frame-accurate cloud video review and annotated client approvals for studios.",
    maker: "@frame_video",
    website: "https://frame.io",
  },
  {
    id: "week-glide",
    name: "Glide",
    category: "Productivity",
    verified: true,
    iconKey: "glide",
    anticipatedK: 4.1,
    scheduleLabel: "Thu 26 Dec",
    section: "week",
    status: "soon",
    tagline:
      "Keyboard-first inbox, calendar, and async voice updates built for speed.",
    maker: "@glide_mail",
    website: "https://glide.email",
  },
];

export const LAUNCHING_RISING: LaunchItem[] = [
  {
    id: "rising-cartel",
    name: "Cartel",
    category: "E-commerce",
    iconKey: "cartel",
    anticipatedK: 11.3,
    scheduleLabel: "Today, 23:30",
    growthPct: 42,
    section: "rising",
    status: "upcoming",
    tagline:
      "Headless storefront builder with 60fps checkout and real-time inventory routing.",
    maker: "@cartel_commerce",
    website: "https://cartel.shop",
  },
  {
    id: "rising-vanta",
    name: "Vanta AI",
    category: "AI Tools",
    iconKey: "vanta",
    anticipatedK: 16.9,
    scheduleLabel: "In 3 days",
    growthPct: 47,
    section: "rising",
    status: "upcoming",
    tagline:
      "Autonomous workflow copilot that connects your codebase, docs, and customer signals.",
    maker: "@vanta_ai",
    website: "https://vanta.ai",
  },
  {
    id: "rising-relay",
    name: "Relay",
    category: "Utilities",
    iconKey: "relay",
    anticipatedK: 6.8,
    scheduleLabel: "Today, 19:30",
    growthPct: 28,
    section: "rising",
    status: "live",
    tagline:
      "Instant webhook inspector, tunnel proxy, and edge request debugger for macOS.",
    maker: "@relay_dev",
    website: "https://relay.sh",
  },
  {
    id: "rising-renderly",
    name: "Renderly",
    category: "Design",
    iconKey: "renderly",
    anticipatedK: 7.9,
    scheduleLabel: "Sun 21 Dec",
    growthPct: 26,
    section: "rising",
    status: "upcoming",
    tagline:
      "Real-time 3D product mockups and interactive shaders directly in your browser.",
    maker: "@renderly3d",
    website: "https://renderly.io",
  },
  {
    id: "rising-notely",
    name: "Notely 2.0",
    category: "Productivity",
    iconKey: "notely",
    anticipatedK: 18.4,
    scheduleLabel: "Fri 17 Dec",
    growthPct: 24,
    section: "rising",
    status: "upcoming",
    tagline:
      "Local-first markdown workspace with instant bi-directional sync and AI meeting briefs.",
    maker: "@notelylabs",
    website: "https://notely.so",
  },
  {
    id: "rising-flowspace",
    name: "Flowspace",
    category: "Productivity",
    iconKey: "flowspace",
    anticipatedK: 24.9,
    scheduleLabel: "Today, 17:00",
    growthPct: 22,
    section: "rising",
    status: "live",
    tagline:
      "Spatial focus canvas that unifies tasks, deep-work timers, and ambient team presence.",
    maker: "@flowspace_hq",
    website: "https://flowspace.app",
  },
];
