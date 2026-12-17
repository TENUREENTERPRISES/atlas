"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Check,
  X,
  TrendingUp,
  Layers,
  Clock,
  Megaphone,
  ExternalLink,
} from "lucide-react";
import { useAtlas } from "@/components/AtlasProvider";

export default function AdminDashboardPage() {
  const {
    products,
    campaigns,
    reviews,
    moderateProduct,
    updateCampaignStatus,
  } = useAtlas();

  const pendingProducts = products.filter((p) => p.status === "pending");
  const approvedProducts = products.filter((p) => p.status === "approved");
  const activeCampaigns = campaigns.filter((c) => c.status === "active");
  const totalAdRevenue = campaigns
    .filter((c) => c.status !== "paused")
    .reduce((sum, c) => sum + c.budgetUsd, 0);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#202124]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF2FF] text-[#1D4ED8] text-xs font-mono uppercase tracking-[0.14em] font-semibold mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Editorial & Operations</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#202124]">
              PLAZZA Admin Console
            </h1>
            <p className="text-sm text-[#5F6368] mt-1">
              Moderate developer submissions, manage sponsored campaigns, and oversee
              index integrity.
            </p>
          </div>
          <Link
            href="/rankings"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#DADCE0] text-xs font-semibold text-[#202124] hover:bg-[#F1F3F4]"
          >
            <span>View Live Rankings</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl google-card">
            <div className="flex items-center justify-between text-[#5F6368] text-xs mb-2">
              <span>Indexed Products</span>
              <Layers className="w-4 h-4 text-[#1D4ED8]" />
            </div>
            <div className="text-3xl font-serif font-semibold text-[#202124]">
              {approvedProducts.length}
            </div>
            <div className="text-xs text-[#137333] font-mono mt-1">
              Live in Global Index
            </div>
          </div>

          <div className="p-5 rounded-2xl google-card">
            <div className="flex items-center justify-between text-[#5F6368] text-xs mb-2">
              <span>Pending Review</span>
              <Clock className="w-4 h-4 text-[#FBBC04]" />
            </div>
            <div className="text-3xl font-serif font-semibold text-[#202124]">
              {pendingProducts.length}
            </div>
            <div className="text-xs text-[#B06000] font-mono mt-1">
              Awaiting moderation
            </div>
          </div>

          <div className="p-5 rounded-2xl google-card">
            <div className="flex items-center justify-between text-[#5F6368] text-xs mb-2">
              <span>Active Sponsors</span>
              <Megaphone className="w-4 h-4 text-[#1D4ED8]" />
            </div>
            <div className="text-3xl font-serif font-semibold text-[#202124]">
              {activeCampaigns.length}
            </div>
            <div className="text-xs text-[#5F6368] font-mono mt-1">
              ${totalAdRevenue.toLocaleString()} pipeline
            </div>
          </div>

          <div className="p-5 rounded-2xl google-card">
            <div className="flex items-center justify-between text-[#5F6368] text-xs mb-2">
              <span>Community Reviews</span>
              <TrendingUp className="w-4 h-4 text-[#34A853]" />
            </div>
            <div className="text-3xl font-serif font-semibold text-[#202124]">
              {(
                products.reduce((acc, p) => acc + p.reviewCount, 0) +
                reviews.length
              ).toLocaleString()}
            </div>
            <div className="text-xs text-[#5F6368] font-mono mt-1">
              Verified feedback
            </div>
          </div>
        </div>

        {/* Pending Advertisements Queue */}
        <section className="rounded-3xl google-card overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E8EAED] flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#202124]">
                Pending Advertisements
              </h2>
              <p className="text-xs text-[#5F6368]">
                Completed ad payments awaiting admin approval before going live on Theatre, Magazines &amp; Rankings.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#FEF7E0] text-[#B06000] text-xs font-mono font-semibold">
              {pendingProducts.length} Pending
            </span>
          </div>

          {pendingProducts.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#5F6368]">
              No pending advertisements right now. All paid submissions have been reviewed.
            </div>
          ) : (
            <div className="divide-y divide-[#E8EAED]">
              {pendingProducts.map((product) => (
                <div
                  key={product.id}
                  className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    {product.iconUrl ? (
                      <img
                        src={product.iconUrl}
                        alt={product.name}
                        className="w-11 h-11 rounded-xl object-cover shrink-0 border border-[#E8EAED]"
                      />
                    ) : (
                      <div
                        className={`w-11 h-11 rounded-xl ${product.logoBg} flex items-center justify-center font-serif font-bold text-white text-sm shrink-0`}
                      >
                        {product.logoText}
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-[#202124]">
                          {product.name}
                        </span>
                        <span className="text-xs uppercase px-2 py-0.5 rounded bg-[#F1F3F4] text-[#5F6368]">
                          {product.type}
                        </span>
                        <span className="text-xs uppercase px-2 py-0.5 rounded bg-[#EEF2FF] text-[#1D4ED8] font-semibold">
                          {product.category}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-[#E6F4EA] text-[#137333] font-semibold">
                          Paid · £{(product.subscription?.monthlySpend ?? 0).toLocaleString()}/mo
                        </span>
                      </div>
                      <p className="text-xs text-[#3C4043] mt-1">{product.tagline}</p>
                      <p className="text-xs text-[#5F6368] mt-1">
                        Submitted by {product.developerName} · {product.websiteUrl}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => moderateProduct(product.id, "approved")}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E6F4EA] hover:bg-[#CEEAD6] text-[#137333] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Approve</span>
                    </button>
                    <button
                      onClick={() => moderateProduct(product.id, "rejected")}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FCE8E6] hover:bg-[#FAD2CF] text-[#C5221F] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Reject</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Sponsored Campaigns */}
        <section className="rounded-3xl google-card overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E8EAED]">
            <h2 className="font-serif text-xl font-semibold text-[#202124]">
              Sponsored Advertising Campaigns
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E8EAED] text-xs font-mono uppercase text-[#5F6368] bg-[#F8F9FA]">
                  <th className="py-3 px-5">Product / Sponsor</th>
                  <th className="py-3 px-4">Tier</th>
                  <th className="py-3 px-4">Budget</th>
                  <th className="py-3 px-4">Impressions</th>
                  <th className="py-3 px-4">Clicks</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EAED] text-sm">
                {campaigns.map((camp) => (
                  <tr key={camp.id} className="hover:bg-[#F8F9FA]">
                    <td className="py-3.5 px-5">
                      <div className="font-semibold text-[#202124]">
                        {camp.productName}
                      </div>
                      <div className="text-xs text-[#5F6368]">
                        {camp.sponsorName} · {camp.contactEmail}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 uppercase font-mono text-xs text-[#1D4ED8] font-semibold">
                      {camp.tier}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#202124]">
                      ${camp.budgetUsd.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#5F6368]">
                      {camp.impressions.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#5F6368]">
                      {camp.clicks.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-mono uppercase font-semibold ${
                          camp.status === "active"
                            ? "bg-[#E6F4EA] text-[#137333]"
                            : camp.status === "pending"
                            ? "bg-[#FEF7E0] text-[#B06000]"
                            : "bg-[#F1F3F4] text-[#5F6368]"
                        }`}
                      >
                        {camp.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      {camp.status !== "active" ? (
                        <button
                          onClick={() => updateCampaignStatus(camp.id, "active")}
                          className="px-3.5 py-1.5 rounded-full bg-[#1D4ED8] text-white text-xs font-semibold"
                        >
                          Activate
                        </button>
                      ) : (
                        <button
                          onClick={() => updateCampaignStatus(camp.id, "paused")}
                          className="px-3.5 py-1.5 rounded-full bg-[#F1F3F4] text-[#5F6368] text-xs font-semibold hover:text-[#202124]"
                        >
                          Pause
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
