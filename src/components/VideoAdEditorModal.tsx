"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Check,
  Heart,
  MessageCircle,
  Play,
  Share2,
  Upload,
  Video,
  X,
} from "lucide-react";

type CardTheme = "navy" | "violet" | "emerald" | "obsidian";

const ACCENT_PRESETS = [
  "#1D4ED8",
  "#7C3AED",
  "#0EA5E9",
  "#10B981",
  "#F97316",
  "#0B1426",
];

const THEME_OPTIONS: { id: CardTheme; label: string; bg: string }[] = [
  {
    id: "navy",
    label: "Navy",
    bg: "bg-gradient-to-br from-[#071124] via-[#0B1E3D] to-[#050B16]",
  },
  {
    id: "violet",
    label: "Violet",
    bg: "bg-gradient-to-br from-[#190B33] via-[#2E1065] to-[#090514]",
  },
  {
    id: "emerald",
    label: "Emerald",
    bg: "bg-gradient-to-br from-[#032118] via-[#064E3B] to-[#02120D]",
  },
  {
    id: "obsidian",
    label: "Obsidian",
    bg: "bg-gradient-to-br from-[#111827] via-[#1F2937] to-[#030712]",
  },
];

export interface VideoAdEditorResult {
  videoUrl: string | null;
  videoFileName: string | null;
  videoFile: File | null;
  hook: string;
  ctaText: string;
  accentColor: string;
  cardTheme: CardTheme;
}

