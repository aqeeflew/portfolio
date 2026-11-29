"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type Photo = { src: string; alt: string; credit: string };

/** Photo grid: first photo large, the rest small. Click opens a full-screen viewer. */
export default function Gallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % photos.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, photos.length]);

  return (
    <>
      <div className="grid grid-cols-2 gap-2">
        {photos.map((p, i) => (
          <button
            key={p.src}
            onClick={(e) => { e.stopPropagation(); setOpen(i); }}
            className={`group relative overflow-hidden rounded-xl bg-white/5 ${
              i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-[4/3]"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.src}
              alt={p.alt}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            {p.credit && (
              <span className="absolute left-2 bottom-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white/80">
                {p.credit}
              </span>
            )}
          </button>
        ))}
      </div>

      {open !== null && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[open].alt}
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/90 p-4"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photos[open].src}
            alt={photos[open].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] max-w-full rounded-lg object-contain"
          />
          <p className="mt-4 max-w-xl text-center text-sm text-slate-300">
            {photos[open].alt}
            {photos[open].credit && <span className="text-mute"> · {photos[open].credit}</span>}
          </p>
          <button
            aria-label="Close"
            onClick={() => setOpen(null)}
            className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-xl hover:bg-white/20"
          >
            ×
          </button>
          {photos.length > 1 && (
            <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-2 sm:px-6">
              {[
                { l: "Previous", d: -1, c: "‹" },
                { l: "Next", d: 1, c: "›" },
              ].map((b) => (
                <button
                  key={b.l}
                  aria-label={b.l}
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpen((open + b.d + photos.length) % photos.length);
                  }}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-2xl hover:bg-white/20"
                >
                  {b.c}
                </button>
              ))}
            </div>
          )}
        </div>,
        document.body
      )}
    </>
  );
}
