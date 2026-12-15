"use client";

import React, { useState } from "react";
import { X, Send, CheckCircle2, Heart } from "lucide-react";
import { useAtlas } from "./AtlasProvider";
import { VideoShowcase } from "@/lib/types";

interface CommentDrawerProps {
  video: VideoShowcase | null;
  productName: string;
  onClose: () => void;
}

export function CommentDrawer({
  video,
  productName,
  onClose,
}: CommentDrawerProps) {
  const { comments, addComment } = useAtlas();
  const [draft, setDraft] = useState("");

  if (!video) return null;

  const videoComments = comments.filter((c) => c.videoId === video.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    addComment(video.id, draft);
    setDraft("");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/30 backdrop-blur-sm">
      <div
        className="flex-1"
        onClick={onClose}
        aria-label="Close comments backdrop"
      />
      <div className="w-full max-w-md bg-[#0E0F12] md:bg-white border-l border-white/[0.1] md:border-[#DADCE0] h-full flex flex-col shadow-2xl">
        <div className="px-5 py-4 border-b border-white/[0.08] md:border-[#E8EAED] flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-white md:text-[#202124]">
              Discussion · {productName}
            </h3>
            <p className="text-xs text-zinc-400 md:text-[#5F6368]">
              {video.commentsCount.toLocaleString()} comments
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-zinc-400 md:text-[#5F6368] hover:text-white md:hover:text-[#202124] hover:bg-white/[0.08] md:hover:bg-[#F1F3F4] transition-colors"
            aria-label="Close comments"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-[#060608] md:bg-[#F8F9FA]">
          {videoComments.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-sm text-zinc-400 md:text-[#5F6368]">
                No comments yet. Start the conversation.
              </p>
            </div>
          ) : (
            videoComments.map((c) => (
              <div
                key={c.id}
                className="p-3.5 rounded-2xl bg-[#13151C] md:bg-white border border-white/[0.08] md:border-[#E8EAED] shadow-xs"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-white md:text-[#202124]">
                      {c.authorName}
                    </span>
                    {c.authorVerified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8AB4F8] md:text-[#1A73E8]" />
                    )}
                    <span className="text-[11px] text-zinc-400 md:text-[#5F6368]">
                      @{c.authorUsername}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-zinc-400 md:text-[#5F6368]">
                    <Heart className="w-3 h-3" />
                    <span>{c.likesCount}</span>
                  </div>
                </div>
                <p className="text-sm text-zinc-200 md:text-[#3C4043] leading-relaxed">{c.body}</p>
              </div>
            ))
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-4 border-t border-white/[0.08] md:border-[#E8EAED] bg-[#0E0F12] md:bg-white flex items-center gap-2.5"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Add your perspective..."
            className="flex-1 bg-white/[0.08] md:bg-[#F1F3F4] border border-transparent rounded-full px-4 py-2.5 text-sm text-white md:text-[#202124] placeholder:text-zinc-400 md:placeholder:text-[#5F6368] focus:outline-none focus:bg-white/[0.12] md:focus:bg-white focus:border-[#1A73E8]"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            className="p-2.5 rounded-full bg-[#1A73E8] text-white font-medium disabled:opacity-40 hover:bg-[#1557B0] transition-colors"
            aria-label="Send comment"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
