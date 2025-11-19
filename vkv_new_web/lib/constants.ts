// Animation constants
export const ANIMATION_DURATION = {
  fast: 0.12,
  normal: 0.18,
  slow: 0.22,
} as const;

export const ANIMATION_EASING = [0.2, 0.8, 0.2, 1] as const;

export const STAGGER_DELAY = {
  fast: 0.02,
  normal: 0.04,
  slow: 0.06,
} as const;

// Breakpoints (matching Tailwind)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const;

// Lead time and installation info
export const LEAD_TIME = '2–3 weeks';
export const INSTALL_TIME = '1 day';


