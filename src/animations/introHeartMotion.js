import { MOTION_DURATION, MOTION_EASE } from './motionTokens';

/**
 * Ambient idle animation for the centre heart (gentle float, heartbeat & subtle sway).
 */
export const HEART_IDLE_ANIMATE = {
  y: [0, -10, 0, -6, 0],
  scale: [1, 1.045, 1, 1.025, 1],
  rotate: [0, -1.5, 0, 1.5, 0],
};

export const HEART_IDLE_TRANSITION = {
  y: {
    duration: 4.4,
    repeat: Infinity,
    ease: 'easeInOut',
  },
  scale: {
    duration: 2.2,
    repeat: Infinity,
    ease: 'easeInOut',
  },
  rotate: {
    duration: 5.6,
    repeat: Infinity,
    ease: 'easeInOut',
  },
};

/**
 * Sparse ambient background particles (kept minimal to avoid clutter).
 */
export const AMBIENT_PARTICLES = [
  { id: 1, x: '16%', y: '22%', size: 8, delay: 0, duration: 7.5 },
  { id: 2, x: '82%', y: '18%', size: 10, delay: 1.2, duration: 8.2 },
  { id: 3, x: '22%', y: '62%', size: 7, delay: 2.1, duration: 6.8 },
  { id: 4, x: '78%', y: '70%', size: 9, delay: 0.7, duration: 7.8 },
  { id: 5, x: '50%', y: '14%', size: 6, delay: 1.8, duration: 8.6 },
];

/**
 * Runs the bow release -> arrow hits heart -> heart falls & bounces ->
 * light baby pink spreads across the page sequence.
 */
export async function runBowReleaseSequence({
  animate,
  arrowEl,
  heartEl,
  circleEl,
  overlayEl,
  promptEl,
  flightX,
  flightY,
  angleDeg,
  dropDistance,
  expandScale,
  reducedMotion,
  onComplete,
}) {
  if (!heartEl || !circleEl || !overlayEl) return;

  if (reducedMotion) {
    if (promptEl) {
      animate(promptEl, { opacity: 0 }, { duration: MOTION_DURATION.fast });
    }
    if (arrowEl) {
      animate(arrowEl, { opacity: 0 }, { duration: MOTION_DURATION.fast });
    }
    animate(
      heartEl,
      { opacity: 0, scale: 0.96 },
      { duration: MOTION_DURATION.normal, ease: MOTION_EASE.soft }
    );
    await animate(
      overlayEl,
      { opacity: 1 },
      { duration: 0.45, ease: MOTION_EASE.soft }
    );
    onComplete?.();
    return;
  }

  // Fade out instruction text smoothly
  if (promptEl) {
    animate(
      promptEl,
      { opacity: 0, y: 8 },
      { duration: 0.25, ease: MOTION_EASE.soft }
    );
  }

  // 1. Release bow & arrow diagonally toward the heart centre
  if (arrowEl) {
    await animate(
      arrowEl,
      {
        x: flightX,
        y: flightY,
        rotate: angleDeg,
        scaleX: [1.08, 0.96, 0.88],
        scaleY: [0.92, 1, 0.88],
      },
      {
        duration: 0.36,
        ease: [0.18, 0.88, 0.32, 1],
      }
    );

    // Tuck/fade arrow cleanly as it hits the heart
    animate(
      arrowEl,
      { opacity: 0, scale: 0.72 },
      { duration: 0.16, ease: MOTION_EASE.soft }
    );
  }

  // 2. Heart hit reaction (pop + gentle tilt)
  await animate(
    heartEl,
    {
      scale: [1, 1.18, 1.04],
      rotate: [0, 6, -4, 0],
    },
    {
      duration: 0.22,
      ease: MOTION_EASE.out,
    }
  );

  // 3. Heart falls smoothly to the bottom and bounces a little up
  await animate(
    heartEl,
    {
      y: [0, dropDistance, dropDistance - 24, dropDistance],
      scaleX: [1, 0.95, 1.18, 0.96, 1],
      scaleY: [1, 1.05, 0.82, 1.04, 1],
    },
    {
      duration: 0.72,
      times: [0, 0.54, 0.74, 0.9, 1],
      ease: [0.45, 0.05, 0.55, 0.95],
    }
  );

  // 4. Bloom & spread light baby pink colour throughout the page
  animate(
    heartEl,
    { opacity: 0, scale: 0.85 },
    { duration: 0.32, ease: MOTION_EASE.soft }
  );

  await animate(
    circleEl,
    { opacity: 1, scale: [0.6, expandScale] },
    { duration: 0.85, ease: MOTION_EASE.soft }
  );

  // 5. Settle seamlessly onto the full-screen light baby pink gradient
  await animate(
    overlayEl,
    { opacity: 1 },
    { duration: 0.2, ease: MOTION_EASE.soft }
  );

  onComplete?.();
}
