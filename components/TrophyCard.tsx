"use client";
import { useRef, useState } from "react";
import Gallery from "@/components/Gallery";

type Photo = { src: string; alt: string; credit: string };
type Achievement = { title: string; event: string; date: string; prize: string; description: string; photos: Photo[] };

const COLORS = ["#34d399", "#22d3ee", "#fbbf24", "#f472b6", "#a78bfa", "#ffffff"];

/** Burst of confetti + a glitch flash from the centre of `host`. */
function celebrate(host: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = host.getBoundingClientRect();
  const layer = document.createElement("div");
  layer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:150;overflow:hidden";
  document.body.appendChild(layer);
  const cx = r.left + r.width / 2, cy = r.top + r.height * 0.4;
  const n = window.innerWidth < 640 ? 36 : 60;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("span");
    const size = 5 + Math.random() * 6;
    p.style.cssText = `position:absolute;left:${cx}px;top:${cy}px;width:${size}px;height:${size * (Math.random() > 0.5 ? 1 : 0.45)}px;background:${COLORS[i % COLORS.length]};border-radius:${Math.random() > 0.6 ? "50%" : "2px"}`;
    layer.appendChild(p);
    const ang = Math.random() * Math.PI * 2, dist = 120 + Math.random() * 220;
    const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist - 120;
    p.animate(
      [
        { transform: "translate(-50%,-50%) rotate(0deg)", opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${Math.random() * 720}deg)`, opacity: 1, offset: 0.55 },
        { transform: `translate(calc(-50% + ${dx * 1.1}px), calc(-50% + ${dy + 260}px)) rotate(${Math.random() * 1080}deg)`, opacity: 0 },
      ],
      { duration: 1300 + Math.random() * 600, easing: "cubic-bezier(.15,.7,.3,1)", fill: "forwards" }
    );
  }
  host.animate(
    [
      { filter: "none", transform: "translate(0,0)" },
      { filter: "hue-rotate(90deg) saturate(2)", transform: "translate(-4px,2px)" },
      { filter: "hue-rotate(-60deg)", transform: "translate(3px,-2px)" },
      { filter: "none", transform: "translate(0,0)" },
    ],
    { duration: 260, easing: "steps(4)" }
  );
  setTimeout(() => layer.remove(), 2200);
}

/** Achievement shown as a trophy card; click to flip and reveal photos + story. */
export default function TrophyCard({ a, index }: { a: Achievement; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const celebrated = useRef(false);
  const host = useRef<HTMLDivElement>(null);
  const frontBtn = useRef<HTMLButtonElement>(null);
  const backBtn = useRef<HTMLButtonElement>(null);
  // Button flips move focus to the other face's button, since the hidden face goes inert.
  const flipFromButton = (to: React.RefObject<HTMLButtonElement | null>) => {
    toggle();
    setTimeout(() => to.current?.focus({ preventScroll: true }), 0);
  };
  const [rank, eventName] = a.title.includes(" — ") ? a.title.split(" — ") : [a.title, a.event];
  const medal = index === 0 ? "🏆" : "🏅";

  const toggle = () => {
    const next = !flipped;
    setFlipped(next);
    if (next && !celebrated.current && host.current) {
      celebrated.current = true;
      setTimeout(() => host.current && celebrate(host.current), 350);
    }
  };

  return (
    <div ref={host} className="flip reveal">
      <div
        className={`flip-inner ${flipped ? "is-flipped" : ""}`}
        // Whole card stays clickable for mouse/touch. Ignore clicks that bubble up
        // from the photo lightbox (it's portalled outside this DOM node).
        onClick={(e) => e.currentTarget.contains(e.target as Node) && !(e.target as HTMLElement).closest("button") && toggle()}
      >
        {/* FRONT: trophy */}
        <div inert={flipped} className="flip-face card relative flex cursor-pointer flex-col items-center justify-center overflow-hidden p-8 text-center">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(251,191,36,0.18),transparent_60%)]" />
          <div className="relative grid h-40 w-40 place-items-center">
            <div aria-hidden className="trophy-ring absolute inset-0 rounded-full border-2 border-dashed border-amber-300/40" />
            <div aria-hidden className="absolute inset-4 rounded-full bg-gradient-to-br from-amber-300/25 to-accent/10 blur-md" />
            <span className="trophy-float relative text-7xl drop-shadow-[0_0_25px_rgba(251,191,36,0.6)]">{medal}</span>
          </div>
          <p className="relative mt-6 text-xs font-bold tracking-[0.35em] text-amber-300 uppercase">{a.date}</p>
          <h3 className="relative mt-3 text-2xl font-black tracking-tight sm:text-3xl">{rank}</h3>
          <p className="relative mt-1 text-lg font-semibold text-slate-300">{eventName}</p>
          {a.prize && (
            <p className="relative mt-4 rounded-full bg-amber-400/15 px-4 py-1.5 text-sm font-bold text-amber-300">Prize: {a.prize}</p>
          )}
          <button
            ref={frontBtn}
            type="button"
            onClick={() => flipFromButton(backBtn)}
            aria-expanded={flipped}
            aria-label={`Reveal the story behind ${rank}, ${eventName}`}
            className="relative mt-6 min-h-11 rounded-full border border-accent/30 bg-accent/10 px-5 text-sm font-semibold text-accent transition hover:bg-accent/20"
          >
            Reveal the story ↻
          </button>
        </div>

        {/* BACK: photos + story */}
        <div inert={!flipped} className="flip-face flip-back card flex cursor-pointer flex-col overflow-hidden p-3">
          <Gallery photos={a.photos} />
          <div className="flex flex-1 flex-col p-4 pt-5">
            <p className="text-xs font-semibold text-accent">
              {a.date} · {a.event}
            </p>
            <h3 className="mt-2 text-xl font-bold">{a.title}</h3>
            <p className="mt-3 leading-relaxed text-slate-300">{a.description}</p>
            <button
              ref={backBtn}
              type="button"
              onClick={() => flipFromButton(frontBtn)}
              className="mt-auto self-start pt-4 text-sm font-semibold text-mute underline-offset-4 transition hover:text-white hover:underline"
            >
              ↻ Flip back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
