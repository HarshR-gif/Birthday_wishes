import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from '@/animations/motionTokens';
import './CelebrationEffects.css';

const FLOATING_HEARTS = [
  { id: 1, left: '26%', bottom: '28%', size: 18, delay: 0, dur: 2.8 },
  { id: 2, left: '38%', bottom: '38%', size: 22, delay: 0.4, dur: 3.1 },
  { id: 3, left: '50%', bottom: '42%', size: 16, delay: 0.8, dur: 2.6 },
  { id: 4, left: '62%', bottom: '36%', size: 20, delay: 0.2, dur: 3.0 },
  { id: 5, left: '72%', bottom: '26%', size: 18, delay: 0.6, dur: 2.9 },
];

const SPARKLES = [
  { id: 1, left: '22%', top: '24%', size: 15, delay: 0 },
  { id: 2, left: '36%', top: '16%', size: 13, delay: 0.5 },
  { id: 3, left: '52%', top: '14%', size: 16, delay: 0.2 },
  { id: 4, left: '68%', top: '18%', size: 13, delay: 0.7 },
  { id: 5, left: '78%', top: '28%', size: 15, delay: 0.4 },
];

function CakeSliceSvg({ flip = false }) {
  return (
    <svg
      viewBox="0 0 80 70"
      className="celebrate-slice-svg"
      fill="none"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      {/* Plate shadow */}
      <ellipse cx="40" cy="60" rx="30" ry="6" fill="#FFF9F5" stroke="#E7C9D3" strokeWidth="1.5" />
      {/* Cake slice body */}
      <polygon points="16,32 62,24 62,54 16,56" fill="#F5D5DF" stroke="#D98AA6" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Cream filling stripe */}
      <line x1="17" y1="44" x2="61" y2="39" stroke="#FFFFFF" strokeWidth="3.5" />
      {/* Top frosting */}
      <polygon points="16,32 42,16 62,24" fill="#FFF9F5" stroke="#E8B8C9" strokeWidth="1.6" strokeLinejoin="round" />
      {/* Cherry */}
      <circle cx="42" cy="20" r="4.5" fill="#D95F86" />
      <circle cx="40.5" cy="18.5" r="1.2" fill="#FFD6E3" />
    </svg>
  );
}

/**
 * Separate visual layer for Phase 9 cake slices, floating hearts, and sparkles.
 * mode: 'slices' | 'hearts' | 'hug'
 */
export function CelebrationEffects({ mode = 'hearts' }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="celebrate-layer" aria-hidden="true">
      {/* Separating cake slices */}
      {mode === 'slices' && (
        <div className="celebrate-slices-stage">
          <motion.div
            initial={{ x: 18, opacity: 0, scale: 0.85 }}
            animate={{
              x: shouldReduceMotion ? -26 : [-8, -36],
              opacity: [0, 1, 1],
              scale: 1,
              rotate: shouldReduceMotion ? 0 : [-2, -6],
            }}
            transition={{ duration: 0.9, ease: MOTION_EASE.out }}
          >
            <CakeSliceSvg />
          </motion.div>

          <motion.div
            initial={{ x: -18, opacity: 0, scale: 0.85 }}
            animate={{
              x: shouldReduceMotion ? 26 : [8, 36],
              opacity: [0, 1, 1],
              scale: 1,
              rotate: shouldReduceMotion ? 0 : [2, 6],
            }}
            transition={{ duration: 0.9, ease: MOTION_EASE.out }}
          >
            <CakeSliceSvg flip />
          </motion.div>
        </div>
      )}

      {/* Floating hearts */}
      {FLOATING_HEARTS.map((h) => (
        <motion.svg
          key={h.id}
          viewBox="0 0 24 24"
          className="celebrate-heart"
          style={{ left: h.left, bottom: h.bottom, width: h.size, height: h.size }}
          fill="currentColor"
          initial={{ opacity: 0, y: 0, scale: 0.7 }}
          animate={
            shouldReduceMotion
              ? { opacity: 0.85, scale: 1 }
              : {
                  opacity: [0, 0.95, 0.85, 0],
                  y: [0, -45, -95],
                  scale: [0.7, 1.1, 0.95],
                }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0.4 }
              : {
                  duration: h.dur,
                  delay: h.delay,
                  repeat: Infinity,
                  ease: 'easeOut',
                }
          }
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </motion.svg>
      ))}

      {/* Celebratory sparkles */}
      {(mode === 'slices' || mode === 'hug') &&
        SPARKLES.map((s) => (
          <motion.svg
            key={s.id}
            viewBox="0 0 24 24"
            className="celebrate-sparkle"
            style={{ left: s.left, top: s.top, width: s.size, height: s.size }}
            fill="currentColor"
            animate={
              shouldReduceMotion
                ? { opacity: 0.8 }
                : { opacity: [0.3, 1, 0.3], scale: [0.8, 1.25, 0.8] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: 2.0,
                    delay: s.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
          >
            <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
          </motion.svg>
        ))}
    </div>
  );
}
