"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Sparkles } from "lucide-react";
import { useAtlas } from "@/components/AtlasProvider";
import { AtlasLogo } from "@/components/AtlasLogo";

export default function AuthPage() {
  const router = useRouter();
  const { signInWithEmail, signUpWithEmail, signInDemo, isSupabaseLive } = useAtlas();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const getNextPath = (fallback: string) => {
    if (typeof window === "undefined") return fallback;
    const next = new URLSearchParams(window.location.search).get("next");
    return next && next.startsWith("/") ? next : fallback;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    if (mode === "signin") {
      const res = await signInWithEmail(email, password);
      if (res.error) setError(res.error);
      else router.push(getNextPath("/profile"));
    } else {
      const res = await signUpWithEmail(email, password, displayName, username);
      if (res.error) setError(res.error);
      else router.push(getNextPath("/profile"));
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#F8F9FA]">
      <div className="w-full max-w-md p-7 sm:p-8 rounded-3xl google-card space-y-6">
        <div className="text-center">
          <AtlasLogo size="lg" className="mx-auto mb-4" />
          <h1 className="font-serif text-3xl font-semibold text-[#202124]">
            {mode === "signin" ? "Welcome to PLAZZA" : "Join PLAZZA"}
          </h1>
          <p className="text-xs text-[#5F6368] mt-1.5">
            The home of digital discovery.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-[#F1F3F4]">
          <button
            type="button"
            onClick={() => setMode("signin")}
            className={`py-2 rounded-full text-xs font-semibold transition-colors ${
              mode === "signin"
                ? "bg-[#1D4ED8] text-white font-semibold shadow-xs"
                : "text-[#5F6368] hover:text-[#202124]"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode("signup")}
            className={`py-2 rounded-full text-xs font-semibold transition-colors ${
              mode === "signup"
                ? "bg-[#1D4ED8] text-white font-semibold shadow-xs"
                : "text-[#5F6368] hover:text-[#202124]"
            }`}
          >
            Create Account
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-[#FCE8E6] text-xs text-[#C5221F]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-[#5F6368] block mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Elena Vance"
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#DADCE0] text-sm text-[#202124] focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
                />
              </div>
              <div>
                <label className="text-xs text-[#5F6368] block mb-1">
                  Username
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="elena_v"
                  className="w-full px-3 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#DADCE0] text-sm text-[#202124] focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-xs text-[#5F6368] block mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#DADCE0] text-sm text-[#202124] focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
            />
          </div>

          <div>
            <label className="text-xs text-[#5F6368] block mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#DADCE0] text-sm text-[#202124] focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm transition-all disabled:opacity-50"
          >
            {loading
              ? "Authenticating..."
              : mode === "signin"
              ? "Sign In"
              : "Create PLAZZA Account"}
          </button>
        </form>

        {!isSupabaseLive && (
          <div className="pt-4 border-t border-[#E8EAED] space-y-2.5">
            <div className="text-xs font-mono uppercase tracking-wider text-[#5F6368] text-center">
              Instant Demo Access
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  signInDemo("user");
                  router.push(getNextPath("/profile"));
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#F1F3F4] hover:bg-[#E8EAED] text-xs font-semibold text-[#202124]"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#1D4ED8]" />
                <span>Demo Member</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  signInDemo("admin");
                  router.push("/admin");
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#F1F3F4] hover:bg-[#E8EAED] text-xs font-semibold text-[#202124]"
              >
                <Shield className="w-3.5 h-3.5 text-[#1D4ED8]" />
                <span>Demo Admin</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
