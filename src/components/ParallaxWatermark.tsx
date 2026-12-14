import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface ParallaxWatermarkProps {
  text: string;
  direction?: 1 | -1;
}

export function ParallaxWatermark({ text, direction = 1 }: ParallaxWatermarkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 1 ? ['-8%', '8%'] : ['8%', '-8%'],
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-6 overflow-hidden select-none"
    >
      <motion.div
        style={prefersReduced ? undefined : { x }}
        className="whitespace-nowrap font-display text-[88px] leading-none font-extrabold tracking-[-0.05em] text-[var(--ink-primary)] opacity-[0.032] sm:text-[136px] lg:text-[180px] dark:opacity-[0.042]"
      >
        {`${text} · ${text} · ${text}`}
      </motion.div>
    </div>
  );
}
