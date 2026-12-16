"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Bell,
  Bookmark,
  CheckCheck,
  CreditCard,
  Rocket,
  Star,
  UserCheck,
} from "lucide-react";
import { AppNotification, useAtlas } from "@/components/AtlasProvider";

type FilterTab = "all" | "owned" | "saved";

export function NotificationsButton({
  variant = "light",
}: {
  variant?: "light" | "glass";
}) {
  const {
    currentUser,
    notifications,
    unreadNotificationCount,
    markNotificationRead,
    markAllNotificationsRead,
  } = useAtlas();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<FilterTab>("all");
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const filtered = notifications.filter((n) => {
    if (filter === "owned") {
      return n.kind === "owned_app" || n.kind === "billing" || n.kind === "review";
    }
    if (filter === "saved") {
      return n.kind === "saved_app";
    }
    return true;
  });

  const renderIcon = (kind: AppNotification["kind"]) => {
    switch (kind) {
      case "owned_app":
        return <Rocket className="w-3.5 h-3.5 text-[#6D28D9]" />;
      case "saved_app":
        return <Bookmark className="w-3.5 h-3.5 text-[#1D4ED8]" />;
      case "billing":
        return <CreditCard className="w-3.5 h-3.5 text-[#15803D]" />;
      case "review":
        return <Star className="w-3.5 h-3.5 text-[#D97706]" />;
      default:
        return <UserCheck className="w-3.5 h-3.5 text-[#4B5563]" />;
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Notifications"
        aria-expanded={open}
        className={
          variant === "glass"
            ? "relative w-9 h-9 rounded-full bg-white/90 border border-white flex items-center justify-center text-[#334155] hover:bg-white shadow-xs transition-colors cursor-pointer"
            : "relative w-8 h-8 rounded-full flex items-center justify-center text-[#4B5563] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
        }
      >
        <Bell className="w-4 h-4" />
        {unreadNotificationCount > 0 && (
          <span
            data-testid="unread-notifications-badge"
            className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#7C3AED] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white"
          >
            {unreadNotificationCount > 9 ? "9+" : unreadNotificationCount}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Account Notifications"
          className="absolute right-0 mt-2 w-[340px] sm:w-[380px] rounded-2xl bg-white border border-[#E6E8EE] shadow-[0_20px_50px_-12px_rgba(15,23,42,0.28)] z-50 overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-[#F1F5F9] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-[#111827]">
                Notifications
              </h3>
              {unreadNotificationCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#EFEAFF] text-[#6D28D9] text-xs font-bold">
                  {unreadNotificationCount} new
                </span>
              )}
            </div>
            {unreadNotificationCount > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#6D28D9] hover:underline cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>Mark all read</span>
              </button>
            )}
          </div>

          {currentUser && (
            <div className="px-4 py-2 border-b border-[#F1F5F9] flex items-center gap-1.5 bg-[#FAFBFD]">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "owned", label: "My Apps" },
                  { id: "saved", label: "Saved Apps" },
                ] as { id: FilterTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    filter === tab.id
                      ? "bg-[#EFEAFF] text-[#6D28D9]"
                      : "text-[#4B5563] hover:bg-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}

          <div className="max-h-[360px] overflow-y-auto divide-y divide-[#F1F5F9]">
            {!currentUser ? (
              <div className="p-6 text-center space-y-2.5">
                <p className="text-xs font-semibold text-[#4B5563]">
                  Sign in to see instant updates for your apps and saved apps.
                </p>
                <Link
                  href="/auth"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#7C3AED] text-white text-xs font-semibold"
                >
                  Sign In
                </Link>
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-6 text-center text-xs text-[#6B7280]">
                No notifications yet. Launch an app or save apps in Theatre/Rankings for instant updates.
              </div>
            ) : (
              filtered.map((n) => (
                <Link
                  key={n.id}
                  href={n.href || "/profile"}
                  onClick={() => {
                    markNotificationRead(n.id);
                    setOpen(false);
                  }}
                  className={`flex items-start gap-3 px-4 py-3 hover:bg-[#FAFBFD] transition-colors ${
                    n.read ? "bg-white" : "bg-[#F5F3FF]/60"
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-[#FAFBFD] border border-[#E6E8EE] flex items-center justify-center shrink-0 mt-0.5">
                    {renderIcon(n.kind)}
                  </div>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#111827] truncate">
                        {n.title}
                      </span>
                      {!n.read && (
                        <span className="w-2 h-2 rounded-full bg-[#7C3AED] shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-[#4B5563] leading-snug">
                      {n.message}
                    </p>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
