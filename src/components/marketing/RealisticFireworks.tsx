"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  trail: { x: number; y: number }[];
  glitter: boolean;
}

interface Rocket {
  x: number;
  y: number;
  targetY: number;
  vx: number;
  vy: number;
  color: string;
  trail: { x: number; y: number }[];
}

const PALETTES = [
  ["#FFE599", "#F3B639", "#FFA94D", "#FFFFFF"], // Champagne gold
  ["#FFD166", "#FF6B6B", "#FFE5B4", "#FFFFFF"], // Festive crimson-gold
  ["#93C5FD", "#60A5FA", "#E0F2FE", "#FFFFFF"], // Electric sky-blue
  ["#FCD34D", "#F59E0B", "#FFFBEB", "#FBBF24"], // Warm amber
  ["#F9A8D4", "#F472B6", "#FCE7F3", "#FFFFFF"], // Rose-gold pink
];

export function RealisticFireworks({
  variant = "fullscreen",
  className = "",
}: {
  variant?: "fullscreen" | "mini";
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let rafId = 0;
    let rockets: Rocket[] = [];
    let particles: Particle[] = [];
    let lastBurst = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const spawnBurst = (cx: number, cy: number) => {
      const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
      const count = variant === "fullscreen" ? 68 + Math.floor(Math.random() * 28) : 22;
      const baseSpeed = variant === "fullscreen" ? 2.4 + Math.random() * 2.2 : 1.05 + Math.random() * 0.6;

      // Primary spherical burst
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = baseSpeed * (0.45 + Math.random() * 0.72);
        const color = palette[Math.floor(Math.random() * palette.length)];
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: variant === "fullscreen" ? 0.011 + Math.random() * 0.011 : 0.02 + Math.random() * 0.014,
          color,
          size: variant === "fullscreen" ? 1.6 + Math.random() * 1.8 : 1.1 + Math.random() * 0.9,
          trail: [{ x: cx, y: cy }],
          glitter: Math.random() < 0.45,
        });
      }

      // Inner bright core flash ring
      const coreCount = variant === "fullscreen" ? 18 : 8;
      for (let i = 0; i < coreCount; i++) {
        const angle = (Math.PI * 2 * i) / coreCount;
        const speed = baseSpeed * 0.35;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.028,
          color: "#FFFFFF",
          size: variant === "fullscreen" ? 2.2 : 1.2,
          trail: [{ x: cx, y: cy }],
          glitter: false,
        });
      }
    };

    const launchCornerRocket = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      if (variant === "mini") {
        // Random spots around the outer edge of the mini canvas (around the gift bag)
        const spots = [
          { x: w * 0.2, y: h * 0.24 },
          { x: w * 0.5, y: h * 0.14 },
          { x: w * 0.82, y: h * 0.24 },
          { x: w * 0.18, y: h * 0.62 },
        ];
        const spot = spots[Math.floor(Math.random() * spots.length)];
        spawnBurst(spot.x, spot.y);
        return;
      }

      // Fullscreen: launch rockets into the surrounding left/right/upper sky areas
      const isLeft = Math.random() < 0.5;
      const x = isLeft ? w * (0.06 + Math.random() * 0.16) : w * (0.78 + Math.random() * 0.16);
      const targetY = h * (0.14 + Math.random() * 0.42);
      const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];

      rockets.push({
        x,
        y: h + 12,
        targetY,
        vx: (Math.random() - 0.5) * 0.9,
        vy: -(8.5 + Math.random() * 3.2),
        color: palette[0],
        trail: [{ x, y: h + 12 }],
      });
    };

    // Immediate opening bursts so the modal looks alive on entry
    const rect0 = canvas.getBoundingClientRect();
    if (variant === "fullscreen") {
      spawnBurst(rect0.width * 0.12, rect0.height * 0.22);
      spawnBurst(rect0.width * 0.88, rect0.height * 0.2);
      setTimeout(() => {
        if (!canvasRef.current) return;
        const r = canvasRef.current.getBoundingClientRect();
        spawnBurst(r.width * 0.1, r.height * 0.72);
        spawnBurst(r.width * 0.9, r.height * 0.76);
      }, 420);
    } else {
      spawnBurst(rect0.width * 0.22, rect0.height * 0.24);
      spawnBurst(rect0.width * 0.78, rect0.height * 0.22);
    }

    const animate = (time: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      // Softly clear with transparency so underlying backdrop stays clean
      ctx.clearRect(0, 0, w, h);

      const interval = variant === "fullscreen" ? 680 : 950;
      if (time - lastBurst > interval) {
        launchCornerRocket();
        lastBurst = time;
      }

      // Update & draw rising rockets
      ctx.globalCompositeOperation = "lighter";
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.06;
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 10) r.trail.shift();

        // Draw rocket tail
        if (r.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(r.trail[0].x, r.trail[0].y);
          for (let j = 1; j < r.trail.length; j++) {
            ctx.lineTo(r.trail[j].x, r.trail[j].y);
          }
          ctx.strokeStyle = r.color;
          ctx.globalAlpha = 0.7;
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        // Rocket head glow
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.8) {
          spawnBurst(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      // Update & draw exploding spark particles with gravity, drag, trails, and glitter
      const drag = variant === "fullscreen" ? 0.968 : 0.955;
      const gravity = variant === "fullscreen" ? 0.055 : 0.032;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= drag;
        p.vy *= drag;
        p.vy += gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01) {
          particles.splice(i, 1);
          continue;
        }

        p.trail.push({ x: p.x, y: p.y });
        const maxTrail = variant === "fullscreen" ? 8 : 5;
        if (p.trail.length > maxTrail) p.trail.shift();

        const twinkle = p.glitter && Math.random() < 0.25 ? 0.35 : 1;
        const alpha = p.alpha * twinkle;

        // Glowing spark streak
        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let j = 1; j < p.trail.length; j++) {
            ctx.lineTo(p.trail[j].x, p.trail[j].y);
          }
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = alpha * 0.65;
          ctx.lineWidth = p.size * 0.9;
          ctx.lineCap = "round";
          ctx.stroke();
        }

        // Bright glowing spark tip
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
