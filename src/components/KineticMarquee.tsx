import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const ITEMS_PT = [
  'ENGENHARIA DE DADOS',
  'PYTHON ETL',
  'RUST / AXUM',
  'NEXT.JS',
  'GOVTECH',
  'IA & MCP',
  'POSTGRESQL / PLPGSQL',
  'BELÉM UTC-3',
];

const ITEMS_EN = [
  'DATA ENGINEERING',
  'PYTHON ETL',
  'RUST / AXUM',
  'NEXT.JS',
  'GOVTECH',
  'AI & MCP',
  'POSTGRESQL / PLPGSQL',
  'BELÉM UTC-3',
];

export function KineticMarquee() {
  const { lang } = useLanguage();
  const prefersReduced = useReducedMotion();
  const isHoveredRef = useRef(false);

  const items = lang === 'en' ? ITEMS_EN : ITEMS_PT;

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });
  const velocityBoost = useTransform(smoothVelocity, [-2000, 0, 2000], [3.5, 0, 3.5], {
    clamp: true,
  });

  useAnimationFrame((_, delta) => {
    if (prefersReduced || isHoveredRef.current) return;
    // Base constant velocity (% per second), accelerated by scroll speed
    const moveBy = -(2.4 + Math.abs(velocityBoost.get())) * (delta / 1000);
    let next = baseX.get() + moveBy;
    if (next <= -50) {
      next += 50;
    }
    baseX.set(next);
  });

  const x = useTransform(baseX, (val) => `${val}%`);

  if (prefersReduced) {
    return (
      <div className="border-y border-[var(--border-hairline)] bg-[var(--bg-surface-low)] px-4 py-3">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--ink-secondary)] uppercase">
          {items.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-4">
              {idx > 0 && (
                <span className="text-[var(--accent-primary)]" aria-hidden="true">
                  ·
                </span>
              )}
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={lang === 'en' ? 'Core specialties' : 'Especialidades técnicas'}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className="relative z-10 overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--bg-surface-low)] py-3 select-none"
    >
      <motion.div
        style={{ x }}
        className="flex w-max items-center will-change-transform"
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--ink-secondary)] uppercase whitespace-nowrap"
              >
                <span className="px-4 transition-colors hover:text-[var(--ink-primary)]">
                  {item}
                </span>
                <span className="text-[var(--accent-primary)] opacity-70" aria-hidden="true">
                  ·
                </span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
