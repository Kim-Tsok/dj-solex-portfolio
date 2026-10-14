import { P, PERSONAS, type Persona } from "@/lib/content";

const LINKS = ["Work", "Education", "Enquire", "Contact"];

export default function Nav({
  persona,
  onChange,
}: {
  persona: Persona;
  onChange: (p: Persona) => void;
}) {
  const cfg = P[persona];
  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between gap-3 px-4 sm:px-6 lg:px-12 h-14 sm:h-16 max-w-[100vw] border-b border-white/[0.06] transition-colors duration-700"
        style={{ backgroundColor: cfg.bg }}
      >
        <a
          href="#top"
          className="font-display font-extrabold text-lg sm:text-xl tracking-tight transition-colors duration-500 shrink-0"
          style={{ color: cfg.accent }}
        >
          SOLEX.
        </a>

        {/* Persona switch */}
        <div
          role="group"
          aria-label="Choose a side"
          className="flex items-stretch border border-white/10 rounded-lg sm:rounded-xl overflow-hidden min-w-0"
        >
          {PERSONAS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => onChange(key)}
              aria-pressed={persona === key}
              className="font-display px-2.5 sm:px-4 lg:px-5 py-2 text-[10px] sm:text-xs font-extrabold tracking-[0.08em] uppercase transition-all duration-300 border-r border-white/10 last:border-r-0 hover:text-white/70"
              style={{
                backgroundColor: persona === key ? P[key].accent : "transparent",
                color: persona === key ? "#fff" : "rgba(255,255,255,0.35)",
              }}
            >
              {P[key].label}
            </button>
          ))}
        </div>

        <div className="hidden lg:flex gap-6 text-xs tracking-wide text-white/30 uppercase shrink-0 font-mono">
          {LINKS.map((l) => (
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
        className="fixed top-14 sm:top-16 left-0 right-0 z-40 flex lg:hidden justify-center gap-5 sm:gap-8 py-2.5 border-b border-white/[0.06] backdrop-blur-sm"
        style={{ backgroundColor: `${cfg.bg}e6` }}
      >
        {LINKS.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className="text-[10px] sm:text-xs tracking-wide text-white/40 uppercase hover:text-white/80 transition-colors font-mono"
          >
            {l}
          </a>
        ))}
      </div>
    </>
  );
}
