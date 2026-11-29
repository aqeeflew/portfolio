"use client";
import { useEffect, useRef, useState } from "react";

const LINES = [
  "[ OK ] Initializing secure session…",
  "[ OK ] Loading SIEM modules: wazuh · sysmon · pfsense",
  "[ OK ] Verifying certificate: CompTIA Security+ SY0-701",
  "[ OK ] Threat level: LOW · Firewall: ACTIVE",
  "[ >> ] Decrypting identity…",
];
const GLYPHS = "!<>-_\\/[]{}=+*^?#01ABCDEF";
const KEY = "boot-intro-seen";

/**
 * A ~2.5s hacker-style boot screen that types a few log lines, "decrypts" the
 * name, then slides away. Shown once per browser session, skippable with a
 * click or any key, and skipped entirely for reduced-motion users.
 */
export default function BootIntro({ name }: { name: string }) {
  const [show, setShow] = useState(true);
  const [lines, setLines] = useState<string[]>([]);
  const [decoded, setDecoded] = useState("");
  const [leaving, setLeaving] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setShow(false);
      return;
    }
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    document.documentElement.style.overflow = "hidden";

    const at = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));
    LINES.forEach((l, i) => at(120 + i * 230, () => setLines((x) => [...x, l])));

    // Decrypt the name
    const start = 120 + LINES.length * 230;
    const target = name.toUpperCase();
    const steps = 16;
    for (let s = 0; s <= steps; s++) {
      at(start + s * 45, () => {
        const done = Math.floor((s / steps) * target.length);
        setDecoded(
          target
            .split("")
            .map((c, i) => (i < done || c === " " ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
            .join("")
        );
      });
    }
    at(start + steps * 45 + 550, () => setLeaving(true));
    at(start + steps * 45 + 1150, () => finish());

    const skip = () => {
      setLeaving(true);
      at(450, () => finish());
    };
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      timers.current.forEach(clearTimeout);
      window.removeEventListener("keydown", skip);
      document.documentElement.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const finish = () => {
    timers.current.forEach(clearTimeout);
    document.documentElement.style.overflow = "";
    setShow(false);
  };

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-label="Intro animation, press any key to skip"
      onClick={() => {
        setLeaving(true);
        setTimeout(finish, 450);
      }}
      className={`boot-overlay fixed inset-0 z-[200] flex cursor-pointer items-center justify-center bg-[#05070f] transition-[clip-path] duration-500 ease-in ${
        leaving ? "[clip-path:inset(0_0_100%_0)]" : "[clip-path:inset(0_0_0_0)]"
      }`}
    >
      {/* scanlines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "repeating-linear-gradient(0deg,#fff 0 1px,transparent 1px 3px)" }}
      />
      <div className="w-full max-w-xl px-6 font-mono">
        <div className="min-h-[9rem] space-y-1 text-xs text-emerald-400/80 sm:text-sm">
          {lines.map((l, i) => (
            <p key={i} className="boot-line">
              {l}
            </p>
          ))}
        </div>
        <p className="mt-6 text-4xl font-black tracking-tight text-white sm:text-6xl">
          <span className="grad-text">{decoded || " "}</span>
        </p>
        {decoded === name.toUpperCase() && (
          <p className="boot-line mt-3 text-xs tracking-[0.3em] text-accent sm:text-sm">ACCESS GRANTED ✓</p>
        )}
        <p className="absolute right-0 bottom-6 left-0 text-center text-[11px] text-slate-500">click or press any key to skip</p>
      </div>
    </div>
  );
}
