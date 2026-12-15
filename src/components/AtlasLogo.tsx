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
    <img
      src="/plazza-icon.png"
      alt="PLAZZA"
      className={`${dims} object-contain shrink-0 select-none ${className}`}
    />
  );
}
