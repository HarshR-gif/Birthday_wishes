import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from '@/animations/motionTokens';

const FLYING_KISS_HEARTS = [
  { id: 1, x: -72, y: -42, size: 18, delay: 0 },
  { id: 2, x: 74, y: -38, size: 20, delay: 0.12 },
  { id: 3, x: -94, y: -8, size: 22, delay: 0.2 },
  { id: 4, x: 96, y: -6, size: 22, delay: 0.08 },
  { id: 5, x: -64, y: 24, size: 15, delay: 0.25 },
  { id: 6, x: 68, y: 22, size: 16, delay: 0.18 },
];

/**
 * Cute mochi-style cat illustration for Phase 4.
 * mood: 'idle' | 'kiss' | 'cry'
 */
export function CuteCat({ mood = 'idle' }) {
  const shouldReduceMotion = useReducedMotion();
  const isKiss = mood === 'kiss';
  const isCry = mood === 'cry';

  return (
    <div
      className="cute-cat-wrap"
      aria-hidden="true"
    >
      {/* Soft radial glow behind the cat */}
      <div className="cute-cat-glow" />

      {/* Flying kiss hearts when YES is clicked */}
      {isKiss &&
        FLYING_KISS_HEARTS.map((h) => (
          <motion.svg
            key={h.id}
            viewBox="0 0 24 24"
            className="cute-cat-heart"
            style={{ width: h.size, height: h.size }}
            fill="#C94F42"
            initial={{ opacity: 0, x: 0, y: 8, scale: 0.4 }}
            animate={
              shouldReduceMotion
                ? { opacity: 1, x: h.x, y: h.y, scale: 1 }
                : {
                    opacity: [0, 1, 1, 0],
                    x: [0, h.x * 0.7, h.x * 1.15],
                    y: [8, h.y * 0.8, h.y - 26],
                    scale: [0.4, 1.15, 0.9],
                  }
            }
            transition={{
              duration: 1.15,
              delay: h.delay,
              repeat: shouldReduceMotion ? 0 : Infinity,
              ease: 'easeOut',
            }}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </motion.svg>
        ))}

      <motion.svg
        viewBox="0 0 180 170"
        className="cute-cat-svg"
        fill="none"
        animate={
          shouldReduceMotion
            ? undefined
            : isCry
              ? { y: [0, 2, 0], rotate: [-1.5, 1.5, -1.5] }
              : isKiss
                ? { y: [0, -6, 0], scale: [1, 1.04, 1] }
                : { y: [0, -4, 0] }
        }
        transition={{
          duration: isCry ? 0.9 : 2.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* Ears */}
        <path
          d="M42 54 L36 22 Q36 16 44 20 L68 38 Z"
          fill="#FFFDF9"
          stroke="#4A383E"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M44 46 L41 28 L58 40 Z" fill="#F5D5DF" />

        <path
          d="M138 54 L144 22 Q144 16 136 20 L112 38 Z"
          fill="#FFFDF9"
          stroke="#4A383E"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path d="M136 46 L139 28 L122 40 Z" fill="#F5D5DF" />

        {/* Chubby Head + Body */}
        <path
          d="M48 160 C46 132 42 115 36 96 C30 70 46 34 90 34 C134 34 150 70 144 96 C138 115 134 132 132 160 Z"
          fill="#FFFDF9"
          stroke="#4A383E"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Rosy Cheeks */}
        <ellipse cx="56" cy="92" rx="9" ry="5.5" fill="#F5C5D2" fillOpacity="0.75" />
        <ellipse cx="124" cy="92" rx="9" ry="5.5" fill="#F5C5D2" fillOpacity="0.75" />

        {/* Eyes */}
        {isCry ? (
          <>
            {/* Sad squinted/watery eyes */}
            <path
              d="M57 82 Q64 76 71 82"
              stroke="#4A383E"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M109 82 Q116 76 123 82"
              stroke="#4A383E"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            {/* Animated teardrops */}
            <motion.ellipse
              cx="62"
              cy="92"
              rx="4"
              ry="6"
              fill="#9FD6F5"
              animate={
                shouldReduceMotion
                  ? { opacity: 0.9 }
                  : { y: [0, 18, 28], opacity: [0, 1, 0] }
              }
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeIn' }}
            />
            <motion.ellipse
              cx="118"
              cy="92"
              rx="4"
              ry="6"
              fill="#9FD6F5"
              animate={
                shouldReduceMotion
                  ? { opacity: 0.9 }
                  : { y: [0, 18, 28], opacity: [0, 1, 0] }
              }
              transition={{
                duration: 1.2,
                delay: 0.45,
                repeat: Infinity,
                ease: 'easeIn',
              }}
            />
          </>
        ) : (
          <>
            <circle cx="64" cy="80" r="5.5" fill="#4A383E" />
            <circle cx="62.2" cy="78.2" r="1.7" fill="#FFFFFF" />
            <circle cx="116" cy="80" r="5.5" fill="#4A383E" />
            <circle cx="114.2" cy="78.2" r="1.7" fill="#FFFFFF" />
          </>
        )}

        {/* Mouth */}
        {isCry ? (
          <path
            d="M82 96 Q90 89 98 96"
            stroke="#4A383E"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M85 84 L95 84 L90 96 Z"
            fill="#E3978F"
            stroke="#4A383E"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        )}

        {/* Paws */}
        {isKiss ? (
          <>
            {/* Open happy arms for flying kisses */}
            <path
              d="M44 122 C24 118 18 128 32 134 C40 137 46 135 48 132"
              fill="#FFFDF9"
              stroke="#4A383E"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M136 122 C156 118 162 128 148 134 C140 137 134 135 132 132"
              fill="#FFFDF9"
              stroke="#4A383E"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            {/* Paws raised near cheeks (idle & cry) */}
            <path
              d="M64 132 C58 106 70 100 74 118 L76 134"
              fill="#FFFDF9"
              stroke="#4A383E"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M116 132 C122 106 110 100 106 118 L104 134"
              fill="#FFFDF9"
              stroke="#4A383E"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </>
        )}
      </motion.svg>
    </div>
  );
}
