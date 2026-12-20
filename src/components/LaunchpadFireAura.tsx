"use client";

import React, { useEffect, useRef } from "react";

interface FlameParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  maxSize: number;
  life: number;
  maxLife: number;
  seed: number;
  edge: "top" | "left" | "right" | "bottom";
  kind: "flame" | "ember" | "smoke";
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export function LaunchpadFireAura({
  intensity,
  variant = "card",
  podiumRank,
  borderRadius = 15,
}: {
  intensity: number; // 0.0 - 1.0 continuous scale driven by likes
  variant?: "card" | "podium";
  podiumRank?: 1 | 2 | 3;
  borderRadius?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const intensityRef = useRef(intensity);
  intensityRef.current = Math.max(0, Math.min(1, intensity));

  const isPodium = variant === "podium";
  const isRank1 = isPodium && podiumRank === 1;
  const isRank2 = isPodium && podiumRank === 2;

  // Roomy canvas padding for the max possible intensity so live upvotes never clip
  const padLeft = isRank1 ? 28 : isPodium ? 20 : 18;
  const padRight = isRank1 ? 28 : isPodium ? 20 : 18;
  const padBottom = isRank1 ? 22 : isPodium ? 18 : 16;
  const padTop = isRank1 ? 62 : isRank2 ? 36 : isPodium ? 28 : 26;

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.classList.contains("plazza-reduce-motion"));

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let cssW = 0;
    let cssH = 0;
    let cardX = padLeft;
    let cardY = padTop;
    let cardW = 100;
    let cardH = 80;

    const particles: FlameParticle[] = [];
    let rafId = 0;
    let isVisible = true;
    let time = Math.random() * 100;

    const getPower = () => {
      const k = intensityRef.current;
      // Smooth non-linear curve: tiny likes have barely-there shimmer, thousands roar
      const base = Math.pow(Math.max(0.05, k), 1.35);
      if (isRank1) return Math.min(1.08, Math.max(0.28, base * 1.08));
      if (isRank2) return Math.min(0.84, Math.max(0.22, base * 0.92));
      if (isPodium) return Math.min(0.72, Math.max(0.18, base * 0.84));
      return Math.min(0.95, Math.max(0.06, base * 0.92));
    };

    const getMaxFlames = () => {
      const p = getPower();
      const cap = isRank1 ? 86 : isRank2 ? 56 : isPodium ? 44 : 42;
      return Math.max(3, Math.round(cap * (0.14 + p * 0.86)));
    };
    const getMaxEmbers = () => {
      const p = getPower();
      if (p < 0.22) return 1;
      const cap = isRank1 ? 20 : isPodium ? 12 : 8;
      return Math.max(1, Math.round(cap * p));
    };
    const getMaxSmoke = () => {
      if (!isPodium) return 0;
      const p = getPower();
      if (isRank1) return Math.round(14 * Math.min(1, p));
      if (isRank2) return Math.round(5 * Math.min(1, p));
      return 0;
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      cssW = Math.max(40, Math.round(rect.width));
      cssH = Math.max(40, Math.round(rect.height));
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      cardX = padLeft;
      cardY = padTop;
      cardW = Math.max(20, cssW - padLeft - padRight);
      cardH = Math.max(20, cssH - padTop - padBottom);
    };

    const spawnFlame = (prewarm = false): FlameParticle => {
      const power = getPower();
      const r = Math.random();
      let edge: FlameParticle["edge"];
      // Favor top & upper side corners; low-intensity embers stay tight near top/bottom
      if (r < (isRank1 ? 0.58 : 0.46)) {
        edge = "top";
      } else if (r < 0.68) {
        edge = "left";
      } else if (r < 0.91) {
        edge = "right";
      } else {
        edge = "bottom";
      }

      let x = cardX;
      let y = cardY;
      let vx = 0;
      let vy = 0;
      let size = 10;
      let maxLife = 0.6;

      if (edge === "top") {
        const t = Math.random();
        x = cardX + t * cardW;
        y = cardY + 2 + (Math.random() - 0.5) * 3;
        const cornerBoost = Math.pow(Math.abs(t - 0.5) * 2, 1.4);
        const roarBoost = isRank1 ? 0.7 + cornerBoost * 0.58 : 0.4 + cornerBoost * 0.32;
        vx = (Math.random() - 0.4) * (isRank1 ? 26 : 14) * (0.4 + power * 0.6) + (isRank1 ? 10 : 3) * power;
        vy = -(16 + Math.random() * 68) * (0.28 + power * 0.82) * roarBoost;
        size = (3.5 + Math.random() * 6 + power * (isRank1 ? 17 : 10)) * (0.72 + cornerBoost * 0.32);
        maxLife = (0.24 + power * 0.36 + Math.random() * (0.16 + power * 0.24)) * (0.85 + cornerBoost * 0.2);
      } else if (edge === "left") {
        const t = Math.random();
        x = cardX + 2 + (Math.random() - 0.5) * 2.5;
        y = cardY + t * cardH;
        vx = -(2 + Math.random() * 14) * power;
        vy = -(10 + Math.random() * 44) * (0.25 + power * 0.8) * (1.1 - t * 0.4);
        size = (3 + Math.random() * 4 + power * (isRank1 ? 11 : 6.5)) * (1.05 - t * 0.25);
        maxLife = 0.22 + power * 0.24 + Math.random() * 0.18;
      } else if (edge === "right") {
        const t = Math.random();
        x = cardX + cardW - 2 + (Math.random() - 0.5) * 2.5;
        y = cardY + t * cardH;
        vx = (2 + Math.random() * 14) * power;
        vy = -(10 + Math.random() * 44) * (0.25 + power * 0.8) * (1.1 - t * 0.4);
        size = (3 + Math.random() * 4 + power * (isRank1 ? 11 : 6.5)) * (1.05 - t * 0.25);
        maxLife = 0.22 + power * 0.24 + Math.random() * 0.18;
      } else {
        x = cardX + Math.random() * cardW;
        y = cardY + cardH - 1 + (Math.random() - 0.5) * 2.5;
        vx = (Math.random() - 0.5) * 12 * power;
        vy = (2 + Math.random() * 11) * (0.2 + power * 0.8);
        size = 2.5 + Math.random() * 3 + power * (isRank1 ? 7 : 5);
        maxLife = 0.18 + power * 0.16 + Math.random() * 0.14;
      }

      return {
        x,
        y,
        vx,
        vy,
        size,
        maxSize: size,
        life: prewarm ? Math.random() * maxLife : 0,
        maxLife,
        seed: Math.random() * Math.PI * 2,
        edge,
        kind: "flame",
      };
    };

    const spawnEmber = (prewarm = false): FlameParticle => {
      const power = getPower();
      const fromCorner = Math.random() < 0.65;
      const side = fromCorner ? (Math.random() < 0.5 ? 0.08 + Math.random() * 0.22 : 0.72 + Math.random() * 0.22) : Math.random();
      const x = cardX + side * cardW;
      const y = cardY + (Math.random() < 0.3 ? Math.random() * cardH * 0.5 : 2);
      const maxLife = 0.4 + power * 0.35 + Math.random() * 0.6;
      return {
        x,
        y,
        vx: (Math.random() - 0.38) * (14 + power * 24),
        vy: -(18 + Math.random() * 58) * (0.35 + power * 0.75),
        size: 0.85 + Math.random() * (0.8 + power * 1.1),
        maxSize: 2.2,
        life: prewarm ? Math.random() * maxLife : 0,
        maxLife,
        seed: Math.random() * Math.PI * 2,
        edge: "top",
        kind: "ember",
      };
    };

    const spawnSmoke = (prewarm = false): FlameParticle => {
      const power = getPower();
      const x = cardX + (0.08 + Math.random() * 0.84) * cardW;
      const y = cardY - 6 - Math.random() * 14;
      const maxLife = 1.2 + Math.random() * 1.1;
      const size = (14 + Math.random() * 20) * (0.55 + power * 0.55);
      return {
        x,
        y,
        vx: 10 + Math.random() * 16,
        vy: -(14 + Math.random() * 20) * (0.5 + power * 0.6),
        size,
        maxSize: size * 1.8,
        life: prewarm ? Math.random() * maxLife : 0,
        maxLife,
        seed: Math.random() * Math.PI * 2,
        edge: "top",
        kind: "smoke",
      };
    };

    const seedParticles = () => {
      particles.length = 0;
      const mf = getMaxFlames();
      const me = getMaxEmbers();
      const ms = getMaxSmoke();
      for (let i = 0; i < mf; i++) particles.push(spawnFlame(true));
      for (let i = 0; i < me; i++) particles.push(spawnEmber(true));
      for (let i = 0; i < ms; i++) particles.push(spawnSmoke(true));
    };

    const syncCounts = () => {
      const mf = getMaxFlames();
      const me = getMaxEmbers();
      const ms = getMaxSmoke();
      let f = 0;
      let e = 0;
      let s = 0;
      for (let i = 0; i < particles.length; i++) {
        const k = particles[i].kind;
        if (k === "flame") f++;
        else if (k === "ember") e++;
        else s++;
      }
      while (f < mf) { particles.push(spawnFlame(false)); f++; }
      while (e < me) { particles.push(spawnEmber(false)); e++; }
      while (s < ms) { particles.push(spawnSmoke(false)); s++; }
    };

    const stepAndDraw = (dt: number) => {
      time += dt;
      const power = getPower();
      syncCounts();

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      // 1) Update particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          if (p.kind === "flame") particles[i] = spawnFlame(false);
          else if (p.kind === "ember") particles[i] = spawnEmber(false);
          else particles[i] = spawnSmoke(false);
          continue;
        }
        const progress = p.life / p.maxLife;
        const wobble = Math.sin(time * 9 + p.seed + progress * 5);
        p.x += (p.vx + wobble * (p.kind === "ember" ? 16 : 12) * (0.4 + power * 0.6)) * dt;
        p.y += p.vy * dt;
        if (p.kind === "flame") {
          p.vy *= 1 - dt * 0.65;
          p.size = p.maxSize * (1 - progress * 0.82);
        } else if (p.kind === "smoke") {
          p.size = p.maxSize * (0.55 + progress * 0.7);
        }
      }

      // 2) Draw soft smoke wisps behind podium flames
      if (isPodium && power > 0.35) {
        ctx.globalCompositeOperation = "source-over";
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (p.kind !== "smoke") continue;
          const t = p.life / p.maxLife;
          const alpha = Math.sin(t * Math.PI) * (isRank1 ? 0.22 : 0.1) * power;
          if (alpha <= 0.01) continue;
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          g.addColorStop(0, `rgba(110, 72, 62, ${alpha})`);
          g.addColorStop(0.55, `rgba(62, 48, 66, ${alpha * 0.5})`);
          g.addColorStop(1, "rgba(30, 24, 48, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3) Outer rich orange-red glow halo scaled cleanly by power
      const flicker = 0.9 + Math.sin(time * 13.7) * 0.06 + Math.sin(time * 7.3) * 0.04;
      ctx.save();
      ctx.globalCompositeOperation = "source-over";
      drawRoundedRectPath(ctx, cardX, cardY, cardW, cardH, borderRadius);
      const outerHaloAlpha = (isPodium ? 0.55 : 0.44) * power * flicker;
      ctx.strokeStyle = `rgba(234, 88, 12, ${outerHaloAlpha.toFixed(3)})`;
      ctx.lineWidth = 3 + power * (isRank1 ? 16 : isPodium ? 12 : 10);
      ctx.stroke();

      const midHaloAlpha = 0.8 * Math.pow(power, 0.85) * flicker;
      ctx.strokeStyle = `rgba(249, 115, 22, ${midHaloAlpha.toFixed(3)})`;
      ctx.lineWidth = 1.5 + power * (isRank1 ? 9 : 7);
      ctx.stroke();
      ctx.restore();

      // 4) Draw outer flame wisps
      ctx.globalCompositeOperation = "source-over";
      const flameOpacityScale = Math.min(1, 0.28 + power * 0.72);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.kind !== "flame") continue;
        const t = p.life / p.maxLife;
        const fade = t < 0.15 ? t / 0.15 : Math.pow(1 - (t - 0.15) / 0.85, 1.35);
        const alpha = fade * (isPodium ? 0.88 : 0.76) * flameOpacityScale;
        if (alpha <= 0.02 || p.size <= 0.5) continue;

        ctx.save();
        ctx.translate(p.x, p.y);
        const stretchY = p.edge === "bottom" ? 1.0 : (1.15 + power * 0.35) + t * 0.5;
        const lean = p.edge === "left" ? -0.16 : p.edge === "right" ? 0.16 : (isRank1 ? 0.12 : 0.05) + Math.sin(time * 8 + p.seed) * 0.14;
        ctx.rotate(lean);
        ctx.scale(0.85, stretchY);

        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size);
        if (t < 0.32 && power > 0.25) {
          g.addColorStop(0, `rgba(255, 250, 210, ${alpha})`);
          g.addColorStop(0.32, `rgba(253, 210, 62, ${alpha * 0.92})`);
          g.addColorStop(0.66, `rgba(249, 115, 22, ${alpha * 0.7})`);
          g.addColorStop(1, "rgba(220, 38, 38, 0)");
        } else if (t < 0.65) {
          g.addColorStop(0, `rgba(254, 215, 102, ${alpha * 0.88})`);
          g.addColorStop(0.45, `rgba(249, 115, 22, ${alpha * 0.72})`);
          g.addColorStop(0.78, `rgba(220, 38, 38, ${alpha * 0.42})`);
          g.addColorStop(1, "rgba(185, 28, 28, 0)");
        } else {
          g.addColorStop(0, `rgba(249, 115, 22, ${alpha * 0.65})`);
          g.addColorStop(0.5, `rgba(220, 38, 38, ${alpha * 0.38})`);
          g.addColorStop(1, "rgba(153, 27, 27, 0)");
        }

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 5) Additive bright core flames (on dark hero banner for incandescent white-hot fire)
      if (isPodium) {
        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (p.kind !== "flame") continue;
          const t = p.life / p.maxLife;
          if (t > 0.68) continue;
          const alpha = (1 - t / 0.68) * (isRank1 ? 0.5 : 0.38) * power;
          const r = p.size * 0.62;
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
          g.addColorStop(0, `rgba(255, 248, 200, ${alpha})`);
          g.addColorStop(0.48, `rgba(251, 146, 60, ${alpha * 0.55})`);
          g.addColorStop(1, "rgba(234, 88, 12, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 6) Crisp incandescent golden-white rim right along the card edge
      ctx.save();
      ctx.globalCompositeOperation = isPodium ? "lighter" : "source-over";
      drawRoundedRectPath(ctx, cardX, cardY, cardW, cardH, borderRadius);
      ctx.strokeStyle = `rgba(253, 224, 71, ${(0.9 * Math.pow(power, 0.78) * flicker).toFixed(3)})`;
      ctx.lineWidth = 1 + power * (isRank1 ? 4 : 3.2);
      ctx.stroke();

      if (power > 0.28) {
        ctx.strokeStyle = `rgba(255, 253, 242, ${(0.96 * Math.min(1, (power - 0.2) * 1.25) * flicker).toFixed(3)})`;
        ctx.lineWidth = 0.8 + power * 1.3;
        ctx.stroke();
      }
      ctx.restore();

      // 7) Glowing spark embers shooting off the flames
      ctx.globalCompositeOperation = isPodium ? "lighter" : "source-over";
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.kind !== "ember") continue;
        const t = p.life / p.maxLife;
        const alpha = Math.sin(t * Math.PI) * Math.min(1, 0.35 + power * 0.65);
        if (alpha <= 0.05) continue;

        const glowR = p.size * (2.4 + power * 0.8);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR);
        g.addColorStop(0, `rgba(255, 255, 240, ${alpha})`);
        g.addColorStop(0.35, `rgba(253, 200, 52, ${alpha * 0.85})`);
        g.addColorStop(0.7, `rgba(249, 115, 22, ${alpha * 0.4})`);
        g.addColorStop(1, "rgba(234, 88, 12, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
    };

    resize();
    seedParticles();
    // Pre-warm several steps so flames are already in full roaring shape on first paint
    for (let i = 0; i < 8; i++) stepAndDraw(0.032);

    if (reducedMotion) return;

    let last = performance.now();
    const loop = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.008, (now - last) / 1000));
      last = now;
      stepAndDraw(dt);
      rafId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!rafId && isVisible && !document.hidden) {
        last = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    };

    const ro = new ResizeObserver(() => {
      resize();
      stepAndDraw(0.016);
    });
    ro.observe(host);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) start();
      },
      { rootMargin: "120px" }
    );
    io.observe(host);

    const onVis = () => {
      if (!document.hidden) start();
    };
    document.addEventListener("visibilitychange", onVis);

    start();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [
    borderRadius,
    isPodium,
    isRank1,
    isRank2,
    padBottom,
    padLeft,
    padRight,
    padTop,
  ]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      style={{
        left: `-${padLeft}px`,
        right: `-${padRight}px`,
        top: `-${padTop}px`,
        bottom: `-${padBottom}px`,
      }}
      className="pointer-events-none absolute z-0"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
