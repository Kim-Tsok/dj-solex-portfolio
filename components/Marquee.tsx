export default function Marquee({
  items,
  accent,
}: {
  items: string[];
  accent: string;
}) {
  const doubled = [...items, ...items];
  return (
    <div
      className="overflow-hidden border-t border-b border-white/[0.07] py-2.5 sm:py-3 w-full"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 sm:gap-4 px-4 sm:px-6 text-[10px] sm:text-xs font-bold tracking-[0.14em] sm:tracking-[0.18em] uppercase text-white/30 shrink-0 font-mono"
          >
            {item}
            <span
              className="w-1 h-1 rounded-full inline-block shrink-0"
              style={{ backgroundColor: accent, opacity: 0.6 }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
