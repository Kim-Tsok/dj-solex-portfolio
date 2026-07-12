'use client';

import { useState } from 'react';

type Persona = 'dj' | 'dev' | 'tech';

const P = {
  dj: {
    label: 'DJ',
    accent: '#0033FF',
    bg: '#09090f',
    tagline: "One of the best mixes in J-Town, \nalways shutting down the show.",
    sub: 'Sound architect. Craft curator.',
    ctaLabel: 'Book a Set',
    availability: ' ',
    ticker: ['AFROBEATS',
    'AMAPIANO',
    'POP',
    'HIP HOP',
    'RAP',
    'AFRO RAVE',
    'MIXCLOUD',
    'LIVE SETS',
    'GOSPEL',
    'DANCEHALL',
    'R&B',
    'OLDSCHOOL',
    'JAZZ'],
    heroImg: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1400&h=900&fit=crop&auto=format',
    workLabel: 'Sets & Events',
    contactLine: 'Book the set.',
  },
  dev: {
    label: 'Dev',
    accent: '#00D96A',
    bg: '#060e09',
    tagline: 'I build systems\nthat actually work.',
    sub: 'Final-year Software Engineering student. Full-stack. Problem-driven.',
    ctaLabel: 'View Projects',
    availability: ' ',
    ticker: ['PYTHON',
    'JAVA',
    'C',
    'DJANGO',
    'HTML',
    'CSS',
    'MONGO DB',
    'OPEN TO ROLES'],
    heroImg: 'https://images.unsplash.com/photo-1520583457224-aee11bad5112?w=1400&h=900&fit=crop&auto=format',
    workLabel: 'Projects',
    contactLine: 'Build together.',
  },
  tech: {
    label: 'Technician',
    accent: '#FF7A00',
    bg: '#0e0803',
    tagline: "If it's broken,\nI'll fix it. Simple.",
    sub: 'Phones, laptops, desktops. Fast turnaround. Honest pricing.',
    ctaLabel: 'Get a Quote',
    availability: ' ',
    ticker: [    'WINDOWS',
    'PHONE FLASHING',
    'LAPTOP REPAIRS',
    'BATTERY SWAP',
    'PORT REPAIR',
    'SCREEN REPAIR',
    'DATA RECOVERY',
    'SOLDERING',
    'IOS',
    'ANDROID',
    'PHONE REPEIRS'],
    heroImg: 'https://images.unsplash.com/photo-1550041473-d296a3a8a18a?w=1400&h=900&fit=crop&auto=format',
    workLabel: 'Services',
    contactLine: 'Fix it today.',
  },
};

const WORK = {
  dj: [
    { n: '01', title: 'Rock Fm 98.9', meta: '2026 · 10000 listeners', desc: '3-hour deep house b2b set. Sold out 48 hours after announcement.' },
    { n: '02', title: "Crest hotel", meta: '2026 · 100+ attendees', desc: 'Official opening night for the university freshers event.' },
    { n: '03', title: 'Elim suite', meta: '2024', desc: '90-minute featured mix. 4,500+ plays to date.' },
    { n: '04', title: 'C-vibes lounge ', meta: '2025', desc: 'Back-to-back summer afternoon sets. Intimate crowd, heavy energy.' },
  ],
  dev: [
    { n: '01', title: 'CampusConnect', meta: '2025 · React Native + Firebase', desc: 'Student events app with 200+ active users across campus.' },
    { n: '02', title: 'SmartBudget', meta: '2024 · Django + React', desc: 'Personal finance tracker with AI-powered transaction categorisation.' },
    { n: '03', title: 'AlgoLens', meta: '2024 · Python + D3.js', desc: 'Interactive algorithm visualiser — step-by-step, built for teaching.' },
    { n: '04', title: 'DistribuTask', meta: '2024–25 · Java + Kubernetes', desc: 'Final-year project: distributed task scheduler with ML load balancing.' },
  ],
  tech: [
    { n: '01', title: 'Screen Replacement', meta: 'iOS & Android · OEM parts', desc: 'Full display replacements with 90-day warranty. Same-day slots available.' },
    { n: '02', title: 'Data Recovery', meta: 'HDD / SSD / NAND', desc: 'Files recovered from damaged, formatted, or dead storage. 85%+ success rate.' },
    { n: '03', title: 'Laptop Diagnostics', meta: 'Windows · macOS · Linux', desc: 'Deep clean, thermal paste, full hardware check, OS reinstall.' },
    { n: '04', title: 'Battery & Port Repair', meta: 'Micro-soldering', desc: 'Battery swaps and charging port micro-soldering for stubborn connections.' },
  ],
};

