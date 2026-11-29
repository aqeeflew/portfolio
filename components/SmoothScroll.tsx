"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Buttery wheel scrolling (Lenis) kept in sync with GSAP ScrollTrigger.
 * Touch devices keep native scrolling, and reduced-motion users are left alone.
 */
/** The running Lenis instance (null on touch-only/reduced-motion), for scripted scrolls. */
export let lenis: Lenis | null = null;

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const l = (lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, anchors: { offset: -64 },
      // Pause while the boot intro or a lightbox has locked scrolling
      virtualScroll: () => document.documentElement.style.overflow !== "hidden" && document.body.style.overflow !== "hidden",
    }));
    l.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenis = null;
    };
  }, []);
  return null;
}
