import React from "react";

interface AtlasLogoProps {
  size?: "xs" | "sm" | "lg";
  className?: string;
}

export function AtlasLogo({ size = "sm", className = "" }: AtlasLogoProps) {
  const dims =
    size === "xs"
      ? "w-5 h-5"
      : size === "lg"
      ? "w-12 h-12"
      : "w-7 h-7";

  return (
    <div
      className={`${dims} rounded-full bg-gradient-to-tr from-[#4285F4] via-[#34A853] to-[#FBBC04] p-[1.5px] shadow-sm flex items-center justify-center shrink-0 ${className}`}
    >
      <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-[72%] h-[72%]"
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke="#1A73E8"
            strokeWidth="1.75"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="4.2"
            ry="9"
            stroke="#1A73E8"
            strokeWidth="1.5"
          />
          <path
            d="M3.5 9.5H20.5M3.5 14.5H20.5"
            stroke="#1A73E8"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <circle cx="17.5" cy="6.5" r="1.6" fill="#34A853" />
        </svg>
      </div>
    </div>
  );
}
