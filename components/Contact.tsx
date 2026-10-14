import { EMAIL, P, SOCIALS, WHATSAPP_NUMBER, type Persona } from "@/lib/content";

const btnCls =
  "font-display font-bold text-xs sm:text-sm tracking-wide uppercase px-4 sm:px-6 py-3 sm:py-3.5 border border-white/15 text-white/55 hover:text-white hover:border-white/40 transition-all duration-200 text-center";

export default function Contact({ persona }: { persona: Persona }) {
  const cfg = P[persona];
  const links = [
    { label: "Email", href: `mailto:${EMAIL}` },
    { label: "WhatsApp", href: `https://wa.me/${WHATSAPP_NUMBER}` },
    persona === "dj" && { label: "Mixcloud", href: "https://www.mixcloud.com/DeejaySolex/" },
    persona === "dev" && { label: "GitHub", href: "https://github.com/djsolex8-art" },
    persona !== "dj" && { label: "LinkedIn", href: "https://www.linkedin.com/in/solomon-caleb" },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <footer
      id="contact"
      className="px-4 sm:px-6 lg:px-14 py-16 sm:py-24 border-t border-white/[0.06] w-full overflow-hidden scroll-mt-28 lg:scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] mb-6 sm:mb-8 text-white/30">
          Get in touch
        </p>

        <h2
          className="font-display font-extrabold leading-[0.95] sm:leading-[0.9] tracking-tight mb-8 sm:mb-12 transition-colors duration-500 break-words"
          style={{ fontSize: "clamp(2.5rem, 12vw, 8.75rem)", color: cfg.accent }}
        >
          {cfg.contactLine}
        </h2>

        <div className="grid grid-cols-2 sm:flex sm:flex-row sm:flex-wrap gap-3 sm:gap-4 border-t border-white/[0.07] pt-8 sm:pt-10">
          {links.map((l) => {
            const external = !l.href.startsWith("mailto");
            return (
              <a
                key={l.label}
                href={l.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className={btnCls}
              >
                {l.label} ↗
              </a>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-x-4 sm:gap-x-6 gap-y-3 mt-10 sm:mt-12 pt-8 border-t border-white/[0.07]">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-white/35 hover:text-white/75 transition-colors"
            >
              {social.label}
            </a>
          ))}
        </div>

        <p className="font-mono text-xs text-white/25 mt-12">
          © {new Date().getFullYear()} DJ Solex · Jos, Nigeria
        </p>
      </div>
    </footer>
  );
}
