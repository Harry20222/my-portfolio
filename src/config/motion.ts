export const MOTION_SPRING = {
  type: 'spring' as const,
  stiffness: 360,
  damping: 28,
};

export const MOTION_SCROLL_SPRING = {
  stiffness: 280,
  damping: 32,
  restDelta: 0.001,
};

export const MOTION_VIEWPORT = {
  once: true,
} as const;

export const CARD_TILT_MAX_DEG = 3.5;
export const CARD_LIFT_PX = 3;
