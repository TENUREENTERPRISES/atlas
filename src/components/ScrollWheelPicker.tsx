"use client";

import React, { useEffect, useRef } from "react";

export interface WheelOption<T extends string | number> {
  value: T;
  label: string;
}

const ITEM_HEIGHT = 36;

export function ScrollWheelPicker<T extends string | number>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: WheelOption<T>[];
  value: T;
  onChange: (val: T) => void;
  ariaLabel: string;
}) {
  const listRef = useRef<HTMLDivElement | null>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isProgrammaticRef = useRef(false);

  const selectedIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value)
  );

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const targetTop = selectedIndex * ITEM_HEIGHT;
    if (Math.abs(el.scrollTop - targetTop) > 2) {
      isProgrammaticRef.current = true;
      el.scrollTo({ top: targetTop, behavior: "smooth" });
      const t = setTimeout(() => {
        isProgrammaticRef.current = false;
      }, 280);
      return () => clearTimeout(t);
    }
  }, [selectedIndex]);

  const handleScroll = () => {
    if (isProgrammaticRef.current) return;
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => {
      const el = listRef.current;
      if (!el) return;
      const idx = Math.min(
        options.length - 1,
        Math.max(0, Math.round(el.scrollTop / ITEM_HEIGHT))
      );
      const next = options[idx];
      if (next && next.value !== value) {
        onChange(next.value);
      }
    }, 80);
  };

  return (
    <div className="relative h-[180px] rounded-2xl bg-[#FAFBFD] border border-[#E6E8EE] overflow-hidden select-none">
      {/* Center Selection Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-2 right-2 top-1/2 -translate-y-1/2 h-[36px] rounded-xl bg-[#EFEAFF]/80 border border-[#7C3AED]/30 shadow-2xs z-0"
      />
      {/* Top & Bottom Fade Masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#FAFBFD] to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#FAFBFD] to-transparent z-10"
      />

      <div
        ref={listRef}
        role="listbox"
        aria-label={ariaLabel}
        onScroll={handleScroll}
        className="relative z-10 h-full overflow-y-auto snap-y snap-mandatory no-scrollbar py-[72px]"
      >
        {options.map((opt, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={String(opt.value)}
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => {
                onChange(opt.value);
                listRef.current?.scrollTo({
                  top: idx * ITEM_HEIGHT,
                  behavior: "smooth",
                });
              }}
              className={`w-full h-[36px] snap-center flex items-center justify-center text-xs transition-all cursor-pointer ${
                isSelected
                  ? "font-extrabold text-[#6D28D9] scale-105"
                  : "font-semibold text-[#6B7280] hover:text-[#111827]"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
