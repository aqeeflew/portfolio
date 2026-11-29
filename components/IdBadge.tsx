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

/**
 * A hanging ID badge on a lanyard. It sways gently, and visitors can grab it
 * and swing it around; it springs back with simple pendulum physics.
 */
export default function IdBadge({ photo, fullName, title, subtitle, idNo, location }: Props) {
  const rig = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rig.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 0, vel = 0, raf = 0, dragging = false, target = 0, t = 0, last = performance.now();
    let pivotX = 0, pivotY = 0;

    const frame = (now: number) => {
      const dt = Math.min(32, now - last) / 16.67;
      last = now;
      t += dt;
      if (dragging) {
        vel = (target - angle) * 0.35;
        angle += vel;
      } else {
        const breeze = reduce ? 0 : Math.sin(t * 0.03) * 0.6;
        const acc = -0.012 * (angle - breeze) - 0.045 * vel;
        vel += acc * dt;
        angle += vel * dt;
      }
      el.style.transform = `rotate(${angle}deg)`;
      if (card.current) card.current.style.transform = `rotateY(${Math.max(-25, Math.min(25, vel * 4))}deg)`;
      raf = requestAnimationFrame(frame);
    };

    const pivot = () => {
      const r = el.getBoundingClientRect();
      // Pivot is the top-centre of the rig (where the lanyard hangs from)
      pivotX = r.left + r.width / 2;
      pivotY = el.parentElement!.getBoundingClientRect().top;
    };
    const aim = (e: PointerEvent) => {
      const dx = e.clientX - pivotX, dy = Math.max(40, e.clientY - pivotY);
      target = Math.max(-70, Math.min(70, (-Math.atan2(dx, dy) * 180) / Math.PI));
    };
    const down = (e: PointerEvent) => {
      dragging = true;
      pivot();
      aim(e);
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => dragging && aim(e);
    const up = () => {
      if (!dragging) return;
      dragging = false;
      el.style.cursor = "";
    };
    // A quick nudge when the cursor brushes past
    const enter = (e: PointerEvent) => {
      if (!dragging && !reduce && e.pointerType === "mouse") vel += e.movementX > 0 ? -0.8 : 0.8;
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerenter", enter);
    if (!reduce) vel = 2.2; // little swing on load
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("pointerenter", enter);
    };
  }, []);

  const strapText = "AQEEF · SOC · SECURITY+ · ".repeat(6);

  return (
    <div className="relative mx-auto h-[42rem] w-full max-w-[18rem] select-none" style={{ perspective: "1000px" }}>
      <div
        ref={rig}
        className="absolute top-0 left-1/2 -ml-[7.5rem] flex w-[15rem] cursor-grab touch-pan-y flex-col items-center"
        style={{ transformOrigin: "50% 0" }}
        aria-label="ID badge — drag to swing"
        role="img"
      >
        {/* Lanyard strap */}
        <div className="relative h-28 w-7 overflow-hidden bg-gradient-to-b from-transparent via-accent to-accent-2 shadow-lg">
          <span
            className="absolute inset-x-0 top-1 font-mono text-[9px] font-bold tracking-[0.25em] whitespace-nowrap text-ink/80"
            style={{ writingMode: "vertical-rl" }}
          >
            {strapText}
          </span>
        </div>
        {/* Clip */}
        <div className="-mt-1 h-5 w-10 rounded-b-md border-2 border-slate-400 bg-gradient-to-b from-slate-300 to-slate-500 shadow" />
        <div className="-mt-1 h-4 w-3 rounded-full border-2 border-slate-400" />

        {/* Card */}
        <div
          ref={card}
          className="-mt-1 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#121a33] to-[#0b1020] shadow-2xl shadow-black/60"
          style={{ transformStyle: "preserve-3d" }}
        >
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
            <img src={photo} alt={fullName} draggable={false} className="aspect-[3/4] w-full object-cover" />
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
              {/* Barcode */}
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
