'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import { MOTION_SCROLL_SPRING } from '@/config/motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, MOTION_SCROLL_SPRING);

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-[var(--accent)] z-[60] pointer-events-none"
    />
  );
}
