import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

interface KineticSectionTitleProps {
  text: string;
  direction?: 1 | -1;
}

export function KineticSectionTitle({ text, direction = 1 }: KineticSectionTitleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  const x = useTransform(
    smoothProgress,
    [0, 1],
    direction === 1 ? ['-9%', '9%'] : ['9%', '-9%'],
  );

  // Realça preenchimento turquesa sutil quando a seção cruza o centro da viewport
  const fillOpacity = useTransform(smoothProgress, [0.12, 0.44, 0.56, 0.88], [0, 0.11, 0.11, 0]);

  const label = `${text} · ${text} · ${text}`;
  const typographyClass =
    'font-display text-[clamp(3.25rem,11.5vw,10.5rem)] leading-none font-extrabold tracking-[-0.05em] whitespace-nowrap uppercase';

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-4 z-0 overflow-hidden select-none"
    >
      <motion.div
        style={prefersReduced ? undefined : { x }}
        className="relative inline-block will-change-transform"
      >
        {/* Camada base em contorno vazado (-webkit-text-stroke sutil) */}
        <span
          className={`block text-transparent [-webkit-text-stroke:1px_rgba(15,118,110,0.16)] dark:[-webkit-text-stroke:1px_rgba(45,212,191,0.24)] ${typographyClass}`}
        >
          {label}
        </span>

        {/* Camada sobreposta de destaque ao passar pelo centro */}
        {!prefersReduced && (
          <motion.span
            style={{ opacity: fillOpacity }}
            className={`absolute inset-0 block text-[var(--accent-primary)] ${typographyClass}`}
          >
            {label}
          </motion.span>
        )}
      </motion.div>
    </div>
  );
}
