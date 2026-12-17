"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Shield, Sparkles } from "lucide-react";
import { useAtlas } from "@/components/AtlasProvider";
import { AtlasLogo } from "@/components/AtlasLogo";

export default function AuthPage() {
  const router = useRouter();
  const {
    signInWithEmail,
    signUpWithEmail,
    signInWithOAuth,
    signInWithMagicLink,
    sendPasswordReset,
    signInDemo,
    isSupabaseLive,
  } = useAtlas();
  const [mode, setMode] = useState<"signin" | "signup" | "magic">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("error") === "auth_callback_failed") {
      setError("Authentication callback failed. Please try signing in again.");
    }
  }, []);

  const getNextPath = (fallback: string) => {
    if (typeof window === "undefined") return fallback;
    const next = new URLSearchParams(window.location.search).get("next");
    return next && next.startsWith("/") ? next : fallback;
  };

  const handleModeChange = (nextMode: "signin" | "signup" | "magic") => {
    setMode(nextMode);
    setError(null);
    setNotice(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setLoading(true);
    if (mode === "signin") {
      const res = await signInWithEmail(email, password);
      if (res.error) setError(res.error);
      else router.push(getNextPath("/profile"));
    } else if (mode === "signup") {
      const res = await signUpWithEmail(email, password, displayName, username);
      if (res.error) setError(res.error);
      else if (res.needsConfirmation) {
        setNotice("Account created! Check your email for the confirmation link.");
      } else {
        router.push(getNextPath("/profile"));
      }
    } else {
      const res = await signInWithMagicLink(email, getNextPath("/profile"));
      if (res.error) setError(res.error);
      else if (isSupabaseLive) {
        setNotice("Magic sign-in link sent! Check your inbox.");
      } else {
        router.push(getNextPath("/profile"));
      }
    }
    setLoading(false);
  };

  const handleForgotPassword = async () => {
    setError(null);
    setNotice(null);
    if (!email.trim()) {
      setError("Enter your email address first to reset your password.");
      return;
    }
    setLoading(true);
    const res = await sendPasswordReset(email.trim());
    if (res.error) setError(res.error);
    else setNotice("Password reset link sent. Check your email.");
    setLoading(false);
  };

  const handleOAuth = async (
    provider: "google" | "apple" | "azure" | "github" | "discord"
  ) => {
    setError(null);
    setOauthLoading(provider);
    const res = await signInWithOAuth(provider, getNextPath("/profile"));
    if (res.error) {
      setError(
        res.error.toLowerCase().includes("not enabled") ||
          res.error.toLowerCase().includes("unsupported provider")
          ? `${provider === "azure" ? "Microsoft" : provider.charAt(0).toUpperCase() + provider.slice(1)} sign-in needs to be enabled in Supabase Dashboard → Authentication → Providers.`
          : res.error
      );
      setOauthLoading(null);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center px-4 py-12 bg-[#F4F7FF]">
      {/* Light-Mode Logo-Coloured Liquid Glass Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Airy ice-white / pearl base */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(145deg, #FAFCFF 0%, #EDF3FF 48%, #F4EEFF 100%)",
          }}
        />

        {/* Liquid Blob 1: Plazza Electric Violet / Magenta */}
        <div
          className="absolute -top-[18%] -left-[12%] w-[62vw] h-[62vw] max-w-[820px] max-h-[820px] rounded-[44%_56%_62%_38%/48%_40%_60%_52%] opacity-65 blur-[68px] will-change-transform"
          style={{
            background:
              "radial-gradient(circle at 38% 38%, #E879F9 0%, #A855F7 44%, #C4B5FD 78%, transparent 100%)",
            animation: "plazzaLiquidA 22s ease-in-out infinite alternate",
          }}
        />

        {/* Liquid Blob 2: Plazza Luminous Cyan / Aqua */}
        <div
          className="absolute -top-[14%] -right-[10%] w-[58vw] h-[58vw] max-w-[780px] max-h-[780px] rounded-[58%_42%_38%_62%/42%_58%_42%_58%] opacity-70 blur-[64px] will-change-transform"
          style={{
            background:
              "radial-gradient(circle at 60% 35%, #67E8F9 0%, #22D3EE 40%, #93C5FD 78%, transparent 100%)",
            animation: "plazzaLiquidB 26s ease-in-out infinite alternate",
          }}
        />

        {/* Liquid Blob 3: Plazza Royal Cobalt Blue */}
        <div
          className="absolute -bottom-[24%] left-[16%] w-[72vw] h-[58vw] max-w-[920px] max-h-[720px] rounded-[52%_48%_60%_40%/60%_42%_58%_40%] opacity-60 blur-[72px] will-change-transform"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, #60A5FA 0%, #3B82F6 44%, #A78BFA 80%, transparent 100%)",
            animation: "plazzaLiquidC 20s ease-in-out infinite alternate",
          }}
        />

        {/* Frosted liquid glass wave ribbons with specular white sheen */}
        <svg
          className="absolute inset-0 w-full h-full opacity-75"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="plazzaLightWave1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
              <stop offset="50%" stopColor="#BAE6FD" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#E9D5FF" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="plazzaLightWave2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.78" />
              <stop offset="55%" stopColor="#DBEAFE" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#CFFAFE" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <path
            d="M-80,250 C240,105 530,395 870,220 C1160,70 1340,210 1520,135 L1520,960 L-80,960 Z"
            fill="url(#plazzaLightWave1)"
            opacity="0.55"
          />
          <path
            d="M-60,550 C290,695 620,375 980,525 C1225,625 1375,465 1520,515 L1520,960 L-60,960 Z"
            fill="url(#plazzaLightWave2)"
            opacity="0.65"
          />
        </svg>

        {/* Soft frosted glass diffusion veil */}
        <div
          className="absolute inset-0 backdrop-blur-[14px]"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.14) 100%)",
          }}
        />
      </div>

      <style jsx>{`
        @keyframes plazzaLiquidA {
          0% {
            transform: translate3d(0%, 0%, 0) scale(1) rotate(0deg);
          }
          100% {
            transform: translate3d(12%, 10%, 0) scale(1.12) rotate(18deg);
          }
        }
        @keyframes plazzaLiquidB {
          0% {
            transform: translate3d(0%, 0%, 0) scale(1) rotate(0deg);
          }
          100% {
            transform: translate3d(-14%, 12%, 0) scale(1.14) rotate(-16deg);
          }
        }
        @keyframes plazzaLiquidC {
          0% {
            transform: translate3d(0%, 0%, 0) scale(1) rotate(0deg);
          }
          100% {
            transform: translate3d(6%, -12%, 0) scale(1.1) rotate(10deg);
          }
        }
      `}</style>

      <div className="relative z-10 w-full max-w-md p-7 sm:p-8 rounded-3xl bg-white/85 backdrop-blur-2xl border border-white/95 shadow-[0_24px_70px_rgba(37,99,235,0.14),0_4px_24px_rgba(15,23,42,0.06)] space-y-6">
        <div className="text-center">
          <AtlasLogo size="lg" className="mx-auto mb-4" />
          <h1 className="font-serif text-3xl font-semibold text-[#202124]">
            {mode === "signin" ? "Welcome to PLAZZA" : "Join PLAZZA"}
          </h1>
          <p className="text-xs text-[#5F6368] mt-1.5">
            The home of digital discovery.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-[#F1F3F4]">
          <button
            type="button"
            onClick={() => handleModeChange("signin")}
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
            onClick={() => handleModeChange("signup")}
            className={`py-2 rounded-full text-xs font-semibold transition-colors ${
              mode === "signup"
                ? "bg-[#1D4ED8] text-white font-semibold shadow-xs"
                : "text-[#5F6368] hover:text-[#202124]"
            }`}
          >
            Create Account
          </button>
          <button
            type="button"
            onClick={() => handleModeChange("magic")}
            className={`py-2 rounded-full text-xs font-semibold transition-colors ${
              mode === "magic"
                ? "bg-[#1D4ED8] text-white font-semibold shadow-xs"
                : "text-[#5F6368] hover:text-[#202124]"
            }`}
          >
            Magic Link
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-[#FCE8E6] text-xs text-[#C5221F]">
            {error}
          </div>
        )}

        {notice && (
          <div className="p-3 rounded-xl bg-[#E6F4EA] text-xs text-[#137333]">
            {notice}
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

          {mode !== "magic" && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs text-[#5F6368]">Password</label>
                {mode === "signin" && (
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FA] border border-[#DADCE0] text-sm text-[#202124] focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-semibold text-sm transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
          >
            {mode === "magic" && <Mail className="w-4 h-4" />}
            <span>
              {loading
                ? "Authenticating..."
                : mode === "signin"
                ? "Sign In"
                : mode === "signup"
                ? "Create PLAZZA Account"
                : "Send Magic Link"}
            </span>
          </button>
        </form>

        {/* Social / OAuth Sign-In (set SHOW_OAUTH_PROVIDERS to true after configuring providers in Supabase) */}
        {false && (
        <div className="space-y-3 pt-2">
          <div className="relative flex items-center justify-center">
            <div className="border-t border-[#E8EAED] w-full" />
            <span className="bg-white px-3 text-xs font-semibold text-[#5F6368] shrink-0">
              Or continue with
            </span>
            <div className="border-t border-[#E8EAED] w-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              type="button"
              disabled={oauthLoading !== null}
              onClick={() => handleOAuth("google")}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#F8F9FA] hover:bg-[#F1F3F4] border border-[#DADCE0] text-xs font-semibold text-[#202124] transition-colors cursor-pointer disabled:opacity-50"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.39 3.62v3.01h3.87c2.26-2.08 3.58-5.15 3.58-8.84z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.87-3.01c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.11A12 12 0 0 0 12 24z" />
                <path fill="#FBBC05" d="M5.27 14.27A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.27V6.62H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.38l4-3.11z" />
                <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.62l4 3.11C6.22 6.88 8.87 4.77 12 4.77z" />
              </svg>
              <span>{oauthLoading === "google" ? "..." : "Google"}</span>
            </button>

            <button
              type="button"
              disabled={oauthLoading !== null}
              onClick={() => handleOAuth("apple")}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#0B1426] hover:bg-[#1E293B] border border-[#0B1426] text-xs font-semibold text-white transition-colors cursor-pointer disabled:opacity-50"
            >
              <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
              </svg>
              <span>{oauthLoading === "apple" ? "..." : "Apple"}</span>
            </button>

            <button
              type="button"
              disabled={oauthLoading !== null}
              onClick={() => handleOAuth("azure")}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#F8F9FA] hover:bg-[#F1F3F4] border border-[#DADCE0] text-xs font-semibold text-[#202124] transition-colors cursor-pointer disabled:opacity-50"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="2" width="9" height="9" fill="#F25022" />
                <rect x="13" y="2" width="9" height="9" fill="#7FBA00" />
                <rect x="2" y="13" width="9" height="9" fill="#00A4EF" />
                <rect x="13" y="13" width="9" height="9" fill="#FFB900" />
              </svg>
              <span>{oauthLoading === "azure" ? "..." : "Microsoft"}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={oauthLoading !== null}
              onClick={() => handleOAuth("github")}
              className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#F8F9FA] hover:bg-[#F1F3F4] border border-[#DADCE0] text-xs font-semibold text-[#202124] transition-colors cursor-pointer disabled:opacity-50"
            >
              <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>{oauthLoading === "github" ? "..." : "GitHub"}</span>
            </button>

            <button
              type="button"
              disabled={oauthLoading !== null}
              onClick={() => handleOAuth("discord")}
              className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#EEF2FF] hover:bg-[#E0E7FF] border border-[#C7D2FE] text-xs font-semibold text-[#3730A3] transition-colors cursor-pointer disabled:opacity-50"
            >
              <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
              <span>{oauthLoading === "discord" ? "..." : "Discord"}</span>
            </button>
          </div>
        </div>
        )}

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
