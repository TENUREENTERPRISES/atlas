"use client";

import React from "react";

interface WaterRiseTankProps {
  raisedUsd: number;
  goalUsd: number;
  accentColor?: string;
  pulseKey?: number;
}

export function WaterRiseTank({
  raisedUsd,
  goalUsd,
  accentColor = "#1D4ED8",
  pulseKey = 0,
}: WaterRiseTankProps) {
  const rawPct = goalUsd > 0 ? (raisedUsd / goalUsd) * 100 : 0;
  const clampedPct = Math.max(4, Math.min(100, rawPct));
  const isFunded = rawPct >= 100;
  const liquidColor = isFunded ? "#34A853" : accentColor;
  const liquidSecondary = isFunded ? "#1E8E3E" : "#4285F4";

  return (
    <div className="relative h-44 w-full rounded-2xl overflow-hidden bg-[#F1F3F4] border border-[#E8EAED] shadow-inner select-none">
      {/* Measurement Scale Ticks on Right */}
      <div
        aria-hidden="true"
        className="absolute right-3 inset-y-3 z-20 flex flex-col justify-between items-end pointer-events-none"
      >
        {["100%", "75%", "50%", "25%"].map((mark) => (
          <div key={mark} className="flex items-center gap-1.5">
            <span className="text-[9px] font-mono text-[#5F6368]/75 bg-white/70 px-1 rounded">
              {mark}
            </span>
            <span className="w-2 h-px bg-[#5F6368]/40" />
          </div>
        ))}
      </div>

      {/* Rising Liquid Column (GPU-composited translate3d instead of height layout animation) */}
      <div
        className="absolute inset-x-0 bottom-0 h-full transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        style={{ transform: `translate3d(0, ${100 - clampedPct}%, 0)` }}
      >
        {/* Back Translucent Wave */}
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute -top-5 left-0 w-[200%] h-7 animate-wave-b opacity-45 pointer-events-none"
        >
          <path
            d="M0,48 C150,90 350,0 600,48 C850,96 1050,10 1200,48 L1200,120 L0,120 Z"
            fill={liquidSecondary}
          />
        </svg>

        {/* Front Primary Wave */}
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute -top-4 left-0 w-[200%] h-6 animate-wave-a pointer-events-none"
        >
          <path
            d="M0,56 C200,10 400,98 600,56 C800,14 1000,94 1200,56 L1200,120 L0,120 Z"
            fill={liquidColor}
          />
        </svg>

        {/* Solid Liquid Body with Gradient */}
        <div
          className="w-full h-full relative overflow-hidden"
          style={{
            background: `linear-gradient(180deg, ${liquidColor} 0%, ${liquidSecondary} 100%)`,
          }}
        >
          {/* Rising Micro-Bubbles */}
          <span
            key={`b1-${pulseKey}`}
            className="animate-bubble absolute bottom-2 left-[18%] w-2 h-2 rounded-full bg-white/45"
            style={{ animationDelay: "0s" }}
          />
          <span
            key={`b2-${pulseKey}`}
            className="animate-bubble absolute bottom-1 left-[42%] w-1.5 h-1.5 rounded-full bg-white/55"
            style={{ animationDelay: "1.1s" }}
          />
          <span
            key={`b3-${pulseKey}`}
            className="animate-bubble absolute bottom-3 left-[67%] w-2.5 h-2.5 rounded-full bg-white/35"
            style={{ animationDelay: "0.6s" }}
          />
          <span
            key={`b4-${pulseKey}`}
            className="animate-bubble absolute bottom-1 left-[82%] w-1.5 h-1.5 rounded-full bg-white/50"
            style={{ animationDelay: "2.1s" }}
          />
        </div>
      </div>

      {/* Specular Apple Glass Highlight Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/35 via-transparent to-black/5 z-10"
      />

      {/* Centered Floating Percentage Readout */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center pointer-events-none px-4">
        <div className="px-4 py-1.5 rounded-full bg-white/88 backdrop-blur-md border border-white shadow-sm flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              isFunded ? "bg-[#34A853]" : "bg-[#1D4ED8]"
            }`}
          />
          <span className="font-mono text-sm font-bold text-[#202124]">
            {Math.round(rawPct)}% Raised
          </span>
        </div>
      </div>
    </div>
  );
}