export function VideoAdEditorModal({
  isOpen,
  productName,
  initialVideoUrl,
  initialVideoFileName,
  initialVideoFile,
  initialHook,
  initialCtaText,
  initialAccentColor,
  initialCardTheme,
  onClose,
  onDone,
}: {
  isOpen: boolean;
  productName: string;
  initialVideoUrl: string | null;
  initialVideoFileName: string | null;
  initialVideoFile: File | null;
  initialHook: string;
  initialCtaText: string;
  initialAccentColor: string;
  initialCardTheme: CardTheme;
  onClose: () => void;
  onDone: (result: VideoAdEditorResult) => void;
}) {
  const [videoUrl, setVideoUrl] = useState<string | null>(initialVideoUrl);
  const [videoFileName, setVideoFileName] = useState<string | null>(
    initialVideoFileName
  );
  const [videoFile, setVideoFile] = useState<File | null>(initialVideoFile);
  const [hook, setHook] = useState(initialHook);
  const [ctaText, setCtaText] = useState(initialCtaText);
  const [accentColor, setAccentColor] = useState(initialAccentColor);
  const [cardTheme, setCardTheme] = useState<CardTheme>(initialCardTheme);

  useEffect(() => {
    if (!isOpen) return;
    setVideoUrl(initialVideoUrl);
    setVideoFileName(initialVideoFileName);
    setVideoFile(initialVideoFile);
    setHook(initialHook);
    setCtaText(initialCtaText);
    setAccentColor(initialAccentColor);
    setCardTheme(initialCardTheme);
  }, [
    isOpen,
    initialVideoUrl,
    initialVideoFileName,
    initialVideoFile,
    initialHook,
    initialCtaText,
    initialAccentColor,
    initialCardTheme,
  ]);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setVideoUrl(URL.createObjectURL(file));
    setVideoFileName(file.name);
    setVideoFile(file);
  };

  const handleRemoveVideo = () => {
    setVideoUrl(null);
    setVideoFileName(null);
    setVideoFile(null);
  };

  const handleDone = () => {
    onDone({
      videoUrl,
      videoFileName,
      videoFile,
      hook,
      ctaText,
      accentColor,
      cardTheme,
    });
    onClose();
  };

  const themeBg =
    THEME_OPTIONS.find((t) => t.id === cardTheme)?.bg ?? THEME_OPTIONS[0].bg;

  return (
    <div className="fixed inset-0 z-50 bg-[#F8FAFD] flex flex-col">
      {/* Top Bar matching MagazineEditorModal */}
      <header className="h-14 shrink-0 bg-white border-b border-[#E2E8F0] px-4 sm:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-xs font-semibold text-[#0F172A] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>
          <div className="flex items-center gap-2 min-w-0">
            <Video className="w-4 h-4 text-[#1D4ED8] shrink-0" />
            <span className="text-sm font-bold text-[#0F172A] truncate">
              PLAZZA Video Ad Studio
            </span>
            <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full bg-[#EEF2FF] text-[#1D4ED8] text-xs font-semibold">
              Theatre 9:16
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDone}
          className="inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full bg-[#1D4ED8] hover:bg-[#1E40AF] text-xs font-semibold text-white shadow-sm cursor-pointer"
        >
          <Check className="w-3.5 h-3.5" />
          <span>Done</span>
        </button>
      </header>

      {/* Main Split Workspace */}
      <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left Controls */}
        <aside className="lg:col-span-5 bg-white border-b lg:border-b-0 lg:border-r border-[#E2E8F0] p-5 sm:p-7 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-[#0F172A]">
                Upload Theatre Video
              </label>
              {videoFileName && (
                <button
                  type="button"
                  onClick={handleRemoveVideo}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Remove
                </button>
              )}
            </div>

            <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#CBD5E1] hover:border-[#1D4ED8] bg-[#F8FAFD] hover:bg-[#F0F6FF] p-6 text-center cursor-pointer transition-colors">
              <div className="w-10 h-10 rounded-full bg-[#EEF2FF] text-[#1D4ED8] flex items-center justify-center">
                <Upload className="w-4 h-4" />
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#0B1426]">
                {videoFileName
                  ? `Loaded: ${videoFileName}`
                  : "Drop MP4 or MOV video"}
              </div>
              <div className="text-xs text-[#64748B]">
                Recommended 9:16 portrait video for PLAZZA Theatre
              </div>
              <input
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0F172A] mb-1.5">
              Video Hook / Caption
            </label>
            <textarea
              rows={3}
              value={hook}
              onChange={(e) => setHook(e.target.value)}
              placeholder="Write a punchy hook that appears over your Theatre video..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0F172A] mb-1.5">
              CTA Button Label
            </label>
            <input
              type="text"
              value={ctaText}
              onChange={(e) => setCtaText(e.target.value)}
              placeholder="Open App"
              className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFD] border border-[#E2E8F0] text-sm text-[#0F172A] focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {["Open App", "Try Free", "Download", "Visit Site"].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setCtaText(preset)}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    ctaText === preset
                      ? "bg-[#0B1426] text-white"
                      : "bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0F172A] mb-2">
              Accent Color
            </label>
            <div className="flex flex-wrap items-center gap-2">
              {ACCENT_PRESETS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setAccentColor(hex)}
                  style={{ backgroundColor: hex }}
                  aria-label={`Select accent color ${hex}`}
                  className={`w-7 h-7 rounded-full transition-transform cursor-pointer ${
                    accentColor === hex
                      ? "ring-2 ring-offset-2 ring-[#0B1426] scale-110"
                      : "hover:scale-105"
                  }`}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0F172A] mb-2">
              Card Backdrop
            </label>
            <div className="grid grid-cols-4 gap-2">
              {THEME_OPTIONS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setCardTheme(t.id)}
                  className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    cardTheme === t.id
                      ? "bg-[#0B1426] text-white border-[#0B1426]"
                      : "bg-[#F8FAFD] text-[#475569] border-[#E2E8F0] hover:bg-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Live 9:16 Theatre Preview */}
        <main className="lg:col-span-7 flex flex-col items-center justify-center p-6 sm:p-10 bg-[#F1F5F9]">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-3">
            Live Theatre Preview
          </div>
          <div
            className={`relative w-full max-w-[330px] aspect-[9/16] rounded-[28px] overflow-hidden text-white shadow-[0_24px_60px_-14px_rgba(11,20,38,0.45)] border border-white/15 flex flex-col justify-between p-5 ${themeBg}`}
          >
            {videoUrl ? (
              <video
                src={videoUrl}
                autoPlay
                loop
                muted
                playsInline
                controls
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <div
                  style={{ backgroundColor: accentColor }}
                  className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg mb-3"
                >
                  <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                </div>
                <div className="text-sm font-bold text-white/90">
                  {productName || "Your App"} Showcase
                </div>
                <div className="text-xs text-white/60 mt-1">
                  Upload a video on the left to preview it live
                </div>
              </div>
            )}

            <div className="relative z-10 flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md text-xs font-semibold">
                PLAZZA Theatre
              </span>
              <div className="flex flex-col gap-2 items-center text-white/85">
                <Heart className="w-4 h-4" />
                <MessageCircle className="w-4 h-4" />
                <Bookmark className="w-4 h-4" />
                <Share2 className="w-4 h-4" />
              </div>
            </div>

            <div className="relative z-10 space-y-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent -mx-5 -mb-5 p-5 pt-10">
              <div>
                <div className="text-sm font-extrabold">
                  {productName || "Your App"}
                </div>
                <p className="text-xs text-white/85 line-clamp-2 mt-0.5">
                  {hook || "Your Theatre video hook appears here."}
                </p>
              </div>
              <div
                style={{ backgroundColor: accentColor }}
                className="w-full py-2.5 rounded-full text-xs font-bold text-white flex items-center justify-center gap-1.5 shadow-md"
              >
                <span>{ctaText || "Open App"}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
