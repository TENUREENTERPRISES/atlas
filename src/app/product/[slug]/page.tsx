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
  ThumbsDown,
} from "lucide-react";
import { useAtlas } from "@/components/AtlasProvider";
import { VideoMotionStage } from "@/components/VideoMotionStage";

export default function ProductProfilePage() {
  const params = useParams<{ slug: string }>();
  const {
    currentUser,
    products,
    videos,
    profiles,
    reviews,
    savedProductIds,
    followedProfileIds,
    reviewVotes,
    toggleSave,
    toggleFollow,
    addReview,
    voteReviewHelpful,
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
          className="mt-5 px-5 py-2.5 rounded-full bg-[#1D4ED8] text-white text-xs font-semibold"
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
  const isOwner = Boolean(
    currentUser &&
      (currentUser.id === product.developerId ||
        currentUser.username === product.developerUsername)
  );
  const existingUserReview = currentUser
    ? productReviews.find((r) => r.userId === currentUser.id)
    : undefined;

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isOwner || existingUserReview) return;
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
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#1D4ED8] text-xs font-mono font-semibold">
                    #{product.rankPosition} {product.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F1F3F4] text-[#5F6368] text-xs uppercase">
                    {product.type}
                  </span>
                  {product.isSponsored && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FEF7E0] border border-[#FBBC04]/40 text-[#B06000] text-xs font-mono uppercase font-semibold">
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
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm transition-all shadow-sm"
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
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-full border text-sm font-semibold transition-colors ${
                  isSaved
                    ? "bg-[#EEF2FF] border-[#1D4ED8]/40 text-[#1D4ED8]"
                    : "bg-white border-[#DADCE0] text-[#202124] hover:bg-[#F1F3F4]"
                }`}
              >
                <Bookmark
                  className={`w-4 h-4 ${isSaved ? "fill-[#1D4ED8]" : ""}`}
                />
                <span>{isSaved ? "Saved" : "Save"}</span>
              </button>
            </div>

            {/* Telemetry Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl google-card">
                <div className="text-xs font-mono uppercase text-[#5F6368]">
                  PLAZZA Rating
                </div>
                <div className="flex items-center gap-1.5 mt-1 text-xl font-serif font-semibold text-[#202124]">
                  <Star className="w-4 h-4 fill-[#FBBC04] text-[#FBBC04]" />
                  <span>{product.ratingAvg.toFixed(2)}</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl google-card">
                <div className="text-xs font-mono uppercase text-[#5F6368]">
                  Reviews
                </div>
                <div className="flex items-center gap-1.5 mt-1 text-xl font-serif font-semibold text-[#202124]">
                  <MessageSquare className="w-4 h-4 text-[#1D4ED8]" />
                  <span>{product.reviewCount.toLocaleString()}</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl google-card">
                <div className="text-xs font-mono uppercase text-[#5F6368]">
                  30d Growth
                </div>
                <div className="flex items-center gap-1.5 mt-1 text-xl font-serif font-semibold text-[#137333]">
                  <TrendingUp className="w-4 h-4" />
                  <span>+{product.growthRate}%</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl google-card">
                <div className="text-xs font-mono uppercase text-[#5F6368]">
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
              <h2 className="text-xs font-mono uppercase tracking-wider text-[#1D4ED8] font-semibold">
                Editorial Overview
              </h2>
              <p className="text-sm text-[#3C4043] leading-relaxed">
                {product.description}
              </p>
              <div className="pt-4 border-t border-[#E8EAED] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[#5F6368] block mb-1">Pricing Model</span>
                  <span className="text-[#202124] font-semibold">{product.pricing}</span>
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
                      <span className="font-semibold text-[#202124] group-hover:text-[#1D4ED8] transition-colors truncate">
                        {developer.displayName}
                      </span>
                      {developer.verified && (
                        <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] shrink-0" />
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
                      : "bg-[#1D4ED8] text-white hover:bg-[#1E40AF]"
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
                  <div className="text-xs font-mono uppercase tracking-wider text-[#38BDF8]">
                    Featured Showcase
                  </div>
                  <div className="text-xs font-semibold text-white mt-0.5">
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
            {isOwner ? (
              <div className="p-6 rounded-2xl google-card space-y-2 border border-amber-200/80 bg-amber-50/50">
                <p className="text-sm font-semibold text-[#202124]">
                  App Owner Restriction
                </p>
                <p className="text-xs text-[#5F6368] leading-relaxed">
                  As the owner of <strong>{product.name}</strong>, you cannot submit reviews or vote on review helpfulness for your own app.
                </p>
              </div>
            ) : existingUserReview ? (
              <div className="p-6 rounded-2xl google-card space-y-3 border border-[#1D4ED8]/20 bg-[#EEF2FF]/40">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#202124]">
                    Review Already Submitted
                  </span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < existingUserReview.rating
                            ? "fill-[#FBBC04] text-[#FBBC04]"
                            : "text-[#DADCE0]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-[#5F6368]">
                  Each account can submit a maximum of one review per app.
                </p>
                <div className="p-3.5 rounded-xl bg-white border border-[#E8EAED] space-y-1">
                  <p className="text-xs font-semibold text-[#202124]">
                    {existingUserReview.title}
                  </p>
                  <p className="text-xs text-[#3C4043] leading-relaxed">
                    {existingUserReview.body}
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleReviewSubmit}
                className="p-5 rounded-2xl google-card space-y-4"
              >
                <div>
                  <label className="text-xs font-semibold text-[#5F6368] block mb-2">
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
                  <label className="text-xs font-semibold text-[#5F6368] block mb-1.5">
                    Headline
                  </label>
                  <input
                    type="text"
                    required
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    placeholder="Summarize your verdict..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#DADCE0] text-sm text-[#202124] placeholder:text-[#80868B] focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#5F6368] block mb-1.5">
                    Detailed Review
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={reviewBody}
                    onChange={(e) => setReviewBody(e.target.value)}
                    placeholder="What stands out? Performance, UX, pricing, reliability..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#DADCE0] text-sm text-[#202124] placeholder:text-[#80868B] focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm transition-colors"
                >
                  Publish Review
                </button>
              </form>
            )}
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
              productReviews.map((rev) => {
                const userVote = reviewVotes[rev.id];
                const notHelpfulCount = rev.notHelpfulCount ?? 0;
                return (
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
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#1D4ED8]" />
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
                    <div className="pt-2 flex flex-wrap items-center gap-2.5">
                      <span className="text-xs text-[#5F6368] font-semibold">
                        Was this review helpful?
                      </span>
                      <button
                        type="button"
                        disabled={isOwner}
                        onClick={() => voteReviewHelpful(rev.id, "helpful")}
                        title={
                          isOwner
                            ? "App owners cannot vote on reviews for their own app"
                            : "Mark as helpful"
                        }
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold transition-colors ${
                          isOwner
                            ? "opacity-50 cursor-not-allowed bg-[#F8F9FA] border-[#E8EAED] text-[#5F6368]"
                            : userVote === "helpful"
                            ? "bg-[#EEF2FF] border-[#1D4ED8]/40 text-[#1D4ED8]"
                            : "bg-white border-[#DADCE0] text-[#3C4043] hover:bg-[#F8F9FA]"
                        }`}
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>Helpful ({rev.helpfulCount})</span>
                      </button>
                      <button
                        type="button"
                        disabled={isOwner}
                        onClick={() => voteReviewHelpful(rev.id, "not_helpful")}
                        title={
                          isOwner
                            ? "App owners cannot vote on reviews for their own app"
                            : "Mark as not helpful"
                        }
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold transition-colors ${
                          isOwner
                            ? "opacity-50 cursor-not-allowed bg-[#F8F9FA] border-[#E8EAED] text-[#5F6368]"
                            : userVote === "not_helpful"
                            ? "bg-rose-50 border-rose-300 text-rose-700"
                            : "bg-white border-[#DADCE0] text-[#3C4043] hover:bg-[#F8F9FA]"
                        }`}
                      >
                        <ThumbsDown className="w-3.5 h-3.5" />
                        <span>Not Helpful ({notHelpfulCount})</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
