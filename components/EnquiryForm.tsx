"use client";

import { useEffect, useState } from "react";
import {
  P,
  PERSONAS,
  SERVICES,
  WHATSAPP_NUMBER,
  type Persona,
} from "@/lib/content";
import { formatEnquiry, LIMITS, type Enquiry } from "@/lib/enquiry";

const GROUP_LABEL: Record<Persona | "other", string> = {
  dj: "DJ",
  dev: "Dev",
  tech: "Tech",
  other: "Other",
};

const inputCls =
  "w-full bg-white/[0.03] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/25 outline-none transition-colors focus:border-[var(--a)] focus-visible:outline-none";
const labelCls =
  "font-mono block text-[10px] sm:text-xs uppercase tracking-[0.18em] text-white/40 mb-2";

export default function EnquiryForm({ persona }: { persona: Persona }) {
  const cfg = P[persona];
  const [service, setService] = useState(SERVICES[persona][0]);
  const [error, setError] = useState("");
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  // Follow the persona switch until the visitor picks something themselves.
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    if (!touched) setService(SERVICES[persona][0]);
  }, [persona, touched]);

  const isDj = SERVICES.dj.includes(service);

  function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();

    const data: Enquiry & { website: string } = {
      name: get("name"),
      email: get("email"),
      phone: get("phone") || undefined,
      service,
      date: isDj ? get("date") || undefined : undefined,
      details: get("details"),
      persona,
      website: get("website"), // honeypot
    };

    if (!data.name || !data.email || !data.details) {
      setError("Please fill in your name, email and some details.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setError("That email doesn't look right.");
      return;
    }
    setError("");

    // Log it in the background — never block the visitor on this.
    try {
      const body = JSON.stringify(data);
      if (!navigator.sendBeacon?.("/api/enquiry", new Blob([body], { type: "application/json" }))) {
        fetch("/api/enquiry", { method: "POST", body, keepalive: true }).catch(() => {});
      }
    } catch {}

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formatEnquiry(data))}`;
    setSentUrl(url);

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = url;
    } else if (!window.open(url, "_blank", "noopener,noreferrer")) {
      // Popup blocked — the success panel's link is the fallback.
    }
  }

  return (
    <section
      id="enquire"
      className="px-4 sm:px-6 lg:px-14 py-16 sm:py-24 border-t border-white/[0.06] max-w-5xl mx-auto w-full"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-10 lg:gap-14">
        <div className="lg:sticky lg:top-28 self-start">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] mb-4 text-white/30">
            Enquire
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mb-5 leading-[1.05]">
            Tell me what you need.
          </h2>
          <p className="text-white/55 text-sm leading-relaxed max-w-sm">
            Fill this in and it opens WhatsApp with your message ready to go —
            just hit send. I usually reply the same day.
          </p>
          <div
            className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em]"
            style={{ color: cfg.accent }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping motion-reduce:animate-none"
                style={{ backgroundColor: cfg.accent }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ backgroundColor: cfg.accent }}
              />
            </span>
            Taking {cfg.openTo.toLowerCase()}
          </div>
        </div>

        {sentUrl ? (
          <div
            className="border border-white/10 p-6 sm:p-10 flex flex-col justify-center animate-fade-up"
            role="status"
          >
            <p
              className="font-display font-extrabold text-2xl sm:text-3xl mb-3"
              style={{ color: cfg.accent }}
            >
              Almost there.
            </p>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-md">
              WhatsApp should have opened with your message. Hit{" "}
              <span className="text-white">Send</span>{" "}
              there and I&apos;ll get back to you.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={sentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-center font-extrabold text-xs sm:text-sm tracking-[0.06em] uppercase px-6 py-3 whitespace-nowrap text-white hover:brightness-110 transition"
                style={{ backgroundColor: cfg.accent }}
              >
                Didn&apos;t open? Tap here ↗
              </a>
              <button
                type="button"
                onClick={() => setSentUrl(null)}
                className="font-display font-bold text-xs sm:text-sm tracking-wide uppercase px-6 py-3 whitespace-nowrap border border-white/15 text-white/50 hover:text-white hover:border-white/40 transition"
              >
                New enquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="space-y-6">
            <fieldset>
              <legend className={labelCls}>What do you need? *</legend>
              <div className="space-y-4">
                {[...PERSONAS, "other" as const]
                  .sort((a, b) => (a === persona ? -1 : b === persona ? 1 : 0))
                  .map((group) => (
                    <div key={group} className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-white/25 w-10 shrink-0">
                        {GROUP_LABEL[group]}
                      </span>
                      {SERVICES[group].map((s) => {
                        const active = s === service;
                        return (
                          <button
                            key={s}
                            type="button"
                            aria-pressed={active}
                            onClick={() => {
                              setService(s);
                              setTouched(true);
                            }}
                            className="text-xs px-3 py-1.5 border transition-colors"
                            style={{
                              borderColor: active ? cfg.accent : "rgba(255,255,255,0.12)",
                              backgroundColor: active ? `rgba(${cfg.accentRgb},0.15)` : "transparent",
                              color: active ? "#fff" : "rgba(255,255,255,0.55)",
                            }}
                          >
                            {s}
                          </button>
                        );
                      })}
                    </div>
                  ))}
              </div>
            </fieldset>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="enq-name" className={labelCls}>Name *</label>
                <input id="enq-name" name="name" required maxLength={LIMITS.name} autoComplete="name" className={inputCls} placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="enq-email" className={labelCls}>Email *</label>
                <input id="enq-email" name="email" type="email" required maxLength={LIMITS.email} autoComplete="email" className={inputCls} placeholder="you@example.com" />
              </div>
              <div>
                <label htmlFor="enq-phone" className={labelCls}>Phone (optional)</label>
                <input id="enq-phone" name="phone" type="tel" maxLength={LIMITS.phone} autoComplete="tel" className={inputCls} placeholder="+234…" />
              </div>
              {isDj && (
                <div>
                  <label htmlFor="enq-date" className={labelCls}>Event date</label>
                  <input id="enq-date" name="date" type="date" className={`${inputCls} [color-scheme:dark]`} />
                </div>
              )}
            </div>

            <div>
              <label htmlFor="enq-details" className={labelCls}>Details *</label>
              <textarea
                id="enq-details"
                name="details"
                required
                rows={5}
                maxLength={LIMITS.details}
                className={`${inputCls} resize-y`}
                placeholder={
                  isDj
                    ? "Venue, type of event, hours, vibe…"
                    : SERVICES.tech.includes(service)
                    ? "Device model and what's wrong with it…"
                    : "What you're looking for, timeline, budget…"
                }
              />
            </div>

            {/* Honeypot — hidden from people, bots fill it */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            {error && (
              <p role="alert" className="text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="font-display w-full sm:w-auto inline-flex items-center justify-center gap-2 font-extrabold text-xs sm:text-sm tracking-[0.06em] uppercase px-7 py-3.5 text-white transition-all hover:brightness-110 active:scale-[0.98]"
              style={{ backgroundColor: cfg.accent }}
            >
              Send via WhatsApp →
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
