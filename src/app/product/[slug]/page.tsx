"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Star,
  ExternalLink,
  Download,
  Bookmark,
  CheckCircle2,
  TrendingUp,
  Eye,
  MessageSquare,
  Plus,
  Check,
  ThumbsUp,
} from "lucide-react";
import { useAtlas } from "@/components/AtlasProvider";
import { VideoMotionStage } from "@/components/VideoMotionStage";

export default function ProductProfilePage() {
  const params = useParams<{ slug: string }>();
  const {
    products,
    videos,
    profiles,
    reviews,
    savedProductIds,
    followedProfileIds,
    toggleSave,
    toggleFollow,
    addReview,
  } = useAtlas();

  const [rating, setRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewBody, setReviewBody] = useState("");

  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-2xl text-[#202124]">Product Not Found</h1>
        <p className="text-sm text-[#5F6368] mt-2">
          This product may have been moved or is awaiting editorial approval.
        </p>
        <Link
          href="/rankings"
          className="mt-5 px-5 py-2.5 rounded-full bg-[#1A73E8] text-white text-xs font-semibold"
        >
          Back to Global Rankings
        </Link>
      </div>
    );
  }

  const video = videos.find((v) => v.productId === product.id);
  const developer = profiles.find((pr) => pr.id === product.developerId);
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const isSaved = savedProductIds.includes(product.id);
  const isFollowing = developer ? followedProfileIds.includes(developer.id) : false;

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewBody.trim()) return;
    addReview(product.id, rating, reviewTitle, reviewBody);
    setReviewTitle("");
    setReviewBody("");
    setRating(5);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#202124]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-8">
        <Link
          href="/rankings"
          className="inline-flex items-center gap-2 text-xs text-[#5F6368] hover:text-[#202124] transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Global Rankings</span>
        </Link>

        {/* Hero Dossier Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-start gap-4">
              <div
                className={`w-16 h-16 rounded-2xl ${product.logoBg} flex items-center justify-center font-serif font-bold text-white text-xl shadow-md shrink-0`}
              >
                {product.logoText}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E8F0FE] text-[#1A73E8] text-[11px] font-mono font-semibold">
                    #{product.rankPosition} {product.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F1F3F4] text-[#5F6368] text-[11px] uppercase">
                    {product.type}
                  </span>
                  {product.isSponsored && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FEF7E0] border border-[#FBBC04]/40 text-[#B06000] text-[11px] font-mono uppercase font-semibold">
                      Sponsored
                    </span>
                  )}
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#202124] tracking-tight">
                  {product.name}
                </h1>
                <p className="text-base text-[#5F6368] mt-1.5">{product.tagline}</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={product.downloadUrl || product.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A73E8] hover:bg-[#1557B0] text-white font-semibold text-sm transition-all shadow-sm"
              >
                {product.type === "app" ? (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download App</span>
                  </>
                ) : (
                  <>
                    <ExternalLink className="w-4 h-4" />
                    <span>Visit Website</span>
                  </>
                )}
              </a>
              <button
                onClick={() => toggleSave(product.id)}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full border text-sm font-medium transition-colors ${
                  isSaved
                    ? "bg-[#E8F0FE] border-[#1A73E8]/40 text-[#1A73E8]"
                    : "bg-white border-[#DADCE0] text-[#202124] hover:bg-[#F1F3F4]"
                }`}
              >
                <Bookmark
                  className={`w-4 h-4 ${isSaved ? "fill-[#1A73E8]" : ""}`}
                />
                <span>{isSaved ? "Saved" : "Save"}</span>
              </button>
            </div>

            {/* Telemetry Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl google-card">
                <div className="text-[11px] font-mono uppercase text-[#5F6368]">
                  PLAZZA Rating
                </div>
                <div className="flex items-center gap-1.5 mt-1 text-xl font-serif font-semibold text-[#202124]">
                  <Star className="w-4 h-4 fill-[#FBBC04] text-[#FBBC04]" />
                  <span>{product.ratingAvg.toFixed(2)}</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl google-card">
                <div className="text-[11px] font-mono uppercase text-[#5F6368]">
                  Reviews
                </div>
                <div className="flex items-center gap-1.5 mt-1 text-xl font-serif font-semibold text-[#202124]">
                  <MessageSquare className="w-4 h-4 text-[#1A73E8]" />
                  <span>{product.reviewCount.toLocaleString()}</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl google-card">
                <div className="text-[11px] font-mono uppercase text-[#5F6368]">
                  30d Growth
                </div>
                <div className="flex items-center gap-1.5 mt-1 text-xl font-serif font-semibold text-[#137333]">
                  <TrendingUp className="w-4 h-4" />
                  <span>+{product.growthRate}%</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl google-card">
                <div className="text-[11px] font-mono uppercase text-[#5F6368]">
                  Views
                </div>
                <div className="flex items-center gap-1.5 mt-1 text-xl font-serif font-semibold text-[#202124]">
                  <Eye className="w-4 h-4 text-[#5F6368]" />
                  <span>{(product.viewsCount / 1000).toFixed(0)}k</span>
                </div>
              </div>
            </div>

            {/* Description & Metadata */}
            <div className="p-6 rounded-2xl google-card space-y-4">
              <h2 className="text-xs font-mono uppercase tracking-wider text-[#1A73E8] font-semibold">
                Editorial Overview
              </h2>
              <p className="text-sm text-[#3C4043] leading-relaxed">
                {product.description}
              </p>
              <div className="pt-4 border-t border-[#E8EAED] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[#5F6368] block mb-1">Pricing Model</span>
                  <span className="text-[#202124] font-medium">{product.pricing}</span>
                </div>
                <div>
                  <span className="text-[#5F6368] block mb-1">Supported Platforms</span>
                  <div className="flex flex-wrap gap-1.5">
                    {product.platforms.map((pl) => (
                      <span
                        key={pl}
                        className="px-2.5 py-0.5 rounded-full bg-[#F1F3F4] text-[#3C4043]"
                      >
                        {pl}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Developer Card */}
            {developer && (
              <div className="p-5 rounded-2xl google-card flex items-center justify-between gap-4">
                <Link
                  href={`/creators/${developer.username}`}
                  className="flex items-center gap-3.5 group min-w-0"
                >
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${developer.avatarColor} flex items-center justify-center font-bold text-white text-sm shrink-0`}
                  >
                    {developer.avatarInitials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-[#202124] group-hover:text-[#1A73E8] transition-colors truncate">
                        {developer.displayName}
                      </span>
                      {developer.verified && (
                        <CheckCircle2 className="w-4 h-4 text-[#1A73E8] shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-[#5F6368] truncate">
                      @{developer.username} ·{" "}
                      {developer.followersCount.toLocaleString()} followers
                    </p>
                  </div>
                </Link>
                <button
                  onClick={() => toggleFollow(developer.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all shrink-0 ${
                    isFollowing
                      ? "bg-[#F1F3F4] text-[#202124] border border-[#DADCE0]"
                      : "bg-[#1A73E8] text-white hover:bg-[#1557B0]"
                  }`}
                >
                  {isFollowing ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Following</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Follow Studio</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Live Showcase Preview */}
          <div className="lg:col-span-5">
            {video && (
              <div className="rounded-3xl overflow-hidden border border-[#DADCE0] bg-[#0E1015] aspect-[9/14] max-h-[560px] w-full relative shadow-xl">
                <VideoMotionStage
                  video={video}
                  product={product}
                  isPlaying={true}
                  isMuted={true}
                />
                <div className="absolute bottom-4 inset-x-4 p-3.5 rounded-2xl bg-black/75 backdrop-blur-md border border-white/15">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#8AB4F8]">
                    Featured Showcase
                  </div>
                  <div className="text-xs font-medium text-white mt-0.5">
                    {video.title}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Product Reviews & Discussions */}
        <section className="mt-12 pt-10 border-t border-[#E8EAED] grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-2xl font-semibold text-[#202124]">
              Write a Review
            </h2>
            <p className="text-xs text-[#5F6368] mt-1 mb-5">
              Share your verified experience to help inform the PLAZZA Global Index.
            </p>
            <form
              onSubmit={handleReviewSubmit}
              className="p-5 rounded-2xl google-card space-y-4"
            >
              <div>
                <label className="text-xs font-medium text-[#5F6368] block mb-2">
                  Rating
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1"
                      aria-label={`Rate ${star} stars`}
                    >
                      <Star
                        className={`w-6 h-6 transition-colors ${
                          star <= rating
                            ? "fill-[#FBBC04] text-[#FBBC04]"
                            : "text-[#DADCE0]"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-[#5F6368] block mb-1.5">
                  Headline
                </label>
                <input
                  type="text"
                  required
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="Summarize your verdict..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#DADCE0] text-sm text-[#202124] placeholder:text-[#80868B] focus:outline-none focus:bg-white focus:border-[#1A73E8]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#5F6368] block mb-1.5">
                  Detailed Review
                </label>
                <textarea
                  rows={4}
                  required
                  value={reviewBody}
                  onChange={(e) => setReviewBody(e.target.value)}
                  placeholder="What stands out? Performance, UX, pricing, reliability..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#DADCE0] text-sm text-[#202124] placeholder:text-[#80868B] focus:outline-none focus:bg-white focus:border-[#1A73E8]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-[#1A73E8] hover:bg-[#1557B0] text-white font-semibold text-sm transition-colors"
              >
                Publish Review
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#202124]">
              Community Reviews ({productReviews.length})
            </h2>

            {productReviews.length === 0 ? (
              <div className="p-8 rounded-2xl google-card text-center text-sm text-[#5F6368]">
                Be the first to publish a review for {product.name}.
              </div>
            ) : (
              productReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-5 rounded-2xl google-card space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#202124]">
                        {rev.authorName}
                      </span>
                      {rev.authorVerified && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1A73E8]" />
                      )}
                      <span className="text-xs text-[#5F6368]">
                        @{rev.authorUsername}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < rev.rating
                              ? "fill-[#FBBC04] text-[#FBBC04]"
                              : "text-[#DADCE0]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold text-[#202124]">{rev.title}</h3>
                  <p className="text-sm text-[#3C4043] leading-relaxed">{rev.body}</p>
                  <div className="pt-2 flex items-center gap-2 text-xs text-[#5F6368]">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{rev.helpfulCount} found this helpful</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
