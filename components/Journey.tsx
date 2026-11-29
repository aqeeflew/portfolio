"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { lenis } from "@/components/SmoothScroll";

type Step = { when: string; chapter: string; title: string; text: string; photo: string; photoPos?: string; tags: string[] };

const ICONS = ["🎓", "🛡️", "🏆", "🎤"];

/**
 * Scroll-driven story. On large screens the section pins and the chapters slide
 * past horizontally as you scroll, with a progress rail. On phones (or with
 * reduced motion) it falls back to a vertical timeline with light reveals.
 */
export default function Journey({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const el = root.current!;

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current!;
      // Measure to the last panel's left edge: parallax transforms inflate scrollWidth
      const panels = t.querySelectorAll<HTMLElement>("[data-panel]");
      const distance = () => panels[panels.length - 1].offsetLeft;
      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
          onUpdate: (st) => {
            if (bar.current) bar.current.style.transform = `scaleX(${st.progress})`;
            const active = Math.round(st.progress * (steps.length - 1));
            el.querySelectorAll<HTMLElement>("[data-dot]").forEach((d, i) =>
              d.classList.toggle("is-active", i <= active)
            );
          },
        },
      });
      // Settle on a whole chapter once scrolling stops, so nothing rests half-cut.
      // Leaning toward the scroll direction makes a small flick move one chapter.
      const st = tween.scrollTrigger!;
      const settle = () => {
        if (st.progress <= 0 || st.progress >= 1) return;
        const n = steps.length - 1;
        const f = st.progress * n;
        const idx = st.direction > 0 ? Math.min(n, Math.floor(f + 0.75)) : Math.max(0, Math.ceil(f - 0.75));
        const y = st.start + (idx / n) * (st.end - st.start);
        if (Math.abs(y - window.scrollY) < 2) return;
        if (lenis) lenis.scrollTo(y, { duration: 0.9, easing: (t) => 1 - Math.pow(1 - t, 3) });
        else window.scrollTo({ top: y, behavior: "smooth" });
      };
      ScrollTrigger.addEventListener("scrollEnd", settle);

      // Animate each panel's contents as it slides into view
      t.querySelectorAll<HTMLElement>("[data-panel]").forEach((panel) => {
        gsap.from(panel.querySelectorAll("[data-pop]"), {
          y: 60,
          opacity: 0,
          rotate: 2,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 75%", end: "left 35%", scrub: true },
        });
        const img = panel.querySelector("[data-photo]");
        if (img)
          gsap.fromTo(
            img,
            { clipPath: "inset(0 100% 0 0)", scale: 1.15 },
            {
              clipPath: "inset(0 0% 0 0)",
              scale: 1,
              ease: "power2.out",
              scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 80%", end: "left 30%", scrub: true },
            }
          );
        const big = panel.querySelector("[data-big]");
        if (big)
          gsap.fromTo(
            big,
            { xPercent: 30 },
            { xPercent: -30, ease: "none", scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left right", end: "right left", scrub: true } }
          );
      });
      return () => ScrollTrigger.removeEventListener("scrollEnd", settle);
    });

    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      el.querySelectorAll<HTMLElement>("[data-panel]").forEach((panel) => {
        gsap.from(panel.querySelectorAll("[data-pop]"), {
          y: 40,
          opacity: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: panel, start: "top 80%" },
        });
      });
    });

    return () => mm.revert();
  }, [steps.length]);

  return (
    <section ref={root} id="journey" className="relative overflow-hidden border-t border-line bg-[#070b17] lg:flex lg:h-screen lg:flex-col">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: "linear-gradient(#34d399 1px,transparent 1px),linear-gradient(90deg,#34d399 1px,transparent 1px)", backgroundSize: "48px 48px" }} />

      <div className="relative mx-auto w-full max-w-6xl shrink-0 px-4 pt-24 sm:px-6 lg:pt-[5.5rem]">
        <p className="mb-2 text-sm font-semibold tracking-widest text-accent uppercase">Journey</p>
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-3xl xl:text-4xl">From student to the national stage</h2>
        <p className="mt-2 hidden text-sm text-mute lg:block">Keep scrolling ↓ the story moves sideways</p>
      </div>

      <div
        ref={track}
        className="relative flex flex-col gap-16 px-4 pt-12 pb-24 sm:px-6 lg:min-h-0 lg:w-max lg:flex-1 lg:flex-row lg:items-stretch lg:gap-0 lg:px-0 lg:pt-4 lg:pb-24"
      >
        {steps.map((s, i) => (
          <article
            key={s.title}
            data-panel
            className="relative mx-auto w-full max-w-xl lg:flex lg:w-screen lg:max-w-none lg:items-center lg:justify-center lg:px-[8vw]"
          >
            <span
              data-big
              aria-hidden
              className="pointer-events-none absolute -top-6 right-0 text-[7rem] leading-none font-black text-white/[0.04] select-none lg:top-1/2 lg:right-[6vw] lg:-translate-y-1/2 lg:text-[18rem]"
            >
              0{i + 1}
            </span>
            <div className={`relative grid w-full items-center gap-8 lg:max-w-5xl lg:gap-12 ${s.photo ? "lg:grid-cols-[1.1fr_1fr]" : "lg:grid-cols-[auto_1fr]"}`}>
              {s.photo ? (
                <div data-pop className="overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-2xl shadow-accent/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img data-photo src={s.photo} alt={s.title} loading="lazy" style={{ objectPosition: s.photoPos ?? "50% 50%" }} className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-[min(52vh,27rem)]" />
                </div>
              ) : (
                <div data-pop className="grid h-28 w-28 place-items-center rounded-3xl bg-gradient-to-br from-accent/30 to-accent-2/10 text-6xl ring-1 ring-accent/30 lg:h-48 lg:w-48 lg:text-8xl">
                  {ICONS[i % ICONS.length]}
                </div>
              )}
              <div>
                <p data-pop className="font-mono text-sm text-accent">
                  {s.when} · Chapter {i + 1}
                </p>
                <p data-pop className="mt-2 text-sm font-bold tracking-[0.3em] text-mute uppercase">{s.chapter}</p>
                <h3 data-pop className="mt-2 text-3xl font-extrabold tracking-tight lg:text-4xl xl:text-5xl">{s.title}</h3>
                <p data-pop className="mt-4 text-lg leading-relaxed text-slate-300 lg:text-base xl:text-lg">{s.text}</p>
                <div data-pop className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Progress rail (desktop) */}
      <div className="absolute inset-x-0 bottom-10 hidden lg:block">
        <div className="relative mx-auto h-px max-w-3xl bg-white/10">
          <div ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-2" />
          <div className="absolute inset-0 flex items-center justify-between">
            {steps.map((s) => (
              <span key={s.when} data-dot className="journey-dot relative h-3 w-3 rounded-full border-2 border-white/20 bg-ink transition-colors">
                <span className="absolute top-4 left-1/2 -translate-x-1/2 font-mono text-[10px] whitespace-nowrap text-mute">{s.when}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
