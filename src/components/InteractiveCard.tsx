'use client';

import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CARD_LIFT_PX,
  CARD_TILT_MAX_DEG,
  MOTION_SPRING,
  MOTION_VIEWPORT,
} from '@/config/motion';

type InteractiveCardProps = {
  index: number;
  className?: string;
  children: React.ReactNode;
};

export default function InteractiveCard({
  index,
  className = '',
  children,
}: InteractiveCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const rectRef = useRef<DOMRect | null>(null);

  const resetCard = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    rectRef.current = null;
    if (cardRef.current) {
      cardRef.current.style.transition =
        'transform 0.34s cubic-bezier(0.22, 1.12, 0.36, 1), border-color 0.25s ease, box-shadow 0.28s ease';
      cardRef.current.style.transform =
        'perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    }
    if (spotRef.current) {
      spotRef.current.style.opacity = '0';
    }
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    if (cardRef.current) {
      rectRef.current = cardRef.current.getBoundingClientRect();
      cardRef.current.style.transition =
        'transform 0.16s cubic-bezier(0.22, 1.12, 0.36, 1), border-color 0.25s ease, box-shadow 0.28s ease';
    }
    if (spotRef.current) {
      spotRef.current.style.opacity = '1';
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse') return;
    const { clientX, clientY } = e;
    if (rafRef.current !== null) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const card = cardRef.current;
      const spot = spotRef.current;
      if (!card || !spot) return;

      const rect = rectRef.current ?? card.getBoundingClientRect();
      rectRef.current = rect;
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      spot.style.background = `radial-gradient(280px circle at ${x}px ${y}px, rgba(52, 211, 153, 0.11), transparent 72%)`;

      const rotateX = ((y / rect.height) - 0.5) * -CARD_TILT_MAX_DEG;
      const rotateY = ((x / rect.width) - 0.5) * CARD_TILT_MAX_DEG;
      card.style.transition =
        'transform 0.08s linear, border-color 0.25s ease, box-shadow 0.28s ease';
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -${CARD_LIFT_PX}px, 0)`;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={MOTION_VIEWPORT}
      transition={{
        ...MOTION_SPRING,
        delay: Math.min(index * 0.06, 0.28),
      }}
      className="h-full"
    >
      <article
        ref={cardRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetCard}
        onPointerCancel={resetCard}
        className={`relative h-full will-change-transform ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-lg overflow-hidden"
        >
          <div
            ref={spotRef}
            className="absolute inset-0 opacity-0 transition-opacity duration-200"
          />
        </div>
        <div className="relative z-10 h-full flex flex-col justify-between">
          {children}
        </div>
      </article>
    </motion.div>
  );
}
