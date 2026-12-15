"use client";

import React from "react";
import { LaunchIconKey } from "@/lib/launchpad-data";

export function LaunchpadAppIcon({
  iconKey,
  size = "md",
}: {
  iconKey: LaunchIconKey;
  size?: "md" | "lg";
}) {
  const box =
    size === "lg"
      ? "w-9 h-9 sm:w-14 sm:h-14 rounded-[11px] sm:rounded-[16px]"
      : "w-7 h-7 sm:w-9 sm:h-9 rounded-[8px] sm:rounded-[10px]";

  switch (iconKey) {
    case "flowspace":
      return (
        <div
          className={`${box} bg-[#13151B] flex items-center justify-center shadow-xs shrink-0`}
        >
          <svg
            viewBox="0 0 24 24"
            className={size === "lg" ? "w-7 h-7" : "w-4.5 h-4.5"}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          >
            <path d="M4.5 9.5c2.2-2.3 4.8-2.3 7.5 0s5.3 2.3 7.5 0" />
            <path d="M4.5 14.5c2.2-2.3 4.8-2.3 7.5 0s5.3 2.3 7.5 0" />
          </svg>
        </div>
      );

    case "notely":
      return (
        <div
          className={`${box} bg-[#2186F5] flex items-center justify-center shadow-xs shrink-0`}
        >
          <span
            className={`font-sans font-extrabold text-white leading-none ${
              size === "lg" ? "text-[24px]" : "text-[16px]"
            }`}
          >
            N
          </span>
        </div>
      );

    case "vanta":
      return (
        <div
          className={`${box} bg-[#7C4DFF] flex items-center justify-center shadow-xs shrink-0`}
        >
          <svg
            viewBox="0 0 24 24"
            className={size === "lg" ? "w-7 h-7" : "w-4.5 h-4.5"}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 4.5 5.5 19.5h3l1.4-3.3h4.2l1.4 3.3h3L12 4.5Z" />
            <path d="M10.4 13.4 12 9.4l1.6 4" />
          </svg>
        </div>
      );

    case "cartel":
      return (
        <div
          className={`${box} bg-[#15804A] flex items-center justify-center shadow-xs shrink-0`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m12 5-7 3.5L12 12l7-3.5L12 5Z" fill="rgba(255,255,255,0.22)" />
            <path d="m5 12 7 3.5 7-3.5" />
            <path d="m5 15.5 7 3.5 7-3.5" />
          </svg>
        </div>
      );

    case "atlas":
      return (
        <div
          className={`${box} bg-gradient-to-br from-[#3B82F6] via-[#2563EB] to-[#7C3AED] flex items-center justify-center shadow-xs shrink-0`}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <circle cx="12" cy="12" r="7.5" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="4.5" fill="rgba(255,255,255,0.24)" stroke="#FFFFFF" strokeWidth="1.4" />
            <circle cx="12" cy="12" r="1.8" fill="#FFFFFF" />
          </svg>
        </div>
      );

    case "peak":
      return (
        <div
          className={`${box} bg-[#171923] flex items-center justify-center shadow-xs shrink-0`}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <path d="M12 5 4.5 18h15L12 5Z" fill="#FFFFFF" />
            <path d="M12 10.5 8.5 16.5h7L12 10.5Z" fill="#171923" />
          </svg>
        </div>
      );

    case "relay":
      return (
        <div
          className={`${box} bg-[#257CF4] flex items-center justify-center shadow-xs shrink-0`}
        >
          <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 text-white" fill="currentColor">
            <path d="M13.5 2.5 5 13.5h6l-1 8 8.5-11h-6l1-8Z" />
          </svg>
        </div>
      );

    case "renderly":
      return (
        <div
          className={`${box} bg-[#7E3AF2] flex items-center justify-center shadow-xs shrink-0`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          >
            <path d="M12 3.5 19 7.5v9L12 20.5 5 16.5v-9L12 3.5Z" />
            <path d="M12 12 19 7.5M12 12v8.5M12 12 5 7.5" />
          </svg>
        </div>
      );

    case "nexis":
      return (
        <div
          className={`${box} bg-[#2267EC] flex items-center justify-center shadow-xs shrink-0`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-4.5 h-4.5 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5" />
          </svg>
        </div>
      );

    case "orbit":
      return (
        <div
          className={`${box} bg-[#1C1635] flex items-center justify-center shadow-xs shrink-0`}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <circle cx="12" cy="12" r="7" stroke="#A78BFA" strokeWidth="2.2" />
            <circle cx="12" cy="12" r="2.8" fill="#FFFFFF" />
          </svg>
        </div>
      );

    case "layer":
      return (
        <div
          className={`${box} bg-[#131926] flex items-center justify-center shadow-xs shrink-0`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-4.5 h-4.5 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m12 5-7 3.5L12 12l7-3.5L12 5Z" />
            <path d="m5 12.5 7 3.5 7-3.5" />
            <path d="m5 16 7 3.5 7-3.5" />
          </svg>
        </div>
      );

    case "studioplus":
      return (
        <div
          className={`${box} bg-[#1E2B48] flex items-center justify-center shadow-xs shrink-0`}
        >
          <span className="font-sans font-bold text-white text-[17px] leading-none">
            S
          </span>
        </div>
      );

    case "pulse":
      return (
        <div
          className={`${box} bg-[#5538EE] flex items-center justify-center shadow-xs shrink-0`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3.5 12.5h3.5l2.2-5 3.6 9.5 2.4-4.5h5.3" />
          </svg>
        </div>
      );

    case "frame":
      return (
        <div
          className={`${box} bg-[#2563EB] flex items-center justify-center shadow-xs shrink-0`}
        >
          <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none">
            <rect
              x="6"
              y="6"
              width="12"
              height="12"
              rx="2"
              stroke="#FFFFFF"
              strokeWidth="2.2"
            />
          </svg>
        </div>
      );

    case "glide":
      return (
        <div
          className={`${box} bg-[#3074F6] flex items-center justify-center shadow-xs shrink-0`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-4.5 h-4.5 text-white"
            fill="currentColor"
          >
            <path d="M20.4 4.4 3.8 10.9c-.8.3-.8 1.4 0 1.7l4.4 1.6 1.7 4.7c.3.8 1.3.9 1.8.2l2.4-3.1 4.1 3c.6.5 1.5.1 1.7-.7l2.2-12.6c.2-.9-.7-1.6-1.7-1.3Z" />
          </svg>
        </div>
      );
  }
}
