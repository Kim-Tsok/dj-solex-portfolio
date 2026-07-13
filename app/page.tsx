"use client";

import { useState } from "react";

type Persona = "dj" | "dev" | "tech";

const P = {
  dj: {
    label: "DJ",
    accent: "#0033FF",
    bg: "#09090f",
    tagline: "The best mixes, \nalways shutting down.",
    sub: "Sound architect. Craft curator.",
    ctaLabel: "Book a Set",
    ticker: [
      "R&B",
      "POP",
      "HIP-HOP",
      "RAP",
      "GOSPEL",
      "AFROBEATS",
      "AMAPIANO",
      "DANCEHALL",
      "MIXCLOUD",
      "LIVE SETS",
      "BOOKINGS",
      "COLLABS",
    ],
    heroImg:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1400&h=900&fit=crop&auto=format",
    workLabel: "Sets & Events",
    contactLine: "Book the set.",
  },
  dev: {
    label: "Dev",
    accent: "#00D96A",
    bg: "#060e09",
    tagline: "I build systems\nthat actually work.",
    sub: "Diploma in Computer Software Engineering. Web developer. Problem-driven.",
    ctaLabel: "View Projects",
    ticker: [
      "PYTHON",
      "HTML",
      "CSS",
      "JAVASCRIPT",
      "DJANGO",
      "JAVA",
      "MONGODB",
      "OPEN TO ROLES",
    ],
    heroImg:
      "https://images.unsplash.com/photo-1520583457224-aee11bad5112?w=1400&h=900&fit=crop&auto=format",
    workLabel: "Projects",
    contactLine: "Build together.",
  },
  tech: {
    label: "Tech",
    accent: "#FF7A00",
    bg: "#0e0803",
    tagline: "If it's broken,\nI'll fix it. Simple.",
    sub: "Phones, laptops, desktops. Fast turnaround. Honest pricing.",
    ctaLabel: "Get a Quote",
    ticker: [
      "SYSTEM INSTALLATION",
      "SYSTEM MAINTENANCE",
      "PHONE REPAIRS",
      "PHONE FLASHING",
      "SCREEN REPAIR",
      "BATTERY SWAP",
      "LOCK SCREEN BYPASS",
      "NETWORK DIAGNOSTICS",
      "DJ SERVICES",
      "IOS",
      "ANDROID",
      "WINDOWS",
    ],
    heroImg:
      "https://images.unsplash.com/photo-1550041473-d296a3a8a18a?w=1400&h=900&fit=crop&auto=format",
    workLabel: "Services",
    contactLine: "Fix it today.",
  },
};

