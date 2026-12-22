/**
 * Shared animation timing and easing constants aligned with CSS tokens.
 * Actual scene and character animations will be built in later phases.
 */

export const MOTION_DURATION = {
  fast: 0.18,
  normal: 0.32,
  slow: 0.56,
  gentle: 0.8,
};

export const MOTION_EASE = {
  soft: [0.22, 1, 0.36, 1],
  out: [0.16, 1, 0.3, 1],
  inOut: [0.45, 0, 0.55, 1],
  spring: [0.34, 1.56, 0.64, 1],
};
