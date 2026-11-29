"use client";

import { useEffect } from "react";

/**
 * Lenis smooth scrolling, loaded after the page is interactive so it never blocks first paint
 * or the prerendered HTML. Skipped for reduced motion and touch-first devices (native scrolling
 * there is already smooth and Lenis would only add latency).
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let cancelled = false;
    let destroy: (() => void) | undefined;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ autoRaf: true, anchors: { offset: -72 }, lerp: 0.12 });
      document.documentElement.classList.add("lenis");
      destroy = () => {
        lenis.destroy();
        document.documentElement.classList.remove("lenis");
      };
    });

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, []);

  return null;
}
