"use client";

import { useEffect, useState } from "react";
import { P, PERSONAS, type Persona } from "@/lib/content";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Education from "@/components/Education";
import EnquiryForm from "@/components/EnquiryForm";
import Contact from "@/components/Contact";
import WhatsAppFab from "@/components/WhatsAppFab";

function isPersona(v: string | null): v is Persona {
  return !!v && (PERSONAS as string[]).includes(v);
}

export default function Home() {
  const [persona, setPersona] = useState<Persona>("dj");
  const [fabVisible, setFabVisible] = useState(true);
  const cfg = P[persona];

  // Shareable persona links: ?for=dj|dev|tech
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("for");
    if (isPersona(fromUrl)) setPersona(fromUrl);
  }, []);

  function changePersona(p: Persona) {
    setPersona(p);
    const url = new URL(window.location.href);
    url.searchParams.set("for", p);
    window.history.replaceState(null, "", url);
  }

  // Hide the floating button while the form or footer is on screen.
  useEffect(() => {
    const targets = ["enquire", "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        setFabVisible(visible.size === 0);
      },
      { threshold: 0.1 },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <div
      className="min-h-screen text-white transition-colors duration-700 overflow-x-hidden w-full"
      style={{ backgroundColor: cfg.bg, "--a": cfg.accent } as React.CSSProperties}
    >
      <Nav persona={persona} onChange={changePersona} />
      <main>
        <Hero persona={persona} />
        <Work persona={persona} />
        <Stats persona={persona} />
        <About persona={persona} />
        <Education persona={persona} />
        <EnquiryForm persona={persona} />
      </main>
      <Contact persona={persona} />
      <div
        className="transition-opacity duration-300"
        style={{ opacity: fabVisible ? 1 : 0, pointerEvents: fabVisible ? "auto" : "none" }}
      >
        <WhatsAppFab accent={cfg.accent} />
      </div>
    </div>
  );
}
