"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Props = {
  /** Twinkling stars. */
  stars?: boolean;
  /** Gentle snowfall. */
  snow?: boolean;
  /** Multiplies the number of particles. */
  density?: number;
  className?: string;
};

type Star = { x: number; y: number; r: number; phase: number; speed: number };
type Flake = { x: number; y: number; r: number; vy: number; sway: number; phase: number; alpha: number };

/**
 * A single lightweight canvas for twinkling stars and falling snow.
 * Pauses when offscreen or when the tab is hidden, and renders a single
 * still frame for visitors who prefer reduced motion.
 */
export function NightSky({ stars = true, snow = true, density = 1, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let starList: Star[] = [];
    let flakes: Flake[] = [];
    let frame = 0;
    let visible = true;
    let last = performance.now();

    const seed = () => {
      const area = width * height;
      starList = stars
        ? Array.from({ length: Math.min(260, Math.round((area / 7000) * density)) }, () => ({
            x: Math.random() * width,
            y: Math.pow(Math.random(), 1.4) * height * 0.75,
            r: Math.random() < 0.08 ? 1.1 + Math.random() * 0.8 : 0.35 + Math.random() * 0.7,
            phase: Math.random() * Math.PI * 2,
            speed: 0.4 + Math.random() * 1.4,
          }))
        : [];
      flakes = snow
        ? Array.from({ length: Math.min(160, Math.round((area / 12000) * density)) }, () => newFlake(true))
        : [];
    };

    const newFlake = (anywhere: boolean): Flake => {
      const r = 0.5 + Math.pow(Math.random(), 2.2) * 2.3;
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : -10,
        r,
        vy: 10 + r * 14 + Math.random() * 8,
        sway: 8 + Math.random() * 22,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.25 + (r / 2.8) * 0.6,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw(0, performance.now());
    };

    const draw = (dt: number, now: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = now / 1000;

      for (const s of starList) {
        const twinkle = reduceMotion ? 0.7 : 0.45 + 0.55 * Math.sin(t * s.speed + s.phase) ** 2;
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = "#f4f7fc";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r > 1.1) {
          ctx.globalAlpha = twinkle * 0.15;
          ctx.fillStyle = "#b9ddf5";
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy * dt;
        f.phase += dt * 0.8;
        if (f.y > height + 10) flakes[i] = newFlake(false);
        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = "#eaf4ff";
        ctx.beginPath();
        ctx.arc(f.x + Math.sin(f.phase) * f.sway, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      draw(dt, now);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduceMotion || frame || !visible || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    intersection.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [stars, snow, density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    />
  );
}
