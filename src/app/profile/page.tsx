"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Bookmark,
  Users,
  LogOut,
  Star,
  ArrowRight,
  Shield,
} from "lucide-react";
import { useAtlas } from "@/components/AtlasProvider";

export default function ProfilePage() {
  const router = useRouter();
  const {
    currentUser,
    products,
    profiles,
    savedProductIds,
    followedProfileIds,
    signOut,
    signInDemo,
  } = useAtlas();

  if (!currentUser) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-3xl text-[#202124]">Sign in to view your Profile</h1>
        <p className="text-sm text-[#5F6368] mt-2 max-w-md">
          Access your saved apps, followed studios, and published reviews.
        </p>
        <div className="flex gap-3 mt-6">
          <Link
            href="/auth"
            className="px-5 py-2.5 rounded-full bg-[#1A73E8] text-white text-sm font-semibold"
          >
            Sign In
          </Link>
          <button
            onClick={() => signInDemo("user")}
            className="px-5 py-2.5 rounded-full bg-white border border-[#DADCE0] text-sm text-[#202124]"
          >
            Continue as Demo Member
          </button>
        </div>
      </div>
    );
  }

  const savedProducts = products.filter((p) => savedProductIds.includes(p.id));
  const followedStudios = profiles.filter((pr) =>
    followedProfileIds.includes(pr.id)
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#202124]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-10">
        {/* Profile Banner */}
        <div className="p-6 sm:p-8 rounded-3xl google-card flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div
              className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${currentUser.avatarColor} flex items-center justify-center font-serif font-bold text-2xl text-white shadow-md`}
            >
              {currentUser.avatarInitials}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#202124]">
                  {currentUser.displayName}
                </h1>
                {currentUser.verified && (
                  <CheckCircle2 className="w-5 h-5 text-[#1A73E8]" />
                )}
              </div>
              <div className="text-xs font-mono text-[#5F6368] mt-0.5">
                @{currentUser.username} · {currentUser.role.toUpperCase()}
              </div>
              <p className="text-sm text-[#3C4043] mt-2 max-w-lg">
                {currentUser.bio}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {currentUser.role !== "admin" ? (
              <button
                onClick={() => signInDemo("admin")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F1F3F4] hover:bg-[#E8EAED] text-xs font-medium text-[#202124]"
              >
                <Shield className="w-3.5 h-3.5 text-[#1A73E8]" />
                <span>Switch to Admin</span>
              </button>
            ) : (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#E8F0FE] text-xs font-semibold text-[#1A73E8]"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Admin Console</span>
              </Link>
            )}
            <button
              onClick={async () => {
                await signOut();
                router.push("/auth");
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[#DADCE0] hover:bg-[#FCE8E6] text-xs text-[#5F6368] hover:text-[#C5221F] transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Saved Products */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-[#1A73E8]" />
              <h2 className="font-serif text-2xl font-semibold text-[#202124]">
                Saved Collection ({savedProducts.length})
              </h2>
            </div>
            <Link
              href="/rankings"
              className="text-xs text-[#1A73E8] font-medium hover:underline inline-flex items-center gap-1"
            >
              <span>Explore Index</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          {savedProducts.length === 0 ? (
            <div className="p-8 rounded-2xl google-card text-center text-sm text-[#5F6368]">
              Bookmark any app or website from the Discovery Feed or Rankings to save it here.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedProducts.map((prod) => (
                <Link
                  key={prod.id}
                  href={`/product/${prod.slug}`}
                  className="p-5 rounded-2xl google-card hover:border-[#1A73E8]/50 transition-all flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-xl ${prod.logoBg} flex items-center justify-center font-serif font-bold text-white text-sm shrink-0`}
                    >
                      {prod.logoText}
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-[#202124] group-hover:text-[#1A73E8] truncate">
                        {prod.name}
                      </div>
                      <div className="text-xs text-[#5F6368] truncate">
                        {prod.category} · {prod.tagline}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-[#202124] shrink-0">
                    <Star className="w-3.5 h-3.5 fill-[#FBBC04] text-[#FBBC04]" />
                    {prod.ratingAvg.toFixed(2)}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Following Studios */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-4 h-4 text-[#1A73E8]" />
            <h2 className="font-serif text-2xl font-semibold text-[#202124]">
              Following Studios & Creators ({followedStudios.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {followedStudios.map((studio) => (
              <Link
                key={studio.id}
                href={`/creators/${studio.username}`}
                className="p-4 rounded-2xl google-card hover:border-[#1A73E8]/40 transition-all flex items-center gap-3"
              >
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${studio.avatarColor} flex items-center justify-center font-bold text-white text-xs shrink-0`}
                >
                  {studio.avatarInitials}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-semibold text-[#202124] truncate">
                      {studio.displayName}
                    </span>
                    {studio.verified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1A73E8] shrink-0" />
                    )}
                  </div>
                  <div className="text-xs text-[#5F6368] truncate">
                    @{studio.username}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
