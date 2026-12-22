/**
 * Phase 5 — 8-second Home Scene arrival & door-opening timeline.
 * 0.0s - 0.6s : Couple appears at start of garden path (standing)
 * 0.6s - 5.2s : Couple walks up the curved path toward the cottage (walking)
 * 5.2s - 6.0s : Couple pauses at the entrance door (standing)
 * 6.0s - 8.0s : Couple slowly opens the door with warm interior glow (openingDoor)
 */

export const HOME_TIMELINE_MS = {
  startWalk: 600,
  arriveDoor: 5200,
  startOpenDoor: 6000,
  complete: 8000,
};

export const WALK_PATH_KEYFRAMES = {
  left: ['50%', '39%', '30%', '33.5%'],
  bottom: ['4.5%', '17%', '29%', '37.5%'],
  scale: [1, 0.85, 0.7, 0.56],
};

export const WALK_PATH_TRANSITION = {
  duration: 4.6,
  times: [0, 0.35, 0.72, 1],
  ease: 'easeInOut',
};

export const WALK_BOB_ANIMATE = {
  y: [0, -5, 0],
};

export const WALK_BOB_TRANSITION = {
  duration: 0.52,
  repeat: Infinity,
  ease: 'easeInOut',
};