const WORK = {
  dj: [
    {
      n: "01",
      title: "Rock FM 98.9",
      meta: "Radio · Jos",
      desc: "On-air sets spanning R&B, Afrobeats, Amapiano, and more.",
    },
    {
      n: "02",
      title: "Crest Hotel",
      meta: "Live event",
      desc: "Curated playlists and high-energy sets for guests and events.",
    },
    {
      n: "03",
      title: "Elim Suite",
      meta: "Live event",
      desc: "Full-night DJ coverage — reading the room and keeping the vibe right.",
    },
    {
      n: "04",
      title: "Spoons Sensation",
      meta: "Live event",
      desc: "Club and lounge sets across Hip-Hop, Dancehall, and Pop.",
    },
    {
      n: "05",
      title: "Kings and Queens",
      meta: "Live event",
      desc: "Event DJ sets built around crowd energy and genre-blended transitions.",
    },
    {
      n: "06",
      title: "C-Vibes Lounge",
      meta: "Live event",
      desc: "Lounge sessions with Gospel, R&B, and Afrobeats in the mix.",
    },
  ],
  dev: [
    {
      n: "01",
      title: "Deejay Solex Site",
      meta: "Live site",
      desc: "Personal DJ portfolio and booking site — built and deployed on Vercel.",
      link: "https://deejay-solex-site.vercel.app/",
    },
    {
      n: "02",
      title: "Ritty's Palace",
      meta: "Live site",
      desc: "Business website designed and built from scratch — live and deployed.",
      link: "https://rittys-palace.vercel.app/",
    },
    {
      n: "03",
      title: "More on GitHub",
      meta: "Open source",
      desc: "Additional projects and code samples on my GitHub profile.",
      link: "https://github.com/djsolex8-art",
    },
  ],
  tech: [
    {
      n: "01",
      title: "Calibrator Separation from Screen",
      meta: "Display repair",
      desc: "Separated a faulty calibrator from the screen without damaging the display assembly.",
    },
    {
      n: "02",
      title: "Bricked Phone Recovery",
      meta: "Firmware / flashing",
      desc: "Recovered a fully bricked device through flashing and firmware restoration.",
    },
    {
      n: "03",
      title: "Lock Screen Bypass",
      meta: "Software repair",
      desc: "Bypassed a locked screen and restored device access for the owner.",
    },
    {
      n: "04",
      title: "Faulty Network Card",
      meta: "Hardware diagnostics",
      desc: "Diagnosed intermittent connectivity down to a faulty network card.",
    },
    {
      n: "05",
      title: "System Installation & Maintenance",
      meta: "PC services",
      desc: "Clean OS installs, driver setup, and ongoing system maintenance for clients.",
    },
  ],
};

const CERTS = [
  {
    year: "—",
    title: "Diploma in Computer Software Engineering",
    org: "Software Engineering",
    flag: true,
  },
  {
    year: "2024",
    title: "HCIA-Cloud Computing V5.5",
    org: "Huawei Certified Associate",
    flag: false,
  },
];

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/solomon-caleb" },
  { label: "Instagram", href: "https://instagram.com/officialdjsolex24" },
  { label: "Facebook", href: "https://www.facebook.com/solomon.caleb1" },
  { label: "TikTok", href: "https://tiktok.com/@deejaysolex24" },
  { label: "X", href: "https://twitter.com/djsolex24" },
  { label: "Snapchat", href: "https://snapchat.com/add/djsolex24" },
  { label: "Mixcloud", href: "https://www.mixcloud.com/DeejaySolex/" },
  { label: "GitHub", href: "https://github.com/djsolex8-art" },
];

