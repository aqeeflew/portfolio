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
  const [active, setActive] = useState("");
  const items = showServices ? links : links.filter((l) => l.href !== "#services");

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 10);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const ids = [...items.map((l) => l.href.slice(1)), "contact"];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showServices]);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-300 ${scrolled || open ? "px-3 pt-3" : ""}`}
    >
      <div className={`mx-auto max-w-6xl transition-[background-color,border-color,border-radius,box-shadow] duration-300 ${
          scrolled || open ? "glass-nav rounded-2xl" : "border border-transparent"
        }`}>
      <nav aria-label="Main" className="flex h-16 items-center justify-between px-4 sm:px-6">
        <a href="#top" className="text-lg font-extrabold tracking-tight">
          {name}
          <span className="text-accent">.</span>
        </a>
        <div className="hidden items-center gap-7 text-sm text-mute md:flex">
          {items.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href.slice(1) ? "location" : undefined}
              className="relative py-2 transition hover:text-white aria-[current]:text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform aria-[current]:after:scale-x-100"
            >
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
          className="grid h-11 w-11 place-items-center rounded-lg border border-line md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="flex flex-col gap-1 px-4 pb-4 md:hidden">
          {[...items, { href: "#contact", label: "Contact" }].map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={active === l.href.slice(1) ? "location" : undefined}
              className="rounded-lg px-3 py-3 text-mute hover:bg-white/5 hover:text-white aria-[current]:bg-accent/10 aria-[current]:text-accent"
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
