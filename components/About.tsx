import { EMAIL, P, WHATSAPP_DISPLAY, WHATSAPP_NUMBER, type Persona } from "@/lib/content";

export default function About({ persona }: { persona: Persona }) {
  const cfg = P[persona];
  const rows: [string, React.ReactNode][] = [
    ["Currently", "Software Engineering · DJ · Tech"],
    ["Location", "Jos, Nigeria"],
    ["Open to", cfg.openTo],
    [
      "Email",
      <a key="e" href={`mailto:${EMAIL}`} className="hover:text-white transition-colors">
        {EMAIL}
      </a>,
    ],
    [
      "WhatsApp",
      <a
        key="w"
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-white transition-colors"
      >
        {WHATSAPP_DISPLAY}
      </a>,
    ],
  ];

  return (
    <section
      id="about"
      className="px-4 sm:px-6 lg:px-14 pb-16 sm:pb-24 max-w-5xl mx-auto w-full"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] mb-4 text-white/30">
            About
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mb-5 sm:mb-6">
            DJ Solex
          </h2>
          <p className="text-white/55 leading-relaxed sm:leading-loose text-sm">
            I&apos;m someone who thrives at the intersection of technology and
            creativity. By day, I immerse myself in the world of Computer
            Science, building websites and solving technical problems. Outside
            of tech, I mix beats and set the vibe as a disc jockey. Whether
            I&apos;m writing clean code or curating the perfect playlist,{" "}
            <span className="transition-colors duration-500" style={{ color: cfg.accent }}>
              I bring high energy, focus, and a unique perspective to everything
              I do.
            </span>
          </p>
        </div>
        <dl className="space-y-4 pt-2 lg:pt-14">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="flex flex-col sm:flex-row sm:gap-6 gap-1 border-b border-white/[0.06] pb-4"
            >
              <dt className="font-mono text-xs text-white/30 w-full sm:w-24 shrink-0 pt-0.5 uppercase tracking-wider">
                {label}
              </dt>
              <dd className="text-sm text-white/75 break-words">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
