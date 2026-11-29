"use client";
import { useEffect } from "react";

/**
 * Page-wide interactive effects:
 *  - `.card`        cursor spotlight glow (CSS vars --mx/--my)
 *  - `[data-tilt]`  3D tilt toward the cursor
 *  - `[data-scramble]` "decrypt" text when it scrolls into view or is hovered
 *  - `[data-count]` count up from 0 when it scrolls into view
 *  - top scroll progress bar (#scroll-progress)
 */
export default function Fx() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups: (() => void)[] = [];

    // Spotlight + tilt
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(".card,[data-tilt]");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      if (el.hasAttribute("data-tilt") && fine && !reduce) {
        const rx = ((y / r.height) - 0.5) * -8, ry = ((x / r.width) - 0.5) * 8;
        el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      }
    };
    const onOut = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-tilt]");
      if (el && !el.contains(e.relatedTarget as Node)) el.style.transform = "";
    };
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerout", onOut);
    cleanups.push(() => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    });

    // Scramble
    const GLYPHS = "!<>-_\\/[]{}=+*^?#01";
    const scramble = (el: HTMLElement) => {
      if (reduce || el.dataset.busy) return;
      const final = el.dataset.text ?? el.textContent ?? "";
      el.dataset.text = final;
      el.dataset.busy = "1";
      let frame = 0;
      const total = 22;
      const tick = () => {
        const done = Math.floor((frame / total) * final.length);
        el.textContent = final
          .split("")
          .map((c, i) => (i < done || c === " " ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join("");
        if (++frame <= total) requestAnimationFrame(tick);
        else { el.textContent = final; delete el.dataset.busy; }
      };
      tick();
    };
    const scrEls = document.querySelectorAll<HTMLElement>("[data-scramble]");
    const scrIo = new IntersectionObserver((es) =>
      es.forEach((e) => { if (e.isIntersecting) { scramble(e.target as HTMLElement); scrIo.unobserve(e.target); } }),
      { threshold: 0.6 }
    );
    scrEls.forEach((el) => {
      scrIo.observe(el);
      const h = () => scramble(el);
      el.addEventListener("mouseenter", h);
      cleanups.push(() => el.removeEventListener("mouseenter", h));
    });
    cleanups.push(() => scrIo.disconnect());

    // Count up
    const cntIo = new IntersectionObserver((es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        cntIo.unobserve(el);
        const m = (el.dataset.count ?? "").match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
        if (!m || reduce) return;
        const [, pre, num, post] = m, target = parseFloat(num), dec = (num.split(".")[1] ?? "").length;
        const t0 = performance.now(), dur = 1200;
        const step = (t: number) => {
          const k = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - k, 3);
          el.textContent = pre + (target * eased).toFixed(dec) + post;
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }),
      { threshold: 0.6 }
    );
    document.querySelectorAll("[data-count]").forEach((el) => cntIo.observe(el));
    cleanups.push(() => cntIo.disconnect());

    // Scroll progress
    const bar = document.getElementById("scroll-progress");
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    return () => cleanups.forEach((c) => c());
  }, []);

  return (
    <div
      id="scroll-progress"
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-2"
    />
  );
}
