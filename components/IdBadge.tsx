"use client";
import { useEffect, useRef } from "react";

type Props = {
  photo: string;
  fullName: string;
  title: string;
  subtitle: string;
  idNo: string;
  location: string;
};

const REST = 112; // resting lanyard length in px

/**
 * A hanging ID badge on an elastic lanyard. Visitors can grab the card and pull
 * it anywhere: the lanyard stretches, and on release the card springs and swings
 * back. Simple 2D spring physics, no libraries.
 */
export default function IdBadge({ photo, fullName, title, subtitle, idNo, location }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const strap = useRef<HTMLDivElement>(null);
  const hanger = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = box.current!, s = strap.current!, h = hanger.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const p = { x: 0, y: REST + 5 }, v = { x: reduce ? 0 : 4, y: 0 };
    const off = { x: 0, y: 0 };
    let dragging = false, raf = 0, t = 0, last = performance.now(), tilt = 0;

    const render = () => {
      const len = Math.hypot(p.x, p.y);
      const ang = (-Math.atan2(p.x, p.y) * 180) / Math.PI;
      const w = Math.max(14, 28 - Math.max(0, len - REST) * 0.04); // thins as it stretches
      s.style.height = `${len}px`;
      s.style.width = `${w}px`;
      s.style.marginLeft = `${-w / 2}px`;
      s.style.transform = `rotate(${ang}deg)`;
      tilt += ((dragging ? 0 : -v.x * 1.6) - tilt) * 0.2;
      h.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${ang * 0.85 + tilt}deg)`;
    };

    const frame = (now: number) => {
      const dt = Math.min(2, (now - last) / 16.67);
      last = now;
      t += dt;
      if (!dragging) {
        // Pendulum on an elastic strap: gravity pulls down, the strap pulls
        // back toward the clip only when stretched past its rest length.
        const breeze = reduce ? 0 : Math.sin(t * 0.025) * 0.015;
        const len = Math.hypot(p.x, p.y) || 1;
        let ax = breeze, ay = 0.5;
        if (len > REST) {
          const f = (len - REST) * 0.05;
          ax -= (p.x / len) * f;
          ay -= (p.y / len) * f;
          // extra damping along the strap so it doesn't bounce like a pogo stick
          const vr = (v.x * p.x + v.y * p.y) / len;
          ax -= (p.x / len) * vr * 0.35;
          ay -= (p.y / len) * vr * 0.35;
        }
        v.x = (v.x + ax * dt) * Math.pow(0.965, dt);
        v.y = (v.y + ay * dt) * Math.pow(0.965, dt);
        const sp = Math.hypot(v.x, v.y);
        if (sp > 30) { v.x *= 30 / sp; v.y *= 30 / sp; }
        p.x += v.x * dt;
        p.y += v.y * dt;
        if (p.y < 30) { p.y = 30; v.y = Math.abs(v.y) * 0.3; }
      }
      render();
      raf = requestAnimationFrame(frame);
    };

    const pivot = () => {
      const r = root.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top };
    };
    const limitX = () => Math.min(320, window.innerWidth / 2 - 24);

    const down = (e: PointerEvent) => {
      dragging = true;
      const pv = pivot();
      off.x = e.clientX - pv.x - p.x;
      off.y = e.clientY - pv.y - p.y;
      h.setPointerCapture(e.pointerId);
      h.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const pv = pivot();
      const nx = Math.max(-limitX(), Math.min(limitX(), e.clientX - pv.x - off.x));
      const ny = Math.max(30, Math.min(460, e.clientY - pv.y - off.y));
      v.x = nx - p.x;
      v.y = ny - p.y;
      p.x = nx;
      p.y = ny;
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      h.style.cursor = "";
      v.x = Math.max(-25, Math.min(25, v.x));
      v.y = Math.max(-25, Math.min(25, v.y));
    };
    const enter = (e: PointerEvent) => {
      if (!dragging && !reduce && e.pointerType === "mouse") v.x += e.movementX > 0 ? 3 : -3;
    };

    h.addEventListener("pointerdown", down);
    h.addEventListener("pointermove", move);
    h.addEventListener("pointerup", up);
    h.addEventListener("pointercancel", up);
    h.addEventListener("pointerenter", enter);
    render();
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      h.removeEventListener("pointerdown", down);
      h.removeEventListener("pointermove", move);
      h.removeEventListener("pointerup", up);
      h.removeEventListener("pointercancel", up);
      h.removeEventListener("pointerenter", enter);
    };
  }, []);

  const strapText = "AQEEF · SOC · SECURITY+ · ".repeat(12);

  return (
    <div ref={box} className="relative mx-auto h-[42rem] w-full max-w-[18rem] select-none">
      {/* Elastic lanyard: anchored at the top centre, stretched and rotated by JS */}
      <div
        ref={strap}
        aria-hidden
        className="absolute top-0 left-1/2 overflow-hidden bg-gradient-to-b from-transparent via-accent to-accent-2 shadow-lg"
        style={{ width: 28, marginLeft: -14, height: REST, transformOrigin: "50% 0" }}
      >
        <span
          className="absolute inset-x-0 top-1 font-mono text-[9px] font-bold tracking-[0.25em] whitespace-nowrap text-ink/80"
          style={{ writingMode: "vertical-rl" }}
        >
          {strapText}
        </span>
      </div>

      {/* Clip + card, positioned at the end of the lanyard */}
      <div
        ref={hanger}
        role="img"
        aria-label={`ID badge of ${fullName}, drag it around`}
        className="absolute top-0 left-1/2 -ml-[7.5rem] flex w-[15rem] cursor-grab touch-pan-y flex-col items-center will-change-transform"
        style={{ transformOrigin: "50% 0", transform: `translate(0px, ${REST}px)` }}
      >
        <div className="-mt-1 h-5 w-10 rounded-b-md border-2 border-slate-400 bg-gradient-to-b from-slate-300 to-slate-500 shadow" />
        <div className="-mt-1 h-4 w-3 rounded-full border-2 border-slate-400" />
        <div className="-mt-1 w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#1a2546]/70 to-[#0b1020]/80 shadow-2xl shadow-black/60 ring-1 ring-inset ring-white/5 backdrop-blur-xl">
          <div className="mx-auto mt-3 h-2 w-12 rounded-full bg-black/60 ring-1 ring-white/10" />
          <div className="flex items-center justify-between px-5 pt-3">
            <span className="rounded bg-accent/15 px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest text-accent">
              AUTHORIZED
            </span>
            <span className="font-mono text-[10px] text-mute">{idNo}</span>
          </div>
          <p className="px-5 pt-2 text-[1.65rem] leading-none font-black tracking-tight text-white">
            {title.split(" ").map((w, i) => (
              <span key={i} className={i === 0 ? "grad-text block" : "block"}>
                {w}
              </span>
            ))}
          </p>
          <div className="relative mx-5 mt-4 overflow-hidden rounded-xl bg-ink ring-2 ring-accent/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo} alt={fullName} draggable={false} className="pointer-events-none aspect-[3/4] w-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
            <span className="absolute bottom-2 left-2 rounded bg-black/50 px-1.5 py-0.5 font-mono text-[9px] text-accent backdrop-blur">
              ● ONLINE
            </span>
          </div>
          <div className="px-5 pt-3 pb-4">
            <p className="text-sm font-extrabold tracking-wide text-white uppercase">{fullName}</p>
            <p className="text-xs text-mute">{subtitle}</p>
            <div className="mt-3 flex items-end justify-between">
              <p className="text-[10px] text-mute">📍 {location}</p>
              <div className="flex h-6 items-end gap-[2px]" aria-hidden>
                {[2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1].map((w, i) => (
                  <span key={i} className="h-full bg-slate-300/80" style={{ width: w }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
