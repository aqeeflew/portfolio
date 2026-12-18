import { site, services } from "@/data/portfolio";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import RotatingRole from "@/components/RotatingRole";
import TrophyCard from "@/components/TrophyCard";
import Journey from "@/components/Journey";
import BootIntro from "@/components/BootIntro";
import SmoothScroll from "@/components/SmoothScroll";
import NetworkBg from "@/components/NetworkBg";
import Terminal from "@/components/Terminal";
import Fx from "@/components/Fx";
import IdBadge from "@/components/IdBadge";

/** Text with a [placeholder] is shown in amber so it's obvious what still needs filling in. */
function T({ children }: { children: string }) {
  return /\[.*\]/.test(children) ? (
    <span className="rounded bg-amber-400/10 text-amber-300 outline outline-1 outline-dashed outline-amber-400/40">
      {children}
    </span>
  ) : (
    <>{children}</>
  );
}

function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="reveal mb-10">
      <p className="mb-2 text-sm font-semibold tracking-widest text-accent uppercase">{kicker}</p>
      <h2 data-scramble className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
    </div>
  );
}

const whatsappUrl = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi ${site.name}! Saya berminat nak buat website portfolio.`)}`
  : "";
const waFor = (pkg: string) =>
  site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi ${site.name}! Saya berminat dengan pakej ${pkg} untuk website portfolio.`)}`
    : "";
const socials = site.socials.filter((s) => s.url);
const initials = site.name.slice(0, 2).toUpperCase();

