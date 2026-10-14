import { CERTS, P, type Persona } from "@/lib/content";

export default function Education({ persona }: { persona: Persona }) {
  const cfg = P[persona];
  return (
    <section
      id="education"
      className="px-4 sm:px-6 lg:px-14 py-16 sm:py-24 border-t border-white/[0.06] max-w-5xl mx-auto w-full"
    >
      <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] mb-12 text-white/30">
        Education &amp; Certs
      </h2>

      <ul>
        {CERTS.map((cert) => (
          <li
            key={cert.title}
            className="flex flex-col sm:grid sm:grid-cols-[72px_1fr] gap-2 sm:gap-6 sm:items-baseline border-b border-white/[0.07] py-5"
          >
            <span
              className="font-mono text-xs tabular-nums transition-colors duration-500"
              style={{ color: cert.flag ? cfg.accent : "rgba(255,255,255,0.25)" }}
            >
              {cert.year}
            </span>
            <div className="min-w-0">
              <p className="font-display font-bold text-sm sm:text-base text-white break-words">
                {cert.title}
                {cert.flag && (
                  <span
                    className="font-mono ml-2 text-[10px] font-bold uppercase tracking-widest align-middle px-1.5 py-0.5 rounded-sm whitespace-nowrap"
                    style={{
                      backgroundColor: `rgba(${cfg.accentRgb},0.15)`,
                      color: cfg.accent,
                    }}
                  >
                    Current
                  </span>
                )}
              </p>
              <p className="text-xs text-white/35 mt-0.5">{cert.org}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
