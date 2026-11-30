"use client";
import { useEffect, useRef, useState } from "react";

type Data = {
  name: string;
  fullName: string;
  roles: string[];
  location: string;
  email: string;
  skills: { group: string; items: string[] }[];
  projects: string[];
  achievements: string[];
  certifications: string[];
};

type Line = { kind: "in" | "out" | "err"; text: string };

const HELP = [
  "Available commands:",
  "  whoami        who is this guy",
  "  skills        tech & security stack",
  "  projects      things I've built",
  "  achievements  wins & awards",
  "  certs         certifications",
  "  contact       how to reach me",
  "  hire          jump to contact section",
  "  clear         clear the screen",
];

/** A small fake shell visitors can type into. */
export default function Terminal({ data }: { data: Data }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const body = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const user = data.name.toLowerCase();

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    const out = (text: string | string[], kind: Line["kind"] = "out") =>
      (Array.isArray(text) ? text : [text]).map((t) => ({ kind, text: t }));
    let res: Line[] = [];
    switch (cmd) {
      case "": break;
      case "help": case "ls": case "?": res = out(HELP); break;
      case "whoami":
        res = out([`${data.fullName}`, `${data.roles.join(" · ")}`, `📍 ${data.location}`]); break;
      case "skills":
        res = out(data.skills.map((g) => `${g.group.padEnd(20)} ${g.items.join(", ")}`)); break;
      case "projects": res = out(data.projects.map((p) => `▸ ${p}`)); break;
      case "achievements": case "awards": res = out(data.achievements.map((a) => `🏆 ${a}`)); break;
      case "certs": case "certifications": res = out(data.certifications.map((c) => `✓ ${c}`)); break;
      case "contact": case "email": res = out([`email: ${data.email}`, "or type 'hire' to jump to the contact section"]); break;
      case "hire":
        res = out("Opening contact section… 🚀");
        setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 400);
        break;
      case "clear": setLines([]); return;
      case "sudo": case "sudo su": case "sudo -i":
        res = out(`${user} is not in the sudoers file. This incident will be reported. 😉`, "err"); break;
      case "rm -rf /": case "rm -rf /*": res = out("Nice try. Access denied by SOC. 🛡️", "err"); break;
      case "nmap": case "hack": res = out("Scanning… 0 vulnerabilities found. This site is patched. 🔒"); break;
      default: res = out(`command not found: ${cmd}. Type 'help'.`, "err");
    }
    setLines((l) => [...l, { kind: "in", text: raw }, ...res]);
  };

  // Auto-type a demo command once
  useEffect(() => {
    const demo = "whoami";
    let i = 0;
    const t = setInterval(() => {
      i++;
      setValue(demo.slice(0, i));
      if (i === demo.length) {
        clearInterval(t);
        setTimeout(() => {
          run(demo);
          setValue("");
          setLines((l) => [...l, { kind: "out", text: "Type 'help' to see what else you can do." }]);
        }, 350);
      }
    }, 110);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [lines]);

  return (
    <div
      className="card overflow-hidden bg-ink-2/55 font-mono text-[13px] shadow-2xl shadow-accent/10 backdrop-blur"
      onClick={() => input.current?.focus({ preventScroll: true })}
    >
      <div className="flex items-center gap-2 border-b border-line bg-white/5 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-red-400/80" />
        <span className="h-3 w-3 rounded-full bg-amber-400/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        <span className="ml-2 text-xs text-mute">{user}@soc: ~</span>
      </div>
      <div ref={body} className="h-64 overflow-y-auto p-4 leading-relaxed sm:h-72">
        {lines.map((l, i) => (
          <div key={i} className={`whitespace-pre-wrap break-words ${l.kind === "err" ? "text-red-300" : l.kind === "in" ? "text-white" : "text-slate-400"}`}>
            {l.kind === "in" && <span className="text-accent">{user}@soc:~$ </span>}
            {l.text}
          </div>
        ))}
        <form
          className="flex"
          onSubmit={(e) => {
            e.preventDefault();
            run(value);
            if (value.trim()) setHistory((h) => [value, ...h]);
            setHIdx(-1);
            setValue("");
          }}
        >
          <span className="shrink-0 text-accent">{user}@soc:~$&nbsp;</span>
          <input
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" && history.length) {
                e.preventDefault();
                const n = Math.min(hIdx + 1, history.length - 1);
                setHIdx(n); setValue(history[n]);
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                const n = hIdx - 1;
                setHIdx(n); setValue(n >= 0 ? history[n] : "");
              }
            }}
            aria-label="Terminal input"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="w-full min-w-0 bg-transparent text-white caret-accent outline-none"
          />
        </form>
      </div>
      <div className="flex flex-wrap gap-1.5 border-t border-line px-4 py-2.5">
        {["help", "skills", "projects", "achievements", "hire"].map((c) => (
          <button
            key={c}
            onClick={(e) => { e.stopPropagation(); run(c); }}
            className="min-h-8 rounded-md border border-line bg-white/5 px-2.5 py-1 text-xs text-mute transition hover:border-accent/50 hover:text-accent"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
