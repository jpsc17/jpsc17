import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  amount?: number | 'some';
  useClip?: boolean;
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  y = 32,
  amount = 0.15,
  useClip = true,
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y,
        scale: 0.98,
        ...(useClip ? { clipPath: 'inset(0% 0% 8% 0%)' } : {}),
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        ...(useClip ? { clipPath: 'inset(0% 0% 0% 0%)' } : {}),
      }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.56, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
