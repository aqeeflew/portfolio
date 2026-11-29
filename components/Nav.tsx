"use client";
import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#journey", label: "Journey" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#experience", label: "Experience" },
  { href: "#services", label: "Services" },
];

export default function Nav({ name, showServices }: { name: string; showServices: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const items = showServices ? links : links.filter((l) => l.href !== "#services");

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-300 ${scrolled || open ? "px-3 pt-3" : ""}`}
    >
      <div className={`mx-auto max-w-6xl transition-[background-color,border-color,border-radius,box-shadow] duration-300 ${
          scrolled || open ? "glass-nav rounded-2xl" : "border border-transparent"
        }`}>
      <nav className="flex h-16 items-center justify-between px-4 sm:px-6">
        <a href="#top" className="text-lg font-extrabold tracking-tight">
          {name}
          <span className="text-accent">.</span>
        </a>
        <div className="hidden items-center gap-7 text-sm text-mute md:flex">
          {items.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-white">
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-accent px-4 py-2 font-semibold text-ink transition hover:brightness-110"
          >
            Contact
          </a>
        </div>
        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-line md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
      {open && (
        <div className="flex flex-col gap-1 px-4 pb-4 md:hidden">
          {[...items, { href: "#contact", label: "Contact" }].map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-mute hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
      </div>
    </header>
  );
}