function Marquee({ items, accent }: { items: string[]; accent: string }) {
  const doubled = [...items, ...items];
  return (
    <div
      className="overflow-hidden border-t border-b py-2.5 sm:py-3 w-full"
      style={{ borderColor: "rgba(255,255,255,0.07)" }}
    >
      <div className="flex w-max animate-marquee">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 sm:gap-4 px-4 sm:px-6 text-[10px] sm:text-xs font-bold tracking-[0.14em] sm:tracking-[0.18em] uppercase text-white/30 shrink-0"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            {item}
            <span
              className="w-1 h-1 rounded-full inline-block shrink-0"
              style={{ backgroundColor: accent, opacity: 0.6 }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}

function WorkRow({
  item,
  accent,
  accentRgb,
}: {
  item: { n: string; title: string; meta: string; desc: string; link?: string };
  accent: string;
  accentRgb: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border-b cursor-pointer group"
      style={{ borderColor: "rgba(255,255,255,0.07)" }}
      onClick={() => setOpen((v) => !v)}
    >
      <div className="flex items-start sm:items-baseline gap-3 sm:gap-6 py-4 sm:py-5 transition-all duration-200">
        <span
          className="text-xs font-bold w-7 sm:w-8 shrink-0 tabular-nums pt-1 sm:pt-0"
          style={{
            fontFamily: "'DM Mono', monospace",
            color: open ? accent : "rgba(255,255,255,0.2)",
          }}
        >
          {item.n}
        </span>
        <span
          className="font-extrabold text-base sm:text-xl lg:text-2xl flex-1 min-w-0 text-white group-hover:text-[var(--a)] transition-colors duration-200 break-words"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          {item.title}
        </span>
        <span
          className="text-xs text-white/25 hidden md:block shrink-0 max-w-[140px] text-right"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          {item.meta}
        </span>
        <span
          className="text-white/25 transition-transform duration-300 text-sm shrink-0 pt-1 sm:pt-0"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
        >
          +
        </span>
      </div>
      {open && (
        <div className="pb-4 sm:pb-5 pl-10 sm:pl-14 pr-1">
          <p className="text-white/50 text-sm leading-relaxed max-w-xl">
            {item.desc}
          </p>
          {"link" in item && item.link && (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs mt-3 hover:underline"
              style={{ fontFamily: "'DM Mono', monospace", color: accent }}
              onClick={(e) => e.stopPropagation()}
            >
              View project ↗
            </a>
          )}
          <p
            className="text-xs mt-2 md:hidden"
            style={{ fontFamily: "'DM Mono', monospace", color: accent }}
          >
            {item.meta}
          </p>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [persona, setPersona] = useState<Persona>("dj");
  const cfg = P[persona];
  const accentRgb =
    persona === "dj"
      ? "0,51,255"
      : persona === "dev"
      ? "0,217,106"
      : "255,122,0";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        :root { --a: ${cfg.accent}; }
      `}</style>

      <div
        className="min-h-screen text-white transition-colors duration-700 overflow-x-hidden w-full"
        style={
          {
            backgroundColor: cfg.bg,
            fontFamily: "'Inter', sans-serif",
            "--a": cfg.accent,
          } as React.CSSProperties
        }
      >
        {/* ── NAV ── */}
        <nav
          className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between gap-3 px-4 sm:px-6 lg:px-12 h-14 sm:h-16 max-w-[100vw]"
          style={{
            backgroundColor: cfg.bg,
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <span
            className="font-extrabold text-lg sm:text-xl tracking-tight transition-colors duration-500 shrink-0"
            style={{ fontFamily: "'Syne', sans-serif", color: cfg.accent }}
          >
            SOLEX.
          </span>

          {/* Persona switch */}
          <div
            className="flex items-stretch border rounded-lg sm:rounded-xl overflow-hidden min-w-0"
            style={{ borderColor: "rgba(255,255,255,0.1)" }}
          >
            {(["dj", "dev", "tech"] as Persona[]).map((key) => (
              <button
                key={key}
                onClick={() => setPersona(key)}
                className="px-2.5 sm:px-4 lg:px-5 py-2 text-[10px] sm:text-xs font-extrabold tracking-[0.06em] sm:tracking-[0.1em] uppercase transition-all duration-300"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  backgroundColor:
                    persona === key ? P[key].accent : "transparent",
                  color: persona === key ? "#fff" : "rgba(255,255,255,0.35)",
                  borderRight:
                    key !== "tech" ? "1px solid rgba(255,255,255,0.1)" : "none",
                  letterSpacing: "0.08em",
                }}
              >
                {P[key].label}
              </button>
            ))}
          </div>

          <div
            className="hidden lg:flex gap-6 text-xs tracking-wide text-white/30 uppercase shrink-0"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            {["Work", "Education", "Contact"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="hover:text-white/70 transition-colors"
              >
                {l}
              </a>
            ))}
          </div>
        </nav>

        {/* Mobile section links */}
        <div
          className="fixed top-14 sm:top-16 left-0 right-0 z-40 flex lg:hidden justify-center gap-5 sm:gap-8 py-2.5 border-b backdrop-blur-sm"
          style={{
            backgroundColor: `${cfg.bg}e6`,
            borderColor: "rgba(255,255,255,0.06)",
          }}
        >
          {["Work", "Education", "Contact"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-[10px] sm:text-xs tracking-wide text-white/40 uppercase hover:text-white/80 transition-colors"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              {l}
            </a>
          ))}
        </div>

        {/* ── HERO ── */}
        <section className="relative min-h-[100dvh] flex flex-col justify-end overflow-hidden pt-[6.25rem] sm:pt-[7.5rem] lg:pt-16">
          {/* Full-bleed photo */}
          <div className="absolute inset-0 bg-black overflow-hidden">
            <img
              src={cfg.heroImg}
              alt=""
              className="w-full h-full object-cover opacity-25 transition-opacity duration-700"
            />
            {/* Dark vignette */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top, ${cfg.bg} 20%, rgba(0,0,0,0.6) 60%, transparent 100%)`,
              }}
            />
          </div>

          {/* Watermark persona label — desktop only to prevent mobile overflow */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden hidden md:block max-w-[55vw]">
            <span
              className="font-extrabold leading-none text-white/[0.03] transition-all duration-700 block translate-x-[8%]"
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(80px, 18vw, 280px)",
              }}
            >
              {cfg.label.toUpperCase()}
            </span>
          </div>

          {/* Hero content */}
          <div className="relative z-10 px-4 sm:px-6 lg:px-14 pb-12 sm:pb-20 w-full">
            {/* Giant headline */}
            <h1
              className="font-extrabold leading-[0.95] sm:leading-[0.92] tracking-tight mb-6 sm:mb-8 max-w-4xl break-words"
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(2.25rem, 10vw, 8.125rem)",
              }}
            >
              {cfg.tagline.split("\n").map((line, i, arr) => (
                <span
                  key={i}
                  className="block transition-colors duration-500"
                  style={{ color: i === arr.length - 1 ? cfg.accent : "#fff" }}
                >
                  {line}
                </span>
              ))}
            </h1>

            <div className="flex flex-col sm:flex-row sm:items-end gap-5 sm:gap-8 lg:gap-16">
              <p className="text-white/45 text-sm sm:text-base max-w-md leading-relaxed">
                {cfg.sub}
              </p>
              <a
                href="#contact"
                className="inline-flex items-center justify-center font-extrabold text-xs sm:text-sm tracking-wide uppercase px-6 sm:px-7 py-3 sm:py-3.5 transition-all duration-300 hover:brightness-110 active:scale-[0.98] sm:hover:scale-[1.03] shrink-0 w-full sm:w-auto"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  backgroundColor: cfg.accent,
                  color: "#fff",
                  letterSpacing: "0.06em",
                }}
              >
                {cfg.ctaLabel} →
              </a>
            </div>
          </div>

          {/* Bottom ticker */}
          <div className="relative z-10">
            <Marquee items={cfg.ticker} accent={cfg.accent} />
          </div>
        </section>

        {/* ── WORK ── */}
        <section
          id="work"
          className="px-4 sm:px-6 lg:px-14 pt-16 sm:pt-24 pb-8 sm:pb-10 max-w-5xl mx-auto w-full"
        >
          <div
            className="flex items-baseline justify-between gap-4 mb-2 border-b pb-4 sm:pb-5"
            style={{ borderColor: "rgba(255,255,255,0.07)" }}
          >
            <h2
              className="font-extrabold text-xs sm:text-sm tracking-[0.2em] uppercase text-white/40"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              {cfg.workLabel}
            </h2>
            <span
              className="text-[10px] sm:text-xs text-white/20 shrink-0"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              tap to expand
            </span>
          </div>

          {WORK[persona].map((item, i) => (
            <WorkRow
              key={i}
              item={item}
              accent={cfg.accent}
              accentRgb={accentRgb}
            />
          ))}
        </section>

        {/* ── BIG STAT BREAK ── */}
        <section
          className="px-4 sm:px-6 lg:px-14 py-12 sm:py-20 max-w-5xl mx-auto border-t w-full"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          <div
            className="grid grid-cols-1 sm:grid-cols-3 gap-0 border"
            style={{ borderColor: "rgba(255,255,255,0.07)" }}
          >
            {[
              { n: "4+", label: "Years DJing" },
              { n: "50+", label: "Devices Fixed" },
              { n: "8", label: "Projects" },
            ].map((s, i) => (
              <div
                key={i}
                className="p-6 sm:p-8 border-b sm:border-b-0 sm:border-r last:border-b-0 last:sm:border-r-0"
                style={{ borderColor: "rgba(255,255,255,0.07)" }}
              >
                <p
                  className="font-extrabold leading-none mb-2 transition-colors duration-500"
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: "clamp(2.5rem, 12vw, 5rem)",
                    color: cfg.accent,
                  }}
                >
                  {s.n}
                </p>
                <p
                  className="text-xs text-white/35 uppercase tracking-widest"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section className="px-4 sm:px-6 lg:px-14 pb-16 sm:pb-24 max-w-5xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
            <div>
              <p
                className="text-xs font-bold uppercase tracking-[0.2em] mb-4 text-white/30"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                About
              </p>
              <h2
                className="font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mb-5 sm:mb-6"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                DJ Solex
              </h2>
              <p className="text-white/50 leading-relaxed sm:leading-loose text-sm">
                I'm someone who thrives at the intersection of technology and
                creativity. By day, I immerse myself in the world of Computer
                Science, building websites and solving technical problems.
                Outside of tech, I mix beats and set the vibe as a disc jockey.
                Whether I'm writing clean code or curating the perfect playlist.{" "}
                <span
                  className="transition-colors duration-500"
                  style={{ color: cfg.accent }}
                >
                  I bring high energy, focus, and a unique perspective to
                  everything I do.
                </span>
              </p>
            </div>
            <div className="space-y-4 pt-2 lg:pt-14">
              {[
                ["Currently", "Software Engineering · DJ · Tech"],
                ["Location", "Jos, Nigeria"],
                [
                  "Open to",
                  persona === "dj"
                    ? "Bookings · Collabs"
                    : persona === "dev"
                    ? "Freelance · Projects"
                    : "Repair enquiries · Quotes",
                ],
                ["Email", "djsolex8@gmail.com"],
                ["WhatsApp", "+234 813 943 8889"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col sm:flex-row sm:gap-6 gap-1 border-b pb-4"
                  style={{ borderColor: "rgba(255,255,255,0.06)" }}
                >
                  <span
                    className="text-xs text-white/25 w-full sm:w-24 shrink-0 pt-0.5 uppercase tracking-wider"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                  >
                    {label}
                  </span>
                  <span className="text-sm text-white/70 break-words">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── EDUCATION ── */}
        <section
          id="education"
          className="px-4 sm:px-6 lg:px-14 py-16 sm:py-24 border-t max-w-5xl mx-auto w-full"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          <p
            className="text-xs font-bold uppercase tracking-[0.2em] mb-12 text-white/30"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Education & Certs
          </p>

          <div className="space-y-0">
            {CERTS.map((cert, i) => (
              <div
                key={i}
                className="flex flex-col sm:grid sm:grid-cols-[72px_1fr_auto] gap-2 sm:gap-6 sm:items-baseline border-b py-5 group"
                style={{ borderColor: "rgba(255,255,255,0.07)" }}
              >
                <span
                  className="text-xs tabular-nums transition-colors duration-500"
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    color: cert.flag ? cfg.accent : "rgba(255,255,255,0.2)",
                  }}
                >
                  {cert.year}
                </span>
                <div className="min-w-0">
                  <p
                    className="font-bold text-sm sm:text-base group-hover:text-[var(--a)] transition-colors text-white break-words"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    {cert.title}
                    {cert.flag && (
                      <span
                        className="ml-2 text-[10px] font-bold uppercase tracking-widest align-middle px-1.5 py-0.5 rounded-sm whitespace-nowrap"
                        style={{
                          fontFamily: "'DM Mono', monospace",
                          backgroundColor: `rgba(${accentRgb},0.15)`,
                          color: cfg.accent,
                        }}
                      >
                        Current
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-white/30 mt-0.5">{cert.org}</p>
                </div>
                <span className="text-white/10 text-lg group-hover:text-white/30 transition-colors hidden sm:block">
                  ↗
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section
          id="contact"
          className="px-4 sm:px-6 lg:px-14 py-16 sm:py-24 border-t w-full overflow-hidden"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          <div className="max-w-5xl mx-auto">
            <p
              className="text-xs font-bold uppercase tracking-[0.2em] mb-6 sm:mb-8 text-white/30"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              Get in touch
            </p>

            <h2
              className="font-extrabold leading-[0.95] sm:leading-[0.9] tracking-tight mb-8 sm:mb-12 transition-colors duration-500 break-words"
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(2.5rem, 12vw, 8.75rem)",
                color: cfg.accent,
              }}
            >
              {cfg.contactLine}
            </h2>

            <div
              className="grid grid-cols-2 sm:flex sm:flex-row sm:flex-wrap gap-3 sm:gap-4 border-t pt-8 sm:pt-10"
              style={{ borderColor: "rgba(255,255,255,0.07)" }}
            >
              <a
                href="mailto:djsolex8@gmail.com"
                className="font-bold text-xs sm:text-sm tracking-wide uppercase px-4 sm:px-6 py-3 sm:py-3.5 border transition-all duration-200 hover:text-white hover:border-white/40 text-white/50 text-center"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  borderColor: "rgba(255,255,255,0.15)",
                }}
              >
                Email ↗
              </a>
              <a
                href="https://wa.me/2348139438889"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-xs sm:text-sm tracking-wide uppercase px-4 sm:px-6 py-3 sm:py-3.5 border text-white/50 hover:text-white hover:border-white/40 transition-all duration-200 text-center"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  borderColor: "rgba(255,255,255,0.15)",
                }}
              >
                WhatsApp ↗
              </a>
              {persona === "dev" && (
                <a
                  href="https://github.com/djsolex8-art"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-xs sm:text-sm tracking-wide uppercase px-4 sm:px-6 py-3 sm:py-3.5 border text-white/50 hover:text-white hover:border-white/40 transition-all duration-200 text-center"
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    borderColor: "rgba(255,255,255,0.15)",
                  }}
                >
                  GitHub ↗
                </a>
              )}
              {persona === "dj" && (
                <a
                  href="https://www.mixcloud.com/DeejaySolex/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-xs sm:text-sm tracking-wide uppercase px-4 sm:px-6 py-3 sm:py-3.5 border text-white/50 hover:text-white hover:border-white/40 transition-all duration-200 text-center"
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    borderColor: "rgba(255,255,255,0.15)",
                  }}
                >
                  Mixcloud ↗
                </a>
              )}
              {(persona === "dev" || persona === "tech") && (
                <a
                  href="https://www.linkedin.com/in/solomon-caleb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-xs sm:text-sm tracking-wide uppercase px-4 sm:px-6 py-3 sm:py-3.5 border text-white/50 hover:text-white hover:border-white/40 transition-all duration-200 text-center"
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    borderColor: "rgba(255,255,255,0.15)",
                  }}
                >
                  LinkedIn ↗
                </a>
              )}
            </div>

            <div
              className="flex flex-wrap gap-x-4 sm:gap-x-6 gap-y-3 mt-10 sm:mt-12 pt-8 border-t"
              style={{ borderColor: "rgba(255,255,255,0.07)" }}
            >
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] sm:text-xs uppercase tracking-widest text-white/30 hover:text-white/70 transition-colors"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {social.label}
                </a>
              ))}
            </div>

            <p
              className="text-xs text-white/20 mt-12"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              © 2025 DJ Solex · Jos, Nigeria
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
