import { P, PERSONAS, type Persona } from "@/lib/content";
import Marquee from "./Marquee";

export default function Hero({ persona }: { persona: Persona }) {
  const cfg = P[persona];
  return (
    <section
      id="top"
      className="relative min-h-[100dvh] flex flex-col justify-end overflow-hidden pt-[6.25rem] sm:pt-[7.5rem] lg:pt-16"
    >
      {/* Full-bleed photo — all three stacked so switching never flashes */}
      <div className="absolute inset-0 bg-black overflow-hidden">
        {PERSONAS.map((key) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={key}
            src={P[key].heroImg}
            alt=""
            fetchPriority={key === persona ? "high" : "low"}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
            style={{ opacity: key === persona ? 0.25 : 0 }}
          />
        ))}
        <div
          className="absolute inset-0 transition-all duration-700"
          style={{
            background: `linear-gradient(to top, ${cfg.bg} 20%, rgba(0,0,0,0.6) 60%, transparent 100%)`,
          }}
        />
      </div>

      {/* Watermark persona label — desktop only to prevent mobile overflow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden hidden md:block max-w-[55vw]">
        <span
          className="font-display font-extrabold leading-none text-white/[0.03] transition-all duration-700 block translate-x-[8%]"
          style={{ fontSize: "clamp(80px, 18vw, 280px)" }}
          aria-hidden="true"
        >
          {cfg.label.toUpperCase()}
        </span>
      </div>

      <div className="relative z-10 px-4 sm:px-6 lg:px-14 pb-12 sm:pb-20 w-full">
        <h1
          key={persona}
          className="font-display font-extrabold leading-[0.95] sm:leading-[0.92] tracking-tight mb-6 sm:mb-8 max-w-4xl break-words animate-fade-up"
          style={{ fontSize: "clamp(2.25rem, 10vw, 8.125rem)" }}
        >
          {cfg.tagline.split("\n").map((line, i, arr) => (
            <span
              key={i}
              className="block"
              style={{ color: i === arr.length - 1 ? cfg.accent : "#fff" }}
            >
              {line}
            </span>
          ))}
        </h1>

        <div className="flex flex-col sm:flex-row sm:items-end gap-5 sm:gap-8 lg:gap-16">
          <p className="text-white/55 text-sm sm:text-base max-w-md leading-relaxed">
            {cfg.sub}
          </p>
          <a
            href="#enquire"
            className="font-display inline-flex items-center justify-center font-extrabold text-xs sm:text-sm tracking-[0.06em] uppercase px-6 sm:px-7 py-3 sm:py-3.5 transition-all duration-300 hover:brightness-110 active:scale-[0.98] sm:hover:scale-[1.03] shrink-0 w-full sm:w-auto text-white"
            style={{ backgroundColor: cfg.accent }}
          >
            {cfg.ctaLabel} →
          </a>
        </div>
      </div>

      <div className="relative z-10">
        <Marquee items={cfg.ticker} accent={cfg.accent} />
      </div>
    </section>
  );
}
