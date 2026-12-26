import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { SECTION_TRANSITION, VIEWPORT_CONFIG } from '../../lib/motion';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function Reveal({ children, delay = 0, className, y = 18 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ ...SECTION_TRANSITION, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
