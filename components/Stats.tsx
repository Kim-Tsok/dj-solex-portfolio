import { P, STATS, type Persona } from "@/lib/content";

export default function Stats({ persona }: { persona: Persona }) {
  const cfg = P[persona];
  return (
    <section className="px-4 sm:px-6 lg:px-14 py-12 sm:py-20 max-w-5xl mx-auto border-t border-white/[0.06] w-full">
      <dl className="grid grid-cols-1 sm:grid-cols-3 border border-white/[0.07]">
        {STATS[persona].map((s) => (
          <div
            key={`${persona}-${s.label}`}
            className="p-6 sm:p-8 border-b sm:border-b-0 sm:border-r border-white/[0.07] last:border-b-0 sm:last:border-r-0 flex flex-col-reverse animate-fade-up"
          >
            <dt className="font-mono text-xs text-white/40 uppercase tracking-widest">
              {s.label}
            </dt>
            <dd
              className="font-display font-extrabold leading-none mb-2 transition-colors duration-500"
              style={{ fontSize: "clamp(2.5rem, 12vw, 5rem)", color: cfg.accent }}
            >
              {s.n}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
