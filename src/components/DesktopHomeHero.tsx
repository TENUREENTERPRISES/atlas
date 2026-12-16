"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

function PlazzaMark({ size = "md" }: { size?: "sm" | "md" | "lg" | "xl" }) {
  const dims =
    size === "xl"
      ? "w-[82px] h-[82px]"
      : size === "lg"
      ? "w-[74px] h-[74px]"
      : size === "sm"
      ? "w-9 h-9"
      : "w-12 h-12";

  return (
    <img
      src="/plazza-icon.png"
      alt="Plazza"
      className={`${dims} object-contain shrink-0 select-none`}
    />
  );
}

interface OrbitAppTile {
  id: string;
  label: string;
  bgClass: string;
  shadowClass: string;
  render: () => React.ReactNode;
}

const ORBIT_DURATION_SECONDS = 72;

const ORBIT_TILES: OrbitAppTile[] = [
  {
    id: "notion",
    label: "Notion",
    bgClass: "bg-gradient-to-b from-white to-[#F4F6FB]",
    shadowClass:
      "shadow-[0_18px_36px_-6px_rgba(51,65,135,0.28),0_4px_14px_rgba(255,255,255,0.85),inset_0_2px_3px_rgba(255,255,255,0.95)]",
    render: () => (
      <div className="w-10 h-10 border-[2.6px] border-[#111827] rounded-[5px] flex items-center justify-center font-serif font-black text-[22px] text-[#111827]">
        N
      </div>
    ),
  },
  {
    id: "spotify",
    label: "Spotify",
    bgClass: "bg-gradient-to-br from-[#28EE6E] via-[#1ED760] to-[#12B84C]",
    shadowClass:
      "shadow-[0_18px_40px_-4px_rgba(29,215,96,0.58),0_4px_14px_rgba(29,215,96,0.32),inset_0_2px_3px_rgba(255,255,255,0.55)]",
    render: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-10 h-10 text-[#0B1215]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      >
        <path d="M5.5 9.2c4.4-1.2 9.1-.8 13 1" />
        <path d="M6.8 12.8c3.6-.9 7.4-.6 10.6.8" />
        <path d="M8.1 16.2c2.7-.6 5.6-.4 8 .7" />
      </svg>
    ),
  },
  {
    id: "youtube",
    label: "YouTube",
    bgClass: "bg-gradient-to-b from-white to-[#F4F6FB]",
    shadowClass:
      "shadow-[0_18px_36px_-6px_rgba(51,65,135,0.28),0_4px_14px_rgba(255,255,255,0.85),inset_0_2px_3px_rgba(255,255,255,0.95)]",
    render: () => (
      <div className="w-11 h-8 rounded-[8px] bg-[#FF0000] flex items-center justify-center shadow-[0_4px_10px_rgba(255,0,0,0.35)]">
        <div className="w-0 h-0 border-y-[5.5px] border-y-transparent border-l-[10px] border-l-white ml-0.5" />
      </div>
    ),
  },
  {
    id: "discord",
    label: "Discord",
    bgClass: "bg-gradient-to-br from-[#6B74FF] via-[#5865F2] to-[#434CE0]",
    shadowClass:
      "shadow-[0_18px_42px_-4px_rgba(88,101,242,0.62),0_4px_16px_rgba(99,102,241,0.38),inset_0_2px_3px_rgba(255,255,255,0.45)]",
    render: () => (
      <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="currentColor">
        <path d="M18.9 6.6a14.4 14.4 0 0 0-3.6-1.1l-.5 1a13 13 0 0 0-5.6 0l-.5-1A14.4 14.4 0 0 0 5.1 6.6C2.8 10 2.2 13.3 2.5 16.5a14.6 14.6 0 0 0 4.4 2.2l.9-1.5a9.4 9.4 0 0 1-1.5-.7l.4-.3a10.4 10.4 0 0 0 10.6 0l.4.3a9.4 9.4 0 0 1-1.5.7l.9 1.5a14.6 14.6 0 0 0 4.4-2.2c.4-3.7-.6-7-2.6-9.9ZM9.5 14.5c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Zm5 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Z" />
      </svg>
    ),
  },
  {
    id: "x",
    label: "X",
    bgClass: "bg-gradient-to-br from-[#232734] via-[#0B0D14] to-[#020305]",
    shadowClass:
      "shadow-[0_18px_40px_-4px_rgba(9,13,26,0.52),0_4px_14px_rgba(15,23,42,0.32),inset_0_2px_3px_rgba(255,255,255,0.28)]",
    render: () => (
      <span className="font-sans font-bold text-white text-[32px] leading-none">
        𝕏
      </span>
    ),
  },
  {
    id: "canva",
    label: "Canva",
    bgClass: "bg-gradient-to-br from-[#00D2DA] via-[#3E7BFA] to-[#7C3AED]",
    shadowClass:
      "shadow-[0_18px_42px_-4px_rgba(109,40,217,0.58),0_4px_16px_rgba(59,130,246,0.40),inset_0_2px_3px_rgba(255,255,255,0.48)]",
    render: () => (
      <span className="font-serif italic font-bold text-white text-[17px] tracking-tight">
        Canva
      </span>
    ),
  },
  {
    id: "chatgpt",
    label: "ChatGPT",
    bgClass: "bg-gradient-to-b from-white to-[#F4F6FB]",
    shadowClass:
      "shadow-[0_18px_36px_-6px_rgba(51,65,135,0.28),0_4px_14px_rgba(255,255,255,0.85),inset_0_2px_3px_rgba(255,255,255,0.95)]",
    render: () => (
      <svg
        viewBox="0 0 24 24"
        className="w-10 h-10 text-[#111827]"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07Zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5Zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.09 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06l-4.84 2.79a4.5 4.5 0 0 1-6.13-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9Zm16.6 3.86L13.1 8.36l2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.65Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.39.68l-.01 6.72Zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3Z" />
      </svg>
    ),
  },
  {
    id: "google",
    label: "Google",
    bgClass: "bg-gradient-to-b from-white to-[#F4F6FB]",
    shadowClass:
      "shadow-[0_18px_36px_-6px_rgba(51,65,135,0.28),0_4px_14px_rgba(255,255,255,0.85),inset_0_2px_3px_rgba(255,255,255,0.95)]",
    render: () => (
      <svg viewBox="0 0 24 24" className="w-9 h-9">
        <path
          fill="#EA4335"
          d="M12 5c1.6 0 3.1.6 4.2 1.6l3.1-3.1C17.4 1.7 14.9 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"
        />
        <path
          fill="#4285F4"
          d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"
        />
        <path
          fill="#FBBC05"
          d="M5.3 14.8c-.2-.8-.4-1.8-.4-2.8s.2-2 .4-2.8L1.6 6.4C.6 8.1 0 10 0 12s.6 3.9 1.6 5.6l3.7-2.8z"
        />
        <path
          fill="#34A853"
          d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 20.4 7.4 23 12 23z"
        />
      </svg>
    ),
  },
  {
    id: "figma",
    label: "Figma",
    bgClass: "bg-gradient-to-br from-[#2B2B30] to-[#141418]",
    shadowClass:
      "shadow-[0_18px_38px_-4px_rgba(15,23,42,0.48),inset_0_2px_3px_rgba(255,255,255,0.22)]",
    render: () => (
      <svg viewBox="0 0 38 57" className="w-7 h-10" aria-hidden="true">
        <path fill="#1ABCFE" d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" />
        <path fill="#0ACF83" d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" />
        <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" />
        <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" />
        <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" />
      </svg>
    ),
  },
  {
    id: "github",
    label: "GitHub",
    bgClass: "bg-gradient-to-br from-[#1C212C] to-[#080B10]",
    shadowClass:
      "shadow-[0_18px_38px_-4px_rgba(13,17,23,0.52),inset_0_2px_3px_rgba(255,255,255,0.22)]",
    render: () => (
      <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.11.79-.25.79-.55v-2.1c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
  },
  {
    id: "duolingo",
    label: "Duolingo",
    bgClass: "bg-gradient-to-br from-[#74EA00] via-[#58CC02] to-[#46A800]",
    shadowClass:
      "shadow-[0_18px_40px_-4px_rgba(88,204,2,0.55),inset_0_2px_3px_rgba(255,255,255,0.48)]",
    render: () => (
      <svg viewBox="0 0 36 36" className="w-11 h-11" aria-hidden="true">
        <circle cx="12.5" cy="17.5" r="5.5" fill="#FFFFFF" />
        <circle cx="23.5" cy="17.5" r="5.5" fill="#FFFFFF" />
        <circle cx="13.5" cy="17.5" r="2.6" fill="#1F2937" />
        <circle cx="22.5" cy="17.5" r="2.6" fill="#1F2937" />
        <circle cx="14.3" cy="16.5" r="0.9" fill="#FFFFFF" />
        <circle cx="23.3" cy="16.5" r="0.9" fill="#FFFFFF" />
        <path d="M15.5 22.2c1.2 2.4 3.8 2.4 5 0-1.5-.8-3.5-.8-5 0Z" fill="#FFC800" />
      </svg>
    ),
  },
  {
    id: "slack",
    label: "Slack",
    bgClass: "bg-gradient-to-b from-white to-[#F4F6FB]",
    shadowClass:
      "shadow-[0_18px_36px_-6px_rgba(51,65,135,0.28),0_4px_14px_rgba(255,255,255,0.85),inset_0_2px_3px_rgba(255,255,255,0.95)]",
    render: () => (
      <svg viewBox="0 0 24 24" className="w-9 h-9" aria-hidden="true">
        <path fill="#E01E5A" d="M6 15a2 2 0 1 1-2-2h2v2Zm1 0a2 2 0 1 1 4 0v5a2 2 0 1 1-4 0v-5Z" />
        <path fill="#36C5F0" d="M9 6a2 2 0 1 1 2-2v2H9Zm0 1a2 2 0 1 1 0 4H4a2 2 0 1 1 0-4h5Z" />
        <path fill="#2EB67D" d="M18 9a2 2 0 1 1 2 2h-2V9Zm-1 0a2 2 0 1 1-4 0V4a2 2 0 1 1 4 0v5Z" />
        <path fill="#ECB22E" d="M15 18a2 2 0 1 1-2 2v-2h2Zm0-1a2 2 0 1 1 0-4h5a2 2 0 1 1 0 4h-5Z" />
      </svg>
    ),
  },
];

export function DesktopHomeHero() {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-gradient-to-b from-[#F8FAFF] via-[#EDF2FF] to-[#CFE0FF] flex flex-col justify-between select-none">
      {/* Sweeping Diagonal Periwinkle (Left) & Vivid Lavender-Violet (Right) Wave Ribbons */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id={`${uid}-left-ribbon`} x1="0" y1="0.08" x2="0.88" y2="0.92">
            <stop offset="0%" stopColor="#85AEFF" stopOpacity="0.88" />
            <stop offset="38%" stopColor="#ACC8FF" stopOpacity="0.68" />
            <stop offset="76%" stopColor="#D6E4FF" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-left-wash`} x1="0" y1="0.45" x2="0.95" y2="0.6">
            <stop offset="0%" stopColor="#B8D2FF" stopOpacity="0.72" />
            <stop offset="48%" stopColor="#D8E6FF" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-right-upper`} x1="1" y1="0.28" x2="0.25" y2="0.85">
            <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.58" />
            <stop offset="50%" stopColor="#DDD6FE" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-right-vivid`} x1="1" y1="0.48" x2="0.22" y2="0.98">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.78" />
            <stop offset="36%" stopColor="#9C73FF" stopOpacity="0.66" />
            <stop offset="72%" stopColor="#7EA8FF" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.24" />
          </linearGradient>
          <radialGradient id={`${uid}-center-halo`} cx="50%" cy="78%" r="32%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#E0F2FE" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${uid}-bottom-violet-bloom`} cx="50%" cy="82%" r="16%">
            <stop offset="0%" stopColor="#C084FC" stopOpacity="0.62" />
            <stop offset="48%" stopColor="#60A5FA" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <filter id={`${uid}-edge-glow`} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Left rich periwinkle-sky flank wash */}
        <path d="M0,340 L640,0 L760,900 L0,900 Z" fill={`url(#${uid}-left-wash)`} />

        {/* Radiant center sky halo */}
        <rect x="0" y="0" width="1440" height="900" fill={`url(#${uid}-center-halo)`} />

        {/* Left white top-corner glass wedge */}
        <path d="M0,382 C168,262 288,132 396,0 L0,0 Z" fill="rgba(255,255,255,0.92)" />

        {/* Left luminous periwinkle curved band beneath wedge */}
        <path
          d="M0,382 C168,262 288,132 396,0 L520,0 C340,215 170,445 0,740 Z"
          fill={`url(#${uid}-left-ribbon)`}
        />
        <path
          d="M0,382 C168,262 288,132 396,0"
          fill="none"
          stroke="rgba(255,255,255,0.98)"
          strokeWidth="3.5"
          filter={`url(#${uid}-edge-glow)`}
        />

        {/* Right upper translucent lavender glass fold */}
        <path
          d="M1440,330 C1285,452 1140,595 985,748 L1440,900 Z"
          fill={`url(#${uid}-right-upper)`}
        />
        <path
          d="M1440,330 C1285,452 1140,595 985,748"
          fill="none"
          stroke="rgba(255,255,255,0.96)"
          strokeWidth="3"
          filter={`url(#${uid}-edge-glow)`}
        />

        {/* Right lower vivid orchid-violet to periwinkle sweeping wing */}
        <path
          d="M1440,492 C1292,568 1152,658 1005,772 L1440,900 Z"
          fill={`url(#${uid}-right-vivid)`}
        />
        <path
          d="M1440,492 C1292,568 1152,658 1005,772"
          fill="none"
          stroke="rgba(255,255,255,0.98)"
          strokeWidth="3.2"
          filter={`url(#${uid}-edge-glow)`}
        />

        {/* Magenta-cyan atmospheric bloom reflected right beneath Plazza center tile */}
        <rect x="0" y="0" width="1440" height="900" fill={`url(#${uid}-bottom-violet-bloom)`} />
      </svg>

      {/* Curved Earth Horizon Dome at Bottom (Vibrant Sapphire-Blue Earth & Glowing Cyan-White Rim) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[38vh] overflow-hidden"
      >
        <div
          className="absolute -left-[18%] w-[136%] top-[20vh] h-[95vh] rounded-t-[100%] overflow-hidden border-t-[2.5px] border-white"
          style={{
            boxShadow:
              "0 -3px 16px rgba(255, 255, 255, 0.98), 0 -6px 34px rgba(56, 189, 248, 0.95), 0 -16px 68px rgba(37, 99, 235, 0.52)",
          }}
        >
          <img
            src="/earth-horizon.jpg"
            alt="Earth horizon from orbit"
            className="w-full h-[38vh] object-cover object-bottom -mt-[17vh] scale-[1.04] saturate-[1.35] brightness-[1.08] contrast-[1.08]"
          />
          {/* Rich sapphire atmospheric tint on Earth edges + crisp white-cyan horizon arc */}
          <div
            className="absolute inset-x-0 top-0 h-[42px] rounded-t-[100%]"
            style={{
              background:
                "linear-gradient(to bottom, rgba(255,255,255,0.96) 0%, rgba(125,211,252,0.72) 28%, rgba(37,99,235,0.28) 68%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 top-0 h-[24vh]"
            style={{
              background:
                "radial-gradient(ellipse 38% 70% at 50% 100%, transparent 45%, rgba(29,78,216,0.34) 100%)",
            }}
          />
        </div>
      </div>

      {/* Top Navigation Bar */}
      <header className="relative z-40 w-full max-w-[1400px] mx-auto px-10 pt-6 flex items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-2.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
        >
          <span className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-rotate-3">
            <PlazzaMark size="sm" />
          </span>
          <span className="text-[23px] font-bold tracking-[-0.03em] text-[#0B0F19]">
            Plazza
          </span>
        </Link>

        <div className="flex items-center gap-3.5">
          <Link
            href="/rankings"
            aria-label="Search"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#111827] hover:bg-white/90 hover:scale-110 hover:shadow-[0_8px_20px_-4px_rgba(37,99,235,0.22)] active:scale-95 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <Search className="w-[18px] h-[18px]" />
          </Link>
          <Link
            href="/auth"
            className="px-5 py-2 rounded-full bg-white/90 border border-[#CBD5E1]/75 text-[13.5px] font-semibold text-[#0B0F19] hover:bg-white hover:-translate-y-0.5 hover:border-[#93C5FD]/85 hover:shadow-[0_10px_24px_-6px_rgba(37,99,235,0.22)] active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-xs"
          >
            Sign In
          </Link>
          <Link
            href="/theatre"
            className="group relative overflow-hidden px-6 py-2 rounded-full bg-[#080B12] hover:bg-[#131926] text-[13.5px] font-semibold text-white hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-6px_rgba(15,23,42,0.48)] active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-sm"
          >
            <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[320%]" />
            <span className="relative">Get Started</span>
          </Link>
        </div>
      </header>

      {/* Center Hero Content */}
      <div className="relative z-40 px-6 text-center flex flex-col items-center max-w-5xl mx-auto -mt-12">
        <Link
          href="/theatre"
          aria-label="Explore Plazza"
          className="mb-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 hover:-translate-y-1 hover:drop-shadow-[0_16px_28px_rgba(99,102,241,0.45)] active:scale-95"
        >
          <PlazzaMark size="lg" />
        </Link>

        <h1 className="text-[56px] xl:text-[68px] font-bold tracking-[-0.035em] text-[#0B0F19] leading-[1.06]">
          <span className="block whitespace-nowrap">
            The{" "}
            <span className="bg-gradient-to-r from-[#00A3FF] via-[#2563EB] to-[#8B1EFF] bg-clip-text text-transparent">
              Plazza
            </span>{" "}
            of the
          </span>
          <span className="block whitespace-nowrap">
            World&rsquo;s Best Apps and Websites.
          </span>
        </h1>

        <p className="mt-4 text-[17px] xl:text-[18.5px] text-[#334155] leading-[1.48] max-w-2xl">
          Discover, explore and enjoy the world&rsquo;s best apps and websites,
          <br />
          all in one place.
        </p>

        {/* Dual CTA Buttons */}
        <div className="mt-7 flex items-center justify-center gap-4">
          <Link
            href="/theatre"
            className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 min-w-[235px] px-8 py-4 rounded-full bg-gradient-to-b from-[#1B2338] via-[#0B1020] to-[#050811] hover:from-[#222D48] hover:via-[#0F172E] hover:to-[#070B18] border border-white/15 text-white text-[15px] font-semibold shadow-[0_18px_38px_-6px_rgba(9,15,30,0.58),inset_0_1px_1px_rgba(255,255,255,0.28)] hover:-translate-y-1 hover:scale-[1.025] hover:shadow-[0_24px_48px_-8px_rgba(37,99,235,0.52),0_0_24px_rgba(124,58,237,0.32),inset_0_1px_2px_rgba(255,255,255,0.42)] active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[340%]" />
            <span className="relative">Explore Plazza</span>
            <ArrowRight className="relative w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5" />
          </Link>
          <Link
            href="/submit"
            className="group relative overflow-hidden inline-flex items-center justify-center min-w-[235px] px-8 py-4 rounded-full bg-white/75 backdrop-blur-md hover:bg-white border border-white hover:border-[#A5B4FC]/80 text-[#0F172A] text-[15px] font-semibold shadow-[0_12px_30px_-8px_rgba(99,102,241,0.18),inset_0_1px_2px_rgba(255,255,255,1)] hover:-translate-y-1 hover:scale-[1.025] hover:shadow-[0_20px_42px_-8px_rgba(99,102,241,0.34),0_0_22px_rgba(255,255,255,0.95)] active:translate-y-0 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#93C5FD]/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[340%]" />
            <span className="relative">Advertise with Plazza</span>
          </Link>
        </div>
      </div>

      {/* Bottom Spacer for Earth + Arc */}
      <div className="h-[26vh]" />

      {/* Slow Flowing Orbital Carousel of App Tiles Around Outside of Earth */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        {ORBIT_TILES.map((tile, index) => {
          const delaySeconds =
            -(ORBIT_DURATION_SECONDS / ORBIT_TILES.length) * index;
          return (
            <div
              key={tile.id}
              style={{ animationDelay: `${delaySeconds}s` }}
              className="animate-plazza-earth-orbit absolute left-1/2 -ml-[37px] bottom-[21.4%] w-[74px] h-[74px]"
            >
              <Link
                href="/rankings"
                aria-label={tile.label}
                className={`group pointer-events-auto relative w-full h-full rounded-[20px] ${tile.bgClass} ${tile.shadowClass} flex items-center justify-center border border-white/85 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-3 hover:scale-[1.16] hover:border-white active:scale-[1.04]`}
              >
                <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-md border border-white text-xs font-semibold text-[#0F172A] shadow-[0_8px_20px_-4px_rgba(15,23,42,0.22)] whitespace-nowrap opacity-0 translate-y-1.5 scale-95 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100">
                  {tile.label}
                </span>
                {tile.render()}
              </Link>
            </div>
          );
        })}
      </div>

      {/* Stationary Glowing Plazza Center Card (Apps Flow Through/Behind It) */}
      <div className="pointer-events-none absolute inset-0 z-30">
        <Link
          href="/theatre"
          aria-label="Open Plazza Theatre"
          className="group pointer-events-auto absolute left-1/2 -translate-x-1/2 bottom-[19.2%] w-[118px] h-[118px] rounded-[28px] bg-gradient-to-b from-white to-[#F7F9FF] shadow-[0_0_28px_rgba(255,255,255,1),0_12px_48px_rgba(168,85,247,0.56),0_18px_64px_rgba(56,189,248,0.48),inset_0_2px_4px_rgba(255,255,255,1)] hover:-translate-y-2 hover:scale-[1.08] hover:shadow-[0_0_38px_rgba(255,255,255,1),0_18px_62px_rgba(168,85,247,0.72),0_22px_78px_rgba(56,189,248,0.62),inset_0_2px_6px_rgba(255,255,255,1)] active:scale-[1.02] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center border border-white"
        >
          <span className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:rotate-3">
            <PlazzaMark size="xl" />
          </span>
        </Link>
      </div>
    </div>
  );
}