export default function Home() {
  return (
    <>
      <a href="#about" className="skip-link">Skip to content</a>
      <div aria-hidden className="ambient" />
      <SmoothScroll />
      <BootIntro name={site.fullName} />
      <Nav name={site.name} showServices={services.show} />
      <Reveal />
      <Fx />

      <main id="top" className="overflow-x-hidden">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <NetworkBg />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[56rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-accent/25 via-accent-2/10 to-transparent blur-3xl"
          />
          <div className="relative mx-auto grid min-h-[92vh] max-w-6xl items-center gap-12 px-4 pt-24 pb-16 sm:px-6 lg:grid-cols-[1.25fr_1fr]">
            <div>
            {site.availableForWork && (
              <p className="reveal mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-line bg-white/5 px-3 py-1 text-sm text-mute">
                <span className="h-2 w-2 animate-pulse rounded-full bg-accent" /> {site.availabilityText}
              </p>
            )}
            <h1 className="reveal text-5xl font-extrabold tracking-tight sm:text-7xl">
              Hi, I&apos;m <span className="grad-text">{site.name}</span>
            </h1>
            <p className="reveal mt-4 h-9 text-2xl font-semibold text-slate-300 sm:text-3xl">
              <RotatingRole roles={site.roles} />
            </p>
            <p className="reveal mt-6 max-w-2xl text-lg leading-relaxed text-mute">{site.tagline}</p>
            <div className="reveal mt-10 grid gap-3 sm:flex sm:flex-wrap">
              <a
                href="#projects"
                className="rounded-full bg-accent px-6 py-3 text-center font-semibold text-ink transition hover:brightness-110"
              >
                View my work
              </a>
              {services.show && (
                <a
                  href="#services"
                  className="rounded-full border border-line bg-white/5 px-6 py-3 text-center font-semibold transition hover:bg-white/10"
                >
                  Get your own portfolio
                </a>
              )}
              {site.resumeUrl && (
                <a
                  href={site.resumeUrl}
                  download
                  className="rounded-full px-6 py-3 text-center font-semibold text-mute underline-offset-4 transition hover:text-white hover:underline"
                >
                  Download CV ↓
                </a>
              )}
            </div>
            </div>
            <div className="reveal">
              <Terminal
                data={{
                  name: site.name,
                  fullName: site.fullName,
                  roles: site.roles,
                  location: site.location,
                  email: site.email,
                  skills: site.skills,
                  projects: site.projects.map((p) => p.title),
                  achievements: site.achievements.map((a) => `${a.title} (${a.date})`),
                  certifications: site.certifications.map((c) => `${c.name} — ${c.issuer}`),
                }}
              />
              <p className="mt-3 text-center text-xs text-mute">Type a command or tap a chip · click the background to spawn nodes</p>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <SectionHead kicker="About" title="A bit about me" />
          <div className="grid items-start gap-10 md:grid-cols-[1fr_1.6fr]">
            <div className="reveal relative z-20">
              {site.avatar ? (
                <IdBadge
                  photo={site.avatar}
                  fullName={site.fullName}
                  title={site.badge.title}
                  subtitle={site.badge.subtitle}
                  idNo={site.badge.idNo}
                  location={site.location}
                />
              ) : (
                <div className="card grid aspect-square max-w-[12rem] place-items-center md:max-w-xs">
                  <span className="grad-text text-7xl font-extrabold">{initials}</span>
                </div>
              )}
              <p className="mt-2 text-center text-xs text-mute">{site.avatar ? "Grab the badge and pull it around ✋" : ""}</p>
            </div>
            <div>
              <div className="space-y-4 text-lg leading-relaxed text-slate-300">
                {site.about.map((p) => (
                  <p key={p} className="reveal">
                    <T>{p}</T>
                  </p>
                ))}
              </div>
              <div className="mt-10 grid grid-cols-3 gap-3">
                {site.stats.map((s) => (
                  <div key={s.label} className="card reveal p-5">
                    <p className="text-3xl font-extrabold" data-count={s.value}>
                      <T>{s.value}</T>
                    </p>
                    <p className="mt-1 text-sm text-mute">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* JOURNEY (scroll story) */}
        {site.journey.length > 0 && <Journey steps={site.journey} />}

        {/* SKILLS */}
        <section id="skills" className="border-y border-line bg-ink-2/60">
          <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
            <SectionHead kicker="Skills" title="What I work with" />
            <div className="grid gap-5 md:grid-cols-3">
              {site.skills.map((g) => (
                <div key={g.group} className="card reveal p-6">
                  <h3 className="mb-4 font-bold">{g.group}</h3>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span key={s} className="rounded-full border border-line bg-white/5 px-3 py-1 text-sm text-slate-300">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <SectionHead kicker="Projects" title="Things I've built" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {site.projects.map((p, idx) => (
              <article key={p.title + idx} data-tilt className="card reveal group flex flex-col p-6 hover:border-accent/40">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent/30 to-accent-2/20 font-bold text-accent">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <h3 className="text-xl font-bold">
                  {p.live ? (
                    <a href={p.live} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
                      <T>{p.title}</T> <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <T>{p.title}</T>
                  )}
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-mute">
                  <T>{p.description}</T>
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t, i) => (
                    <span key={t + i} className="text-xs font-semibold text-accent-2">
                      #<T>{t}</T>
                    </span>
                  ))}
                </div>
                {(p.live || p.code) && (
                  <div className="mt-5 flex gap-4 border-t border-line pt-4 text-sm font-semibold">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className="hover:text-accent">
                        {p.live.replace(/^https?:\/\//, "")} ↗
                      </a>
                    )}
                    {p.code && (
                      <a href={p.code} target="_blank" rel="noreferrer" className="text-mute hover:text-white">
                        Code ↗
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        {site.achievements.length > 0 && (
          <section id="achievements" className="border-t border-line bg-ink-2/60">
            <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
              <SectionHead kicker="Achievements" title="Wins & highlights" />
              <p className="reveal -mt-6 mb-10 text-mute">Tap a trophy to reveal the story 🎉</p>
              <div className="grid gap-6 lg:grid-cols-2">
                {site.achievements.map((a, i) => (
                  <TrophyCard key={a.title} a={a} index={i} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* EXPERIENCE */}
        <section id="experience" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
            <SectionHead kicker="Experience" title="Experience, education & certs" />
            <div className="grid gap-12 md:grid-cols-2">
              {[
                { label: "Experience", items: site.experience },
                { label: "Education", items: site.education },
              ].map((col) => (
                <div key={col.label}>
                  <h3 className="reveal mb-6 text-lg font-bold text-mute">{col.label}</h3>
                  <ol className="space-y-8 border-l border-line pl-6">
                    {col.items.map((e, i) => (
                      <li key={i} className="reveal relative">
                        <span className="absolute top-1.5 -left-[1.95rem] h-3 w-3 rounded-full border-2 border-accent bg-ink" />
                        <p className="text-sm text-accent">
                          <T>{e.period}</T>
                        </p>
                        <h4 className="mt-1 text-lg font-bold">
                          <T>{e.title}</T>
                        </h4>
                        <p className="text-mute">
                          <T>{e.org}</T>
                        </p>
                        <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-300 marker:text-mute">
                          {e.points.map((pt) => (
                            <li key={pt}>
                              <T>{pt}</T>
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
            {site.certifications.length > 0 && (
              <div className="mt-16">
                <h3 className="reveal mb-6 text-lg font-bold text-mute">Certifications</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {site.certifications.map((c) => (
                    <div key={c.name} className="card reveal flex items-start gap-4 p-5">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
                          <path d="M9 12l2 2 4-4" />
                        </svg>
                      </span>
                      <div>
                        <p className="font-bold">{c.name}</p>
                        <p className="text-sm text-mute">
                          {c.issuer} · {c.year}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SERVICES */}
        {services.show && (
          <section id="services" className="relative">
            <div
              aria-hidden
              className="pointer-events-none absolute top-1/3 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-accent-2/10 blur-3xl"
            />
            <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
              <SectionHead kicker={services.brand ? `Services · ${services.brand}` : "Services"} title={services.heading} />
              <p className="reveal -mt-6 mb-4 max-w-2xl text-lg text-mute">{services.intro}</p>
              {services.earlyBird && (
                <p className="reveal mb-10 inline-block rounded-full bg-amber-400/15 px-4 py-1.5 text-sm font-semibold text-amber-300">
                  🎉 {services.earlyBird}
                </p>
              )}
              {services.studentSpecial && (
                <div className="reveal relative mb-8 overflow-hidden rounded-[1.25rem] border-2 border-amber-400/70 bg-gradient-to-r from-amber-400/15 via-amber-400/5 to-transparent p-6 shadow-[0_0_40px_-10px_rgba(251,191,36,0.5)] sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-7">
                  <div>
                    <p className="text-xs font-bold tracking-widest text-amber-300 uppercase">🎓 Special student offer</p>
                    <p className="mt-1 text-xl font-extrabold sm:text-2xl">{services.studentSpecial.title}</p>
                    <p className="mt-1 max-w-2xl text-sm text-slate-300">{services.studentSpecial.text}</p>
                  </div>
                  <a
                    href={waFor("Student") || "#contact"}
                    target={whatsappUrl ? "_blank" : undefined}
                    rel="noreferrer"
                    className="mt-4 inline-block shrink-0 rounded-full bg-amber-400 px-6 py-3 text-center font-semibold text-ink transition hover:brightness-110 sm:mt-0"
                  >
                    {services.studentSpecial.cta}
                  </a>
                </div>
              )}
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {services.packages.map((pkg) => (
                  <div
                    key={pkg.name}
                    data-tilt
                    className={`reveal relative flex flex-col rounded-[1.25rem] p-7 ${
                      pkg.special
                        ? "border-2 border-amber-400 bg-gradient-to-b from-amber-400/15 to-transparent shadow-[0_0_45px_-12px_rgba(251,191,36,0.6)]"
                        : pkg.highlight
                          ? "border-2 border-accent bg-gradient-to-b from-accent/10 to-transparent"
                          : "card"
                    }`}
                  >
                    {pkg.special && (
                      <span className="absolute -top-3 left-7 rounded-full bg-amber-400 px-3 py-0.5 text-xs font-bold text-ink">
                        🎓 STUDENT SPECIAL
                      </span>
                    )}
                    {pkg.highlight && (
                      <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-0.5 text-xs font-bold text-ink">
                        MOST POPULAR
                      </span>
                    )}
                    <p className="text-sm font-semibold text-mute">
                      {pkg.name} · {pkg.tag}
                    </p>
                    <p className={`mt-3 text-4xl font-extrabold ${pkg.special ? "text-amber-300" : ""}`}>{pkg.price}</p>
                    <p className="text-sm text-mute">one-time · {pkg.who}</p>
                    <ul className="mt-6 flex-1 space-y-2.5 text-sm text-slate-300">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex gap-2">
                          <span className="text-accent">✓</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={waFor(pkg.name) || "#contact"}
                      target={whatsappUrl ? "_blank" : undefined}
                      aria-label={`Choose ${pkg.name} (${pkg.price}) on WhatsApp`}
                      rel="noreferrer"
                      className={`mt-7 rounded-full px-5 py-3 text-center font-semibold transition ${
                        pkg.special
                          ? "bg-amber-400 text-ink hover:brightness-110"
                          : pkg.highlight
                            ? "bg-accent text-ink hover:brightness-110"
                            : "border border-line hover:bg-white/5"
                      }`}
                    >
                      Choose {pkg.name}
                    </a>
                  </div>
                ))}
              </div>
              {services.addOns.length > 0 && (
                <div className="card reveal mt-8 p-6">
                  <p className="mb-4 font-bold">Add-ons</p>
                  <div className="flex flex-wrap gap-3">
                    {services.addOns.map((a) => (
                      <span key={a.name} className="rounded-full border border-line bg-white/5 px-4 py-2 text-sm">
                        {a.name} <span className="font-semibold text-accent">{a.price}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
          <div className="card reveal relative overflow-hidden p-8 text-center sm:p-14">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
            />
            <div className="relative">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
                Let&apos;s build <span className="grad-text">something</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-mute">
                Hiring for a security role, got a project, or want your own portfolio? Drop me a message — I usually reply within a day.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={site.email.includes("[") ? "#contact" : `mailto:${site.email}`}
                  className="rounded-full bg-accent px-6 py-3 font-semibold text-ink transition hover:brightness-110"
                >
                  <span className="inline-flex items-center gap-2">
                    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                    <T>{site.email}</T>
                  </span>
                </a>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-line bg-white/5 px-6 py-3 font-semibold transition hover:bg-white/10"
                  >
                    <span className="inline-flex items-center gap-2">
                      <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z" /></svg>
                      WhatsApp
                    </span>
                  </a>
                )}
              </div>
              {socials.length > 0 && (
                <div className="mt-6 flex justify-center gap-2 text-sm text-mute">
                  {socials.map((s) => (
                    <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full px-4 hover:bg-white/5 hover:text-white">
                      {s.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8 text-center text-sm text-mute">
        © {new Date().getFullYear()} {site.name}. Built with Next.js & Tailwind CSS.
      </footer>
    </>
  );
}
