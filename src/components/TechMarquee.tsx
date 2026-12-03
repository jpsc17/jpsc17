const STACK_ITEMS = [
  'React 19',
  'TypeScript',
  'Next.js',
  'Python',
  'FastAPI',
  'Flask',
  'Rust · Axum',
  'PostgreSQL',
  'Drizzle ORM',
  'Tailwind CSS',
  'TanStack Start',
  'Docker',
  'Chart.js',
  'Power BI',
];

export function TechMarquee() {
  const repeated = [...STACK_ITEMS, ...STACK_ITEMS];

  return (
    <section
      aria-label="Tecnologias principais"
      className="relative z-10 border-y border-slate-800/70 bg-[#080D1B]/80 py-4 backdrop-blur-sm"
    >
      <div
        className="marquee-wrapper mx-auto max-w-7xl overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        <div className="animate-marquee items-center gap-8">
          {repeated.map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className="whitespace-nowrap font-mono text-xs font-medium tracking-wider text-slate-300/90 uppercase transition-colors hover:text-[#00E599]">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#00E599]/50"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
