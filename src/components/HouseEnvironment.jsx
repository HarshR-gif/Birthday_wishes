import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from '@/animations/motionTokens';
import { WALK_BOB_ANIMATE, WALK_BOB_TRANSITION } from '@/animations/homeSceneMotion';
import { CoupleCharacter } from './CoupleCharacter';
import './HouseEnvironment.css';

const AMBIENT_PETALS = [
  { id: 1, left: '14%', top: '18%', delay: 0, duration: 6.5 },
  { id: 2, left: '76%', top: '24%', delay: 1.4, duration: 7.4 },
  { id: 3, left: '34%', top: '12%', delay: 2.3, duration: 6.8 },
  { id: 4, left: '62%', top: '34%', delay: 0.9, duration: 7.9 },
];

/**
 * Framed layered cottage environment for Phase 5.
 * stage: 'standing' | 'walking' | 'atDoor' | 'openingDoor'
 */
export function HouseEnvironment({ stage = 'standing' }) {
  const shouldReduceMotion = useReducedMotion();
  const isWalking = stage === 'walking';
  const isAtDoor = stage === 'atDoor';
  const isOpening = stage === 'openingDoor';

  const pose = isWalking
    ? 'walking'
    : isOpening
      ? 'openingDoor'
      : 'standing';

  const hasWalked = isWalking || isAtDoor || isOpening;

  const animatePosition = shouldReduceMotion
    ? hasWalked
      ? { left: '33.5%', bottom: '34%', x: '-50%', scale: 0.58, opacity: 1 }
      : { left: '50%', bottom: '6%', x: '-50%', scale: 1, opacity: 1 }
    : isWalking
      ? {
          left: ['50%', '39%', '30%', '33.5%'],
          bottom: ['6%', '17%', '28%', '34%'],
          x: '-50%',
          scale: [1, 0.86, 0.72, 0.58],
          opacity: 1,
        }
      : hasWalked
        ? { left: '33.5%', bottom: '34%', x: '-50%', scale: 0.58, opacity: 1 }
        : { left: '50%', bottom: '6%', x: '-50%', scale: 1, opacity: 1 };

  return (
    <div
      className="house-stage"
      role="img"
      aria-label="Cosy pastel cottage with two characters outside"
    >
      {/* Layer 1: Cottage & Garden Backdrop */}
      <div className="house-layer--backdrop">
        <img
          src="/assets/backgrounds/house-exterior.jpg"
          alt=""
          className="house-backdrop-img"
          draggable={false}
        />
      </div>

      {/* Layer 2: Warm Door Glow when opening */}
      <div
        className={`house-layer--door-glow ${isOpening ? 'house-layer--door-glow--open' : ''}`}
        aria-hidden="true"
      />

      {/* Layer 3: Subtle Ambient Cherry Blossom Petals */}
      {!shouldReduceMotion && (
        <div className="house-layer--decorations" aria-hidden="true">
          {AMBIENT_PETALS.map((petal) => (
            <motion.span
              key={petal.id}
              className="house-petal"
              style={{ left: petal.left, top: petal.top }}
              animate={{
                y: [0, 26, 48],
                x: [0, 10, -6],
                rotate: [0, 35, 70],
                opacity: [0, 0.85, 0],
              }}
              transition={{
                duration: petal.duration,
                delay: petal.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Layer 4: Characters Outside the House */}
      <motion.div
        className="house-layer--characters"
        initial={{ left: '50%', bottom: '6%', x: '-50%', scale: 1, opacity: 0 }}
        animate={animatePosition}
        transition={
          isWalking && !shouldReduceMotion
            ? { duration: 1.9, times: [0, 0.35, 0.72, 1], ease: 'easeInOut' }
            : { duration: 0.45, ease: MOTION_EASE.soft }
        }
      >
        <CoupleCharacter
          pose={pose}
          animate={
            isWalking && !shouldReduceMotion ? WALK_BOB_ANIMATE : { y: 0 }
          }
          transition={
            isWalking && !shouldReduceMotion
              ? WALK_BOB_TRANSITION
              : { duration: 0.2 }
          }
        />
      </motion.div>
    </div>
  );
}
