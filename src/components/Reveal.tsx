'use client';

import { motion, type MotionProps } from 'framer-motion';

type RevealTag = 'div' | 'article' | 'h1' | 'p';

type RevealProps = MotionProps & {
  as?: RevealTag;
  className?: string;
  children: React.ReactNode;
};

export default function Reveal({
  as = 'div',
  className,
  children,
  ...motionProps
}: RevealProps) {
  switch (as) {
    case 'article':
      return (
        <motion.article className={className} {...motionProps}>
          {children}
        </motion.article>
      );
    case 'h1':
      return (
        <motion.h1 className={className} {...motionProps}>
          {children}
        </motion.h1>
      );
    case 'p':
      return (
        <motion.p className={className} {...motionProps}>
          {children}
        </motion.p>
      );
    default:
      return (
        <motion.div className={className} {...motionProps}>
          {children}
        </motion.div>
      );
  }
}
