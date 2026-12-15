"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { CheckCircle2, MapPin, Plus, Check, Star, ArrowLeft } from "lucide-react";
import { useAtlas } from "@/components/AtlasProvider";

export default function CreatorProfilePage() {
  const params = useParams<{ username: string }>();
  const { profiles, products, followedProfileIds, toggleFollow } = useAtlas();

  const creator = profiles.find((p) => p.username === params.username);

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
    (p) => p.developerId === creator.id && p.status === "approved"
  );
  const isFollowing = followedProfileIds.includes(creator.id);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#202124]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-[#5F6368] hover:text-[#202124] mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Discover</span>
        </Link>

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
              <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-[#5F6368]">
                {creator.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    {creator.location}
                  </span>
                )}
                <span>
                  <strong className="text-[#202124]">
                    {creator.followersCount.toLocaleString()}
                  </strong>{" "}
                  Followers
                </span>
                <span>
                  <strong className="text-[#202124]">{creatorProducts.length}</strong>{" "}
                  Indexed Products
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => toggleFollow(creator.id)}
            className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all shrink-0 ${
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

        <h2 className="font-serif text-2xl font-semibold text-[#202124] mt-10 mb-5">
          Published Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {creatorProducts.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              className="p-5 rounded-2xl google-card hover:border-[#1D4ED8]/50 transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-xl ${product.logoBg} flex items-center justify-center font-serif font-bold text-white text-sm`}
                  >
                    {product.logoText}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#202124] group-hover:text-[#1D4ED8] transition-colors">
                      {product.name}
                    </h3>
                    <span className="text-xs text-[#5F6368]">
                      {product.category} · {product.type}
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-[#202124]">
                  <Star className="w-3.5 h-3.5 fill-[#FBBC04] text-[#FBBC04]" />
                  {product.ratingAvg.toFixed(2)}
                </span>
              </div>
              <p className="text-xs text-[#5F6368] leading-relaxed">
                {product.tagline}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
