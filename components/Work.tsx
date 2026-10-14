"use client";

import { useId, useState } from "react";
import { P, WORK, type Persona, type WorkItem } from "@/lib/content";

function WorkRow({ item, accent }: { item: WorkItem; accent: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <div className="border-b border-white/[0.07]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="group w-full text-left flex items-start sm:items-baseline gap-3 sm:gap-6 py-4 sm:py-5 cursor-pointer"
      >
        <span
          className="font-mono text-xs font-bold w-7 sm:w-8 shrink-0 tabular-nums pt-1 sm:pt-0 transition-colors"
          style={{ color: open ? accent : "rgba(255,255,255,0.2)" }}
        >
          {item.n}
        </span>
        <span className="font-display font-extrabold text-base sm:text-xl lg:text-2xl flex-1 min-w-0 text-white group-hover:text-[var(--a)] transition-colors duration-200 break-words">
          {item.title}
        </span>
        <span className="font-mono text-xs text-white/25 hidden md:block shrink-0 max-w-[160px] text-right">
          {item.meta}
        </span>
        <span
          className="text-white/25 transition-transform duration-300 text-sm shrink-0 pt-1 sm:pt-0"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
          aria-hidden="true"
        >
          +
        </span>
      </button>
      {open && (
        <div id={panelId} className="pb-4 sm:pb-5 pl-10 sm:pl-14 pr-1 animate-fade-up">
          <p className="text-white/55 text-sm leading-relaxed max-w-xl">
            {item.desc}
          </p>
          {item.link && (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono inline-block text-xs mt-3 hover:underline"
              style={{ color: accent }}
            >
              View project ↗
            </a>
          )}
          <p className="font-mono text-xs mt-2 md:hidden" style={{ color: accent }}>
            {item.meta}
          </p>
        </div>
      )}
    </div>
  );
}

export default function Work({ persona }: { persona: Persona }) {
  const cfg = P[persona];
  return (
    <section
      id="work"
      className="px-4 sm:px-6 lg:px-14 pt-16 sm:pt-24 pb-8 sm:pb-10 max-w-5xl mx-auto w-full"
    >
      <div className="flex items-baseline justify-between gap-4 mb-2 border-b border-white/[0.07] pb-4 sm:pb-5">
        <h2 className="font-mono font-extrabold text-xs sm:text-sm tracking-[0.2em] uppercase text-white/40">
          {cfg.workLabel}
        </h2>
        <span className="font-mono text-[10px] sm:text-xs text-white/20 shrink-0">
          tap to expand
        </span>
      </div>

      {WORK[persona].map((item) => (
        <WorkRow key={`${persona}-${item.n}`} item={item} accent={cfg.accent} />
      ))}
    </section>
  );
}
