"use client";

import React, { useEffect, useRef } from "react";
import { Product, VideoShowcase } from "@/lib/types";

interface VideoMotionStageProps {
  video: VideoShowcase;
  product: Product;
  isPlaying: boolean;
  isMuted: boolean;
  onProgress?: (pct: number) => void;
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - clamp01(t), 3);
}

function easeOutBack(t: number) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  const x = clamp01(t);
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

export function VideoMotionStage({
  video,
  product,
  isPlaying,
  isMuted,
  onProgress,
}: VideoMotionStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const elapsedRef = useRef<number>(0);
  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !video.videoUrl) return;
    el.muted = isMuted;
    if (isPlaying) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [isPlaying, isMuted, video.videoUrl]);

  useEffect(() => {
    if (video.videoUrl) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();
    const duration = video.durationSeconds || 5;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const nextW = Math.round(parent.clientWidth * dpr);
      const nextH = Math.round(parent.clientHeight * dpr);
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const accent = product.accentColor || "#1D4ED8";

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (isPlaying) {
        elapsedRef.current += dt;
        if (elapsedRef.current >= duration) {
          elapsedRef.current = elapsedRef.current % duration;
        }
        onProgressRef.current?.((elapsedRef.current / duration) * 100);
      }

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const t = elapsedRef.current;
      const p = clamp01(t / duration); // 0..1 over 5s

      // Ambient dark cinema backdrop
      const grad = ctx.createRadialGradient(
        w * 0.5 + Math.sin(p * Math.PI * 2) * 26,
        h * 0.34 + Math.cos(p * Math.PI * 2) * 18,
        18,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.9
      );
      grad.addColorStop(0, `${accent}30`);
      grad.addColorStop(0.5, "#0B0D13");
      grad.addColorStop(1, "#050608");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Sleek App Mockup Frame centered cleanly between top HUD and bottom overlay
      const frameW = Math.min(w * 0.84, 340);
      const frameH = Math.min(h * 0.41, 300);
      const fx = (w - frameW) / 2;
      const fy = Math.max(94, Math.min(h * 0.18, h - frameH - 210));

      // Soft outer glow (GPU-friendly layered stroke instead of expensive shadowBlur)
      ctx.strokeStyle = `${accent}26`;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(fx - 1, fy - 1, frameW + 2, frameH + 2, 25);
      ctx.stroke();

      ctx.fillStyle = "rgba(17, 19, 26, 0.94)";
      ctx.beginPath();
      ctx.roundRect(fx, fy, frameW, frameH, 24);
      ctx.fill();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(fx, fy, frameW, frameH, 24);
      ctx.stroke();

      // Top App Window Bar
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      ctx.beginPath();
      ctx.roundRect(fx + 14, fy + 14, frameW - 28, 30, 10);
      ctx.fill();

      // Traffic lights / App dot
      ["#EA4335", "#FBBC04", "#34A853"].forEach((dotColor, i) => {
        ctx.fillStyle = dotColor;
        ctx.beginPath();
        ctx.arc(fx + 28 + i * 12, fy + 29, 3.5, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.font = "600 11px Inter, system-ui, sans-serif";
      ctx.fillText(product.name, fx + 72, fy + 33);

      ctx.fillStyle = accent;
      ctx.font = "600 10px monospace";
      ctx.fillText("5.0s DEMO", fx + frameW - 74, fy + 33);

      const innerX = fx + 18;
      const innerY = fy + 58;
      const innerW = frameW - 36;

      // Theme-based 5-second interactive app UI animations
      if (video.visualTheme === "academy") {
        // DUOLINGO-STYLE LESSON & STREAK CELEBRATION (5s loop)
        const lessonProgress = easeOutCubic(p / 0.55);
        // Top lesson progress bar
        ctx.fillStyle = "rgba(255,255,255,0.1)";
        ctx.beginPath();
        ctx.roundRect(innerX, innerY, innerW, 10, 5);
        ctx.fill();

        ctx.fillStyle = "#58CC02";
        ctx.beginPath();
        ctx.roundRect(innerX, innerY, Math.max(12, innerW * lessonProgress), 10, 5);
        ctx.fill();

        // Prompt question
        ctx.fillStyle = "#F5F5F7";
        ctx.font = "600 14px Inter, system-ui, sans-serif";
        ctx.fillText("Solve the Fourier Harmonic:", innerX, innerY + 34);

        // Answer tiles
        const choiceSelected = p > 0.35;
        const choices = ["f(t) = A sin(ωt)", "f(t) = Σ cₙ e^(inωt)", "f(t) = mx + b"];
        choices.forEach((label, idx) => {
          const cy = innerY + 50 + idx * 42;
          const isCorrect = idx === 1;
          const active = choiceSelected && isCorrect;
          ctx.fillStyle = active
            ? "rgba(88, 204, 2, 0.22)"
            : "rgba(255,255,255,0.05)";
          ctx.strokeStyle = active ? "#58CC02" : "rgba(255,255,255,0.1)";
          ctx.lineWidth = active ? 1.5 : 1;
          ctx.beginPath();
          ctx.roundRect(innerX, cy, innerW, 34, 12);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = active ? "#A6F763" : "#E5E7EB";
          ctx.font = "500 12px Inter, system-ui, sans-serif";
          ctx.fillText(label, innerX + 14, cy + 21);

          if (active) {
            ctx.fillStyle = "#58CC02";
            ctx.font = "700 12px Inter, system-ui, sans-serif";
            ctx.fillText("✓", innerX + innerW - 24, cy + 21);
          }
        });

        // Streak XP Pop Banner (3.0s -> 5.0s)
        if (p > 0.56) {
          const pop = easeOutBack((p - 0.56) / 0.18);
          const by = innerY + 186 + (1 - pop) * 18;
          ctx.globalAlpha = clamp01((p - 0.56) / 0.1);
          ctx.fillStyle = "#58CC02";
          ctx.beginPath();
          ctx.roundRect(innerX, by, innerW, 38, 12);
          ctx.fill();
          ctx.fillStyle = "#061A00";
          ctx.font = "700 12px Inter, system-ui, sans-serif";
          ctx.fillText("STREAK +50 XP  ·  14 DAYS IN A ROW", innerX + 14, by + 23);
          ctx.globalAlpha = 1;
        }
      } else if (video.visualTheme === "terminal") {
        // NOTION-STYLE WORKSPACE / SLASH COMMAND / CHECKLIST (5s loop)
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "700 16px Inter, system-ui, sans-serif";
        ctx.fillText("Q4 Product Roadmap", innerX, innerY + 14);

        const items = [
          { text: "Ship 120fps mobile swipe deck", checkAt: 0.2 },
          { text: "Publish Global Index v2.4", checkAt: 0.42 },
          { text: "Verify edge latency < 35ms", checkAt: 0.65 },
        ];

        items.forEach((item, idx) => {
          const iy = innerY + 34 + idx * 36;
          const checked = p > item.checkAt;
          ctx.fillStyle = checked ? "#1D4ED8" : "rgba(255,255,255,0.08)";
          ctx.strokeStyle = checked ? "#1D4ED8" : "rgba(255,255,255,0.25)";
          ctx.beginPath();
          ctx.roundRect(innerX, iy, 18, 18, 5);
          ctx.fill();
          ctx.stroke();

          if (checked) {
            ctx.fillStyle = "#FFFFFF";
            ctx.font = "700 11px Inter, sans-serif";
            ctx.fillText("✓", innerX + 4.5, iy + 13);
          }

          ctx.fillStyle = checked ? "#9CA3AF" : "#F5F5F7";
          ctx.font = "500 12px Inter, system-ui, sans-serif";
          ctx.fillText(item.text, innerX + 28, iy + 13);
        });

        // Floating Slash-Command Palette (0.55 -> 1.0)
        if (p > 0.52) {
          const slide = easeOutCubic((p - 0.52) / 0.16);
          const my = innerY + 144 + (1 - slide) * 14;
          ctx.globalAlpha = clamp01((p - 0.52) / 0.1);
          ctx.fillStyle = "#1B1E28";
          ctx.strokeStyle = "rgba(255,255,255,0.16)";
          ctx.beginPath();
          ctx.roundRect(innerX, my, innerW, 78, 14);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#38BDF8";
          ctx.font = "600 10px monospace";
          ctx.fillText("/ai-summarize  ·  Cycle Velocity +42%", innerX + 12, my + 24);
          ctx.fillStyle = "#D1D5DB";
          ctx.font = "400 11px Inter, sans-serif";
          ctx.fillText("3 tasks auto-linked to sprint #18", innerX + 12, my + 48);
          ctx.globalAlpha = 1;
        }
      } else if (video.visualTheme === "fintech") {
        // FINTECH LIVE TREASURY YIELD & FX SWAP (5s loop)
        const balance = Math.round(1240500 + easeOutCubic(p) * 44420);
        ctx.fillStyle = "#9CA3AF";
        ctx.font = "500 11px Inter, sans-serif";
        ctx.fillText("Global Operating Treasury", innerX, innerY + 10);

        ctx.fillStyle = "#FFFFFF";
        ctx.font = "700 24px monospace";
        ctx.fillText(`$${balance.toLocaleString()}`, innerX, innerY + 38);

        ctx.fillStyle = "#34A853";
        ctx.font = "600 11px monospace";
        ctx.fillText("+5.10% APY  ·  INSTANT SWEEP", innerX, innerY + 58);

        // Animated rising curve
        const steps = Math.max(2, Math.floor(easeOutCubic(p / 0.8) * 32));
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const px = innerX + (i / 32) * innerW;
          const py =
            innerY +
            148 -
            (i / 32) * 56 -
            Math.sin(i * 0.4 + p * 6) * 8;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = "#34A853";
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // FX Settlement pill
        if (p > 0.55) {
          ctx.fillStyle = "rgba(52, 168, 83, 0.16)";
          ctx.strokeStyle = "rgba(52, 168, 83, 0.5)";
          ctx.beginPath();
          ctx.roundRect(innerX, innerY + 178, innerW, 38, 12);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#81C995";
          ctx.font = "600 11px monospace";
          ctx.fillText("SETTLED: $50,000 USD → S$67,150 SGD", innerX + 12, innerY + 201);
        }
      } else {
        // NEURAL / SPATIAL / GAMING 5s LIVE UI SHOWCASE
        const promptText = "Synthesize Q4 filings & latency...";
        const typedCount = Math.floor(clamp01(p / 0.35) * promptText.length);
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.beginPath();
        ctx.roundRect(innerX, innerY, innerW, 38, 12);
        ctx.fill();

        ctx.fillStyle = "#F5F5F7";
        ctx.font = "500 12px Inter, sans-serif";
        ctx.fillText(promptText.slice(0, typedCount), innerX + 12, innerY + 23);

        // Animated 3-bar or node synthesis
        const scanPct = easeOutCubic(clamp01((p - 0.25) / 0.45));
        for (let i = 0; i < 3; i++) {
          const by = innerY + 56 + i * 38;
          const barFill = clamp01(scanPct * 1.4 - i * 0.2);
          ctx.fillStyle = "rgba(255,255,255,0.06)";
          ctx.beginPath();
          ctx.roundRect(innerX, by, innerW, 26, 8);
          ctx.fill();

          ctx.fillStyle = `${accent}AA`;
          ctx.beginPath();
          ctx.roundRect(innerX, by, Math.max(8, innerW * barFill), 26, 8);
          ctx.fill();

          ctx.fillStyle = "#FFFFFF";
          ctx.font = "500 10px monospace";
          ctx.fillText(
            [`THREAD 01 · PARSING`, `THREAD 02 · VERIFYING`, `THREAD 03 · RENDERING`][i],
            innerX + 10,
            by + 16
          );
        }

        if (p > 0.68) {
          const pop = easeOutBack((p - 0.68) / 0.16);
          const cy = innerY + 178 + (1 - pop) * 12;
          ctx.fillStyle = accent;
          ctx.beginPath();
          ctx.roundRect(innerX, cy, innerW, 38, 12);
          ctx.fill();
          ctx.fillStyle = "#FFFFFF";
          ctx.font = "700 11px Inter, sans-serif";
          ctx.fillText("COMPLETE · 100% VERIFIED IN 1.4s", innerX + 14, cy + 23);
        }
      }

      if (isPlaying) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [isPlaying, product.accentColor, product.name, video.durationSeconds, video.videoUrl, video.visualTheme]);

  if (video.videoUrl) {
    return (
      <video
        ref={videoRef}
        src={video.videoUrl}
        loop
        playsInline
        muted={isMuted}
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          if (el.duration) {
            onProgress?.((el.currentTime / el.duration) * 100);
          }
        }}
        className="w-full h-full object-cover relative z-0 [transform:translate3d(0,0,0)]"
      />
    );
  }

  if (video.imageUrl) {
    return (
      <img
        src={video.imageUrl}
        alt={product.name}
        className="w-full h-full object-cover relative z-0 [transform:translate3d(0,0,0)]"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block relative z-0 [transform:translate3d(0,0,0)]"
      aria-label={`${product.name} interactive showcase`}
    />
  );
}