const CERTS = [
  { year: '2021–25', title: 'BSc (Hons) Software Engineering', org: 'ATBU', flag: true },
  { year: '2024', title: 'AWS Certified Cloud Practitioner', org: 'Amazon Web Services', flag: false },
  { year: '2024', title: 'Google IT Support Professional', org: 'Google / Coursera', flag: false },
  { year: '2023', title: 'Meta Front-End Developer', org: 'Meta / Coursera', flag: false },
  { year: '2022', title: 'Rekordbox DJ Certified', org: 'Pioneer DJ', flag: false },
];

function Marquee({ items, accent }: { items: string[]; accent: string }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden border-t border-b py-3" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
      <div className="flex gap-0 whitespace-nowrap" style={{ animation: 'marquee 30s linear infinite' }}>
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-4 px-6 text-xs font-bold tracking-[0.18em] uppercase text-white/30"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            {item}
            <span className="w-1 h-1 rounded-full inline-block" style={{ backgroundColor: accent, opacity: 0.6 }} />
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
  item: { n: string; title: string; meta: string; desc: string };
  accent: string;
  accentRgb: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border-b cursor-pointer group"
      style={{ borderColor: 'rgba(255,255,255,0.07)' }}
      onClick={() => setOpen((v) => !v)}
    >
      <div className="flex items-baseline gap-6 py-5 px-0 transition-all duration-200" style={{ paddingLeft: open ? '0.5rem' : '0' }}>
        <span
          className="text-xs font-bold w-8 shrink-0 tabular-nums"
          style={{ fontFamily: "'DM Mono', monospace", color: open ? accent : 'rgba(255,255,255,0.2)' }}
        >
          {item.n}
        </span>
        <span
          className="font-extrabold text-xl lg:text-2xl flex-1 text-white group-hover:text-[var(--a)] transition-colors duration-200"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          {item.title}
        </span>
        <span className="text-xs text-white/25 hidden md:block shrink-0" style={{ fontFamily: "'DM Mono', monospace" }}>
          {item.meta}
        </span>
        <span className="text-white/25 transition-transform duration-300 text-sm" style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}>
          +
        </span>
      </div>
      {open && (
        <div className="pb-5 pl-14">
          <p className="text-white/50 text-sm leading-relaxed max-w-xl">{item.desc}</p>
          <p className="text-xs mt-2 md:hidden" style={{ fontFamily: "'DM Mono', monospace", color: accent }}>
            {item.meta}
          </p>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [persona, setPersona] = useState<Persona>('dj');
  const cfg = P[persona];
  const accentRgb = persona === 'dj' ? '0,51,255' : persona === 'dev' ? '0,217,106' : '255,122,0';

  return (
    <>
      <style>{`
        @keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        :root { --a: ${cfg.accent}; }
        * { scrollbar-width: none; }
        *::-webkit-scrollbar { display: none; }
      `}</style>

      <div
        className="min-h-screen text-white transition-colors duration-700"
        style={{
          backgroundColor: cfg.bg,
          fontFamily: "'Inter', sans-serif",
          '--a': cfg.accent,
        } as React.CSSProperties}
      >
        {/* ── NAV ── */}
        <nav
          className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-12 h-16"
          style={{ backgroundColor: cfg.bg, borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          <span
            className="font-extrabold text-xl tracking-tight transition-colors duration-500"
            style={{ fontFamily: "'Syne', sans-serif", color: cfg.accent }}
          >
            DJ.
          </span>

          {/* Persona switch */}
          <div className="flex items-stretch border rounded-xl overflow-hidden" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
            {(['dj', 'dev', 'tech'] as Persona[]).map((key) => (
              <button
                key={key}
                onClick={() => setPersona(key)}
                className="px-5 py-2 text-xs font-extrabold tracking-[0.1em] uppercase transition-all duration-300 relative"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  backgroundColor: persona === key ? P[key].accent : 'transparent',
                  color: persona === key ? '#fff' : 'rgba(255,255,255,0.35)',
                  borderRight: key !== 'tech' ? '1px solid rgba(255,255,255,0.1)' : 'none',
                  letterSpacing: '0.08em',
                }}
              >
                {P[key].label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex gap-6 text-xs tracking-wide text-white/30 uppercase" style={{ fontFamily: "'DM Mono', monospace" }}>
            {['Work', 'Education', 'Contact'].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-white/70 transition-colors">
                {l}
              </a>
            ))}
          </div>
        </nav>

        {/* ── HERO ── */}
        <section className="relative min-h-screen flex flex-col justify-end overflow-hidden pt-16">
          {/* Full-bleed photo */}
          <div className="absolute inset-0 bg-black">
            <img src={cfg.heroImg} alt="" className="w-full h-full object-cover opacity-25 transition-opacity duration-700" />
            {/* Dark vignette */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top, ${cfg.bg} 20%, rgba(0,0,0,0.6) 60%, transparent 100%)`,
              }}
            />
          </div>

          {/* Watermark persona label */}
          <div className="absolute right-[-2vw] top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden" style={{ zIndex: 0 }}>
            <span
              className="font-extrabold leading-none text-white/[0.03] transition-all duration-700"
              style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(120px, 22vw, 320px)' }}
            >
              {cfg.label.toUpperCase()}
            </span>
          </div>

          {/* Hero content */}
          <div className="relative z-10 px-6 lg:px-14 pb-20">
            {/* Tag */}
            <div className="mb-8">
              <span className="text-xs font-bold tracking-[0.2em] uppercase" style={{ fontFamily: "'DM Mono', monospace", color: cfg.accent }}>
                ● {cfg.availability}
              </span>
            </div>

            {/* Giant headline */}
            <h1 className="font-extrabold leading-[0.92] tracking-tight mb-8 max-w-4xl" style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(52px, 8.5vw, 130px)' }}>
              {cfg.tagline.split('\n').map((line, i, arr) => (
                <span key={i} className="block transition-colors duration-500" style={{ color: i === arr.length - 1 ? cfg.accent : '#fff' }}>
                  {line}
                </span>
              ))}
            </h1>

            <div className="flex flex-col sm:flex-row sm:items-end gap-8 sm:gap-16">
              <p className="text-white/45 text-base max-w-xs leading-relaxed">{cfg.sub}</p>
              <a
                href="#contact"
                className="inline-block font-extrabold text-sm tracking-wide uppercase px-7 py-3.5 transition-all duration-300 hover:brightness-110 hover:scale-[1.03] shrink-0"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  backgroundColor: cfg.accent,
                  color: '#fff',
                  letterSpacing: '0.06em',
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
        <section id="work" className="px-6 lg:px-14 pt-24 pb-10 max-w-5xl mx-auto">
          <div className="flex items-baseline justify-between mb-2 border-b pb-5" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
            <h2 className="font-extrabold text-sm tracking-[0.2em] uppercase text-white/40" style={{ fontFamily: "'DM Mono', monospace" }}>
              {cfg.workLabel}
            </h2>
            <span className="text-xs text-white/20" style={{ fontFamily: "'DM Mono', monospace" }}>
              click to expand
            </span>
          </div>

          {WORK[persona].map((item, i) => (
            <WorkRow key={i} item={item} accent={cfg.accent} accentRgb={accentRgb} />
          ))}
        </section>

        {/* ── BIG STAT BREAK ── */}
        <section className="px-6 lg:px-14 py-20 max-w-5xl mx-auto border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-0 border" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
            {[
              { n: '4+', label: 'Years DJing' },
              { n: '50+', label: 'Devices Fixed' },
              { n: '8', label: 'Projects' },
            ].map((s, i) => (
              <div key={i} className="p-8 border-r last:border-r-0 border-b lg:border-b-0" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
                <p
                  className="font-extrabold leading-none mb-2 transition-colors duration-500"
                  style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(48px, 5vw, 80px)', color: cfg.accent }}
                >
                  {s.n}
                </p>
                <p className="text-xs text-white/35 uppercase tracking-widest" style={{ fontFamily: "'DM Mono', monospace" }}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section className="px-6 lg:px-14 pb-24 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4 text-white/30" style={{ fontFamily: "'DM Mono', monospace" }}>
                About
              </p>
              <h2 className="font-extrabold text-4xl lg:text-5xl text-white mb-6" style={{ fontFamily: "'Syne', sans-serif" }}>
                DJ Solex
              </h2>
              <p className="text-white/50 leading-loose text-sm">
                I'm someone who thrives at the intersection of technology and creativity. By day, I immerse myself in the world of Computer Science, building websites and solving technical problems. Outside of tech, I mix beats and set the vibe as a disc jockey. Whether I'm writing clean code or curating the perfect playlist.{' '}
                <span className="transition-colors duration-500" style={{ color: cfg.accent }}>
                  I bring high energy, focus, and a unique perspective to everything I do.
                </span>
              </p>
            </div>
            <div className="space-y-4 pt-2 lg:pt-14">
              {[
                ['Currently', 'ATBU'],
                ['Location', 'Jos, Nigeria'],
                ['Open to', persona === 'dj' ? 'Bookings · Collabs' : persona === 'dev' ? 'Grad roles · Freelance' : 'Repair enquiries · Quotes'],
                ['Contact', 'djsolex8@gmail.com'],
              ].map(([label, value]) => (
                <div key={label} className="flex gap-6 border-b pb-4" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                  <span className="text-xs text-white/25 w-20 shrink-0 pt-0.5 uppercase tracking-wider" style={{ fontFamily: "'DM Mono', monospace" }}>
                    {label}
                  </span>
                  <span className="text-sm text-white/70">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── EDUCATION ── */}
        <section id="education" className="px-6 lg:px-14 py-24 border-t max-w-5xl mx-auto" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] mb-12 text-white/30" style={{ fontFamily: "'DM Mono', monospace" }}>
            Education & Certs
          </p>

          <div className="space-y-0">
            {CERTS.map((cert, i) => (
              <div
                key={i}
                className="grid grid-cols-[80px_1fr_auto] gap-6 items-baseline border-b py-5 group"
                style={{ borderColor: 'rgba(255,255,255,0.07)' }}
              >
                <span
                  className="text-xs tabular-nums transition-colors duration-500"
                  style={{ fontFamily: "'DM Mono', monospace", color: cert.flag ? cfg.accent : 'rgba(255,255,255,0.2)' }}
                >
                  {cert.year}
                </span>
                <div>
                  <p className="font-bold text-base group-hover:text-[var(--a)] transition-colors text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
                    {cert.title}
                    {cert.flag && (
                      <span
                        className="ml-2 text-[10px] font-bold uppercase tracking-widest align-middle px-1.5 py-0.5 rounded-sm"
                        style={{ fontFamily: "'DM Mono', monospace", backgroundColor: `rgba(${accentRgb},0.15)`, color: cfg.accent }}
                      >
                        Current
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-white/30 mt-0.5">{cert.org}</p>
                </div>
                <span className="text-white/10 text-lg group-hover:text-white/30 transition-colors">↗</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="px-6 lg:px-14 py-24 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <div className="max-w-5xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-8 text-white/30" style={{ fontFamily: "'DM Mono', monospace" }}>
              Get in touch
            </p>

            <h2
              className="font-extrabold leading-[0.9] tracking-tight mb-12 transition-colors duration-500"
              style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(52px, 9vw, 140px)', color: cfg.accent }}
            >
              {cfg.contactLine}
            </h2>

            <div className="flex flex-col sm:flex-row gap-4 border-t pt-10" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
              <a
                href="mailto:djsolex8@gmail.com"
                className="font-bold text-sm tracking-wide uppercase px-6 py-3.5 border transition-all duration-200 hover:text-white hover:border-white/40 text-white/50"
                style={{ fontFamily: "'Syne', sans-serif", borderColor: 'rgba(255,255,255,0.15)' }}
              >
                ak@email.com ↗
              </a>
              {persona === 'dev' && (
                <a
                  href="https://github.com"
                  className="font-bold text-sm tracking-wide uppercase px-6 py-3.5 border text-white/50 hover:text-white hover:border-white/40 transition-all duration-200"
                  style={{ fontFamily: "'Syne', sans-serif", borderColor: 'rgba(255,255,255,0.15)' }}
                >
                  GitHub ↗
                </a>
              )}
              {persona === 'dj' && (
                <a
                  href="https://www.mixcloud.com/DeejaySolex/"
                  className="font-bold text-sm tracking-wide uppercase px-6 py-3.5 border text-white/50 hover:text-white hover:border-white/40 transition-all duration-200"
                  style={{ fontFamily: "'Syne', sans-serif", borderColor: 'rgba(255,255,255,0.15)' }}
                >
                  Mixcloud ↗
                </a>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
