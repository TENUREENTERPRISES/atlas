"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  CheckCircle2,
  MapPin,
  Plus,
  Check,
  ArrowLeft,
  Briefcase,
  Gamepad2,
} from "lucide-react";
import { useAtlas } from "@/components/AtlasProvider";
import { Profile } from "@/lib/types";

const DEFAULT_PREVIOUS_JOBS: Record<
  string,
  { appName: string; role: string; summary: string }[]
> = {
  linear_labs: [
    {
      appName: "Figma",
      role: "Staff Systems Designer",
      summary: "Designed multiplayer canvas cursors and keyboard-first command palettes.",
    },
    {
      appName: "Raycast",
      role: "Core Extensions Contributor",
      summary: "Built developer workflow extensions and instant issue-triaging tools.",
    },
  ],
  kinetix_ai: [
    {
      appName: "Notion",
      role: "Applied AI Engineer",
      summary: "Helped shape structured document Q&A and workspace citation pipelines.",
    },
    {
      appName: "Perplexity",
      role: "Research Interface Advisor",
      summary: "Collaborated on multi-source synthesis cards and mobile reading modes.",
    },
  ],
  meridian_fin: [
    {
      appName: "Stripe",
      role: "Treasury Product Architect",
      summary: "Worked on multi-currency ledger automation and instant payout routing.",
    },
    {
      appName: "Wise",
      role: "FX Experience Lead",
      summary: "Designed transparent cross-border conversion previews for founders.",
    },
  ],
  atelier_forma: [
    {
      appName: "Spline",
      role: "Shader & WebGPU Lead",
      summary: "Crafted real-time lighting presets and interactive material editors.",
    },
    {
      appName: "Framer",
      role: "Motion Systems Designer",
      summary: "Built spring-physics layout transitions for responsive web canvases.",
    },
  ],
  aether_games: [
    {
      appName: "Supercell",
      role: "Gameplay Systems Designer",
      summary: "Designed tactical matchmaking loops and co-op clan progression.",
    },
    {
      appName: "Unity",
      role: "Cloud Netcode Specialist",
      summary: "Optimized low-latency state sync for cross-platform strategy titles.",
    },
  ],
  schola_press: [
    {
      appName: "Duolingo",
      role: "Interactive Learning Designer",
      summary: "Created adaptive Socratic hint flows and visual feedback loops.",
    },
    {
      appName: "Brilliant",
      role: "STEM Simulation Author",
      summary: "Built hands-on physics and probability playgrounds for mobile.",
    },
  ],
};

const DEFAULT_SAVED_GAMES: Record<
  string,
  { name: string; genre: string; platform: string }[]
> = {
  linear_labs: [
    { name: "Aether Chronicles", genre: "Tactical Strategy", platform: "iOS & Web" },
    { name: "Monument Valley", genre: "Spatial Puzzle", platform: "iOS" },
  ],
  kinetix_ai: [
    { name: "Chess.com", genre: "Board Strategy", platform: "Web & Mobile" },
    { name: "Baba Is You", genre: "Logic Puzzle", platform: "Desktop" },
  ],
  meridian_fin: [
    { name: "Mini Metro", genre: "Minimalist Sim", platform: "iOS & Desktop" },
    { name: "Civilization", genre: "Grand Strategy", platform: "Desktop" },
  ],
  atelier_forma: [
    { name: "Alto's Odyssey", genre: "Endless Runner", platform: "iOS" },
    { name: "Gris", genre: "Art Platformer", platform: "Desktop & Console" },
  ],
  aether_games: [
    { name: "Hades", genre: "Roguelike Action", platform: "Desktop & Console" },
    { name: "Into the Breach", genre: "Turn-Based Tactics", platform: "Mobile & PC" },
  ],
  schola_press: [
    { name: "PolyGrid", genre: "Spatial Logic", platform: "Web" },
    { name: "Human Resource Machine", genre: "Coding Puzzle", platform: "Mobile & PC" },
  ],
};

