"use client";

import { useEffect, useRef } from "react";

/**
 * Site-wide snowfall on one fixed <canvas>. Cheap by design:
 * - starts after the page is idle, so it never competes with first paint;
 * - flake count scales with the viewport (≈40 on a phone, ≈110 on a wide desktop);
 * - canvas resolution is capped at 1.5x, flakes are pre-rendered sprites (one drawImage each);
 * - stops when the tab is hidden, and never runs with prefers-reduced-motion.
 * Flakes are cream on dark pages and soft violet on the light paper pages.
 */
interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  sway: number;
  alpha: number;
  layer: number;
}

const MAX_DPR = 1.5;

function makeSprite(color: string, size: number, blur: boolean): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, color);
  grad.addColorStop(blur ? 0.35 : 0.6, color);
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.beginPath();
  g.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
  g.fill();
  return c;
}

function isDarkPage(): boolean {
  const bg = getComputedStyle(document.body).backgroundColor.match(/\d+(\.\d+)?/g);
  if (!bg) return true;
  const [r, g, b] = bg.map(Number);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
}

export function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    const flakes: Flake[] = [];
    let raf = 0;
    let last = 0;
    let running = false;
    let sprites: HTMLCanvasElement[] = [];

    const spawn = (anywhere: boolean): Flake => {
      const layer = Math.random() < 0.65 ? 0 : Math.random() < 0.75 ? 1 : 2;
      const r = [1.6, 2.6, 3.8][layer] * (0.75 + Math.random() * 0.5);
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -10 - Math.random() * 40,
        r,
        vy: [18, 30, 46][layer] * (0.8 + Math.random() * 0.4),
        vx: (Math.random() - 0.5) * 8,
        phase: Math.random() * Math.PI * 2,
        sway: 6 + Math.random() * 14,
        alpha: [0.45, 0.7, 0.85][layer] * (0.7 + Math.random() * 0.3),
        layer,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(Math.min(110, Math.max(36, (w * h) / 11000)));
      if (flakes.length > target) flakes.length = target;
      while (flakes.length < target) flakes.push(spawn(true));
    };

    const paint = () => {
      const dark = isDarkPage();
      const color = dark ? "rgba(244,236,224,1)" : "rgba(150,120,220,1)";
      sprites = [makeSprite(color, 16, false), makeSprite(color, 24, false), makeSprite(color, 40, true)];
    };

    const frame = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.phase += dt * 0.9;
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(f.phase) * f.sway * 0.35) * dt;
        if (f.y > h + 10 || f.x < -20 || f.x > w + 20) Object.assign(f, spawn(false));
        const s = f.r * 2.4;
        ctx.globalAlpha = f.alpha;
        ctx.drawImage(sprites[f.layer], f.x - s / 2, f.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || document.hidden || motion.matches) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    const onMotion = () => {
      if (motion.matches) {
        stop();
        ctx.clearRect(0, 0, w, h);
      } else start();
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    };

    const boot = () => {
      paint();
      resize();
      canvas.style.opacity = "1";
      start();
    };
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
      .requestIdleCallback;
    const bootHandle = idle ? idle(boot, { timeout: 1500 }) : window.setTimeout(boot, 600);

    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    motion.addEventListener("change", onMotion);

    return () => {
      stop();
      if (!idle) window.clearTimeout(bootHandle);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", onMotion);
    };
  }, []);

  return <canvas ref={ref} className="site-snowfall" aria-hidden />;
}
