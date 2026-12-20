import { useEffect, useState, type ReactNode } from "react";
import { content, profile, type Lang } from "./content";

/* ---------- icons ---------- */
const icon = "size-5 shrink-0";
const MailIcon = () => (
  <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
const LinkedInIcon = () => (
  <svg className={icon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);
const GitHubIcon = () => (
  <svg className={icon} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .32.21.69.82.57A12 12 0 0 0 12 .3Z" />
  </svg>
);
const DownloadIcon = () => (
  <svg className={icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
  </svg>
);
const PinIcon = () => (
  <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
const ArrowIcon = () => (
  <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);

/* ---------- helpers ---------- */
function getInitialLang(): Lang {
  const saved = localStorage.getItem("lang");
  if (saved === "pt" || saved === "en") return saved;
  return navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
}

function useReveal(deps: unknown[]) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

function Section({ id, eyebrow, title, intro, children }: { id: string; eyebrow: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="reveal mx-auto max-w-6xl px-6 py-20 md:py-28">
      <p className="font-mono text-sm text-accent">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h2>
      {intro && <p className="mt-3 max-w-2xl text-slate-400">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}

const Chip = ({ children }: { children: ReactNode }) => (
  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-300">{children}</span>
);

/* ---------- app ---------- */
export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = content[lang];

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useReveal([lang]);

  const navItems = [
    ["about", t.nav.about],
    ["skills", t.nav.skills],
    ["projects", t.nav.projects],
    ["experience", t.nav.experience],
    ["education", t.nav.education],
    ["contact", t.nav.contact],
  ] as const;

  const LangToggle = () => (
    <div className="flex rounded-full border border-white/10 p-0.5 font-mono text-xs" role="group" aria-label="Language">
      {(["pt", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1 uppercase transition ${lang === l ? "bg-accent text-ink" : "text-slate-400 hover:text-white"}`}
        >
          {l}
        </button>
      ))}
    </div>
  );

  return (
    <>
      {/* header */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || menuOpen ? "border-b border-white/5 bg-ink/80 backdrop-blur-lg" : ""}`}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="font-mono text-sm font-semibold text-white">
            <span className="text-accent">&lt;</span>john.lenes<span className="text-accent"> /&gt;</span>
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="text-sm text-slate-400 transition hover:text-white">
                {label}
              </a>
            ))}
            <LangToggle />
          </div>
          <div className="flex items-center gap-3 md:hidden">
            <LangToggle />
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="rounded-md p-2 text-slate-300 hover:bg-white/5"
              aria-label="Menu"
              aria-expanded={menuOpen}
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div className="border-t border-white/5 px-6 pb-4 md:hidden">
            {navItems.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="block py-2.5 text-slate-300 hover:text-white">
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main id="top">
        {/* hero */}
        <section className="relative overflow-hidden">
          <div className="bg-grid pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
          <div className="relative mx-auto max-w-6xl px-6 pt-36 pb-20 md:pt-44 md:pb-28">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-xs text-accent">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {t.hero.available}
            </div>
            <p className="mt-8 font-mono text-accent">{t.hero.greeting}</p>
            <h1 className="mt-2 text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl">{profile.name}</h1>
            <p className="mt-4 text-xl font-medium text-gradient sm:text-2xl">{t.hero.title}</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">{t.hero.pitch}</p>
            <p className="mt-4 flex items-center gap-1.5 text-sm text-slate-500">
              <PinIcon /> {t.hero.location}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:bg-teal-200"
              >
                {t.hero.ctaContact} <ArrowIcon />
              </a>
              <a
                href={profile.resume[lang]}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
              >
                <DownloadIcon /> {t.hero.ctaResume}
              </a>
              <div className="flex items-center gap-1 pl-1">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-lg p-3 text-slate-400 transition hover:bg-white/5 hover:text-white">
                  <LinkedInIcon />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-lg p-3 text-slate-400 transition hover:bg-white/5 hover:text-white">
                  <GitHubIcon />
                </a>
              </div>
            </div>

            <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
              {t.stats.map((s) => (
                <li key={s.label} className="bg-panel/90 px-6 py-5">
                  <p className="text-2xl font-semibold text-white">{s.value}</p>
                  <p className="mt-1 text-sm text-slate-400">{s.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* about */}
        <Section id="about" eyebrow="01. about" title={t.about.heading}>
          <div className="grid gap-6 text-lg leading-relaxed text-slate-400 md:grid-cols-2 md:gap-10">
            {t.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Section>

        {/* skills */}
        <Section id="skills" eyebrow="02. skills" title={t.skills.heading} intro={t.skills.intro}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.skills.groups.map((g, i) => (
              <div
                key={g.title}
                className={`rounded-2xl border border-white/10 bg-panel/60 p-6 transition hover:border-accent/30 ${i === 0 || i === 5 ? "lg:col-span-2" : ""}`}
              >
                <h3 className="font-semibold text-white">{g.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* projects */}
        <Section id="projects" eyebrow="03. projects" title={t.projects.heading} intro={t.projects.intro}>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {t.projects.items.map((p, i) => (
              <article
                key={p.name}
                className="group relative flex flex-col rounded-2xl border border-white/10 bg-panel/60 p-6 transition hover:-translate-y-1 hover:border-accent/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-slate-500">{String(i + 1).padStart(2, "0")}</span>
                  <span className="rounded-md bg-accent/10 px-2.5 py-1 text-right text-xs leading-snug text-accent">{p.tag}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white transition group-hover:text-accent">{p.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-slate-500">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        {/* experience */}
        <Section id="experience" eyebrow="04. experience" title={t.experience.heading}>
          <ol className="relative space-y-12 border-l border-white/10 pl-8 md:pl-10">
            {t.experience.jobs.map((job) => (
              <li key={job.company} className="relative">
                <span className="absolute -left-[37px] top-1.5 size-3 rounded-full border-2 border-accent bg-ink md:-left-[45px]" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-xl font-semibold text-white">
                    {job.role} <span className="text-accent">· {job.company}</span>
                  </h3>
                  <span className="font-mono text-sm text-slate-500">{job.period}</span>
                </div>
                {job.context && <p className="mt-1 text-sm text-slate-500">{job.context}</p>}
                <div className="mt-5 space-y-6">
                  {job.groups.map((g, gi) => (
                    <div key={gi}>
                      {g.title && <h4 className="mb-3 text-sm font-semibold text-slate-200">{g.title}</h4>}
                      <ul className="space-y-2.5">
                        {g.items.map((it) => (
                          <li key={it} className="flex gap-3 text-slate-400">
                            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent/60" />
                            <span className="leading-relaxed">{it}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* education */}
        <Section id="education" eyebrow="05. education" title={t.education.heading}>
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="space-y-5">
              <div className="rounded-2xl border border-white/10 bg-panel/60 p-6">
                <h3 className="font-semibold text-white">{t.education.degree}</h3>
                <p className="mt-1 text-slate-400">{t.education.school}</p>
                <p className="mt-3 font-mono text-sm text-slate-500">{t.education.date}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-panel/60 p-6">
                <h3 className="font-semibold text-white">{t.education.langHeading}</h3>
                <p className="mt-2 text-slate-400">{t.education.lang}</p>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-panel/60 p-6 lg:col-span-2">
              <h3 className="font-semibold text-white">{t.education.certsHeading}</h3>
              <ul className="mt-4 divide-y divide-white/5">
                {t.education.certs.map((c) => (
                  <li key={c.detail} className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <div>
                      <p className="text-sm font-medium text-accent">{c.issuer}</p>
                      <p className="mt-0.5 text-slate-300">{c.detail}</p>
                    </div>
                    <span className="shrink-0 font-mono text-sm text-slate-500">{c.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* contact */}
        <section id="contact" className="reveal mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-panel px-6 py-14 text-center md:px-16">
            <div className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-accent-2/15 blur-[100px]" />
            <p className="relative font-mono text-sm text-accent">06. contact</p>
            <h2 className="relative mt-2 text-3xl font-semibold tracking-tight text-white md:text-4xl">{t.contact.heading}</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-slate-400">{t.contact.text}</p>
            <div className="relative mt-10 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-ink transition hover:bg-teal-200">
                <MailIcon /> {profile.email}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5">
                <LinkedInIcon /> {t.contact.linkedin}
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5">
                <GitHubIcon /> {t.contact.github}
              </a>
              <a href={profile.resume[lang]} download className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5">
                <DownloadIcon /> {t.contact.resume}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p className="font-mono text-xs">{t.footer}</p>
        </div>
      </footer>
    </>
  );
}