export default function CreatorProfilePage() {
  const params = useParams<{ username: string }>();
  const {
    currentUser,
    profiles,
    products,
    savedProductIds,
    followedProfileIds,
    toggleFollow,
  } = useAtlas();

  const matchingProduct = products.find(
    (p) => p.developerUsername === params.username
  );

  const creator: Profile | undefined =
    profiles.find((p) => p.username === params.username) ||
    (currentUser?.username === params.username ? currentUser : undefined) ||
    (matchingProduct
      ? {
          id: matchingProduct.developerId,
          username: matchingProduct.developerUsername,
          displayName: matchingProduct.developerName,
          avatarColor: "from-indigo-500 to-violet-600",
          avatarInitials: matchingProduct.developerName
            .slice(0, 2)
            .toUpperCase(),
          bio: `Independent creator and builder of ${matchingProduct.name} on PLAZZA.`,
          role: "developer",
          verified: matchingProduct.developerVerified,
          followersCount: 0,
          followingCount: 0,
        }
      : undefined);

  if (!creator) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-2xl text-[#202124]">Creator Not Found</h1>
        <Link
          href="/"
          className="mt-4 px-5 py-2.5 rounded-full bg-[#1D4ED8] text-white text-xs font-semibold"
        >
          Return to Discover
        </Link>
      </div>
    );
  }

  const creatorProducts = products.filter(
    (p) =>
      (p.developerId === creator.id ||
        p.developerUsername === creator.username) &&
      p.status === "approved"
  );
  const isFollowing = followedProfileIds.includes(creator.id);

  const previousJobs = creator.previousJobs ||
    DEFAULT_PREVIOUS_JOBS[creator.username] || [
      {
        appName: "PLAZZA Studio",
        role: "Product Creator",
        summary: "Designed and shipped interactive consumer apps and web experiences.",
      },
      {
        appName: "Indie Collective",
        role: "Frontend & UI Engineer",
        summary: "Built responsive interfaces and mobile-first product launches.",
      },
    ];

  const savedGamesFromAccount =
    currentUser?.username === creator.username
      ? products
          .filter((p) => savedProductIds.includes(p.id) && p.category === "Games")
          .map((g) => ({
            name: g.name,
            genre: g.category,
            platform: g.platforms.join(" · "),
          }))
      : [];

  const savedGames =
    creator.savedGames ||
    (savedGamesFromAccount.length > 0
      ? savedGamesFromAccount
      : DEFAULT_SAVED_GAMES[creator.username] || [
          {
            name: "Aether Chronicles",
            genre: "Tactical Strategy",
            platform: "iOS & Web",
          },
          {
            name: "Monument Valley",
            genre: "Spatial Puzzle",
            platform: "iOS & Android",
          },
        ]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#202124] pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-[#5F6368] hover:text-[#202124] mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Discover</span>
        </Link>

        {/* Creator Header Card — no numbers */}
        <div className="p-6 sm:p-8 rounded-3xl google-card flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-5">
            <div
              className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${creator.avatarColor} flex items-center justify-center font-serif font-bold text-2xl text-white shadow-md shrink-0`}
            >
              {creator.avatarInitials}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#202124]">
                  {creator.displayName}
                </h1>
                {creator.verified && (
                  <CheckCircle2 className="w-5 h-5 text-[#1D4ED8]" />
                )}
              </div>
              <div className="text-xs font-mono text-[#5F6368] mt-0.5">
                @{creator.username} · {creator.role.toUpperCase()}
              </div>
              <p className="text-sm text-[#3C4043] mt-2.5 max-w-xl leading-relaxed">
                {creator.bio}
              </p>
              {creator.location && (
                <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-[#5F6368]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    {creator.location}
                  </span>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => toggleFollow(creator.id)}
            className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all shrink-0 cursor-pointer ${
              isFollowing
                ? "bg-[#F1F3F4] text-[#202124] border border-[#DADCE0]"
                : "bg-[#1D4ED8] text-white hover:bg-[#1E40AF]"
            }`}
          >
            {isFollowing ? (
              <>
                <Check className="w-4 h-4" />
                <span>Following</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>Follow</span>
              </>
            )}
          </button>
        </div>

        {/* Previous Jobs / Past Work with Other Apps (No Numbers) */}
        <section className="mt-10">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-full bg-[#EEF2FF] text-[#1D4ED8] flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#202124]">
              Previous Jobs
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {previousJobs.map((job) => (
              <div
                key={`${job.appName}-${job.role}`}
                className="p-5 rounded-2xl google-card space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#202124]">
                    {job.appName}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#1D4ED8] text-xs font-semibold">
                    {job.role}
                  </span>
                </div>
                <p className="text-xs text-[#5F6368] leading-relaxed">
                  {job.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Saved Games (No Numbers) */}
        <section className="mt-10">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-full bg-[#EFEAFF] text-[#6D28D9] flex items-center justify-center">
              <Gamepad2 className="w-4 h-4" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#202124]">
              Saved Games
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {savedGames.map((game) => (
              <div
                key={game.name}
                className="p-5 rounded-2xl google-card flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#202124] truncate">
                    {game.name}
                  </h3>
                  <p className="text-xs text-[#5F6368] mt-0.5">
                    {game.genre}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#F1F3F4] text-[#3C4043] text-xs font-semibold shrink-0">
                  {game.platform}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Published Apps & Websites (No Numbers) */}
        {creatorProducts.length > 0 && (
          <section className="mt-10">
            <h2 className="font-serif text-2xl font-semibold text-[#202124] mb-4">
              Apps &amp; Websites
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {creatorProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  className="p-5 rounded-2xl google-card hover:border-[#1D4ED8]/50 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    {product.iconUrl ? (
                      <img
                        src={product.iconUrl}
                        alt={product.name}
                        className="w-11 h-11 rounded-xl object-cover"
                      />
                    ) : (
                      <div
                        className={`w-11 h-11 rounded-xl ${product.logoBg} flex items-center justify-center font-serif font-bold text-white text-sm`}
                      >
                        {product.logoText}
                      </div>
                    )}
                    <div>
                      <h3 className="font-semibold text-[#202124] group-hover:text-[#1D4ED8] transition-colors">
                        {product.name}
                      </h3>
                      <span className="text-xs text-[#5F6368]">
                        {product.category} · {product.type}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-[#5F6368] leading-relaxed">
                    {product.tagline}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
