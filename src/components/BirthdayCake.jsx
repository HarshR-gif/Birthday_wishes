import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from '@/animations/motionTokens';
import './BirthdayCake.css';

const CANDLE_POSITIONS = [74, 96, 118, 140, 162];

const CELEBRATION_SPARKS = [
  { id: 1, x: '18%', y: '38%', size: 14, dx: -24, dy: -32 },
  { id: 2, x: '34%', y: '20%', size: 12, dx: -10, dy: -42 },
  { id: 3, x: '50%', y: '14%', size: 16, dx: 0, dy: -46 },
  { id: 4, x: '66%', y: '20%', size: 12, dx: 12, dy: -42 },
  { id: 5, x: '82%', y: '38%', size: 14, dx: 24, dy: -32 },
];

function CandleFlame({ cx, index, reducedMotion }) {
  return (
    <motion.g
      style={{ transformOrigin: `${cx}px 52px` }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={
        reducedMotion
          ? { opacity: 1, scale: 1 }
          : {
              opacity: [0.9, 1, 0.88, 1],
              scaleY: [1, 1.12, 0.94, 1.06, 1],
              scaleX: [1, 0.94, 1.05, 0.98, 1],
              rotate: [-2, 2.5, -1.5, 2, -2],
            }
      }
      exit={{
        opacity: 0,
        scale: 0,
        x: 6,
        y: -4,
        transition: { duration: 0.28, delay: index * 0.03, ease: MOTION_EASE.out },
      }}
      transition={{
        duration: 1.4 + index * 0.15,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {/* Outer warm halo */}
      <ellipse cx={cx} cy="42" rx="7" ry="11" fill="#FFE8A3" fillOpacity="0.45" />
      {/* Flame body */}
      <path
        d={`M${cx} 32 C${cx + 4.5} 39 ${cx + 4} 47 ${cx} 49 C${cx - 4} 47 ${cx - 4.5} 39 ${cx} 32Z`}
        fill="#FFB84D"
      />
      {/* Bright inner core */}
      <path
        d={`M${cx} 37 C${cx + 2.2} 41 ${cx + 2} 46 ${cx} 47.5 C${cx - 2} 46 ${cx - 2.2} 41 ${cx} 37Z`}
        fill="#FFF7D6"
      />
    </motion.g>
  );
}

function CandleSmoke({ cx, index, reducedMotion }) {
  if (reducedMotion) return null;

  return (
    <motion.path
      d={`M${cx} 48 Q${cx - 4} 36 ${cx + 3} 24 Q${cx + 6} 14 ${cx - 2} 4`}
      stroke="#EAE0E4"
      strokeWidth="2.4"
      strokeLinecap="round"
      fill="none"
      initial={{ opacity: 0, pathLength: 0, y: 2 }}
      animate={{
        opacity: [0, 0.72, 0.45, 0],
        pathLength: [0, 0.7, 1],
        y: [2, -10, -22],
      }}
      transition={{
        duration: 1.8,
        delay: 0.15 + index * 0.06,
        ease: MOTION_EASE.soft,
      }}
    />
  );
}

/**
 * Modular pink birthday cake with animated candles, smoke wisps,
 * and a celebratory sparkle burst when blown out.
 */
export function BirthdayCake({ lit = true, showCelebration = false }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="cake-layer"
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: MOTION_EASE.out }}
    >
      <div
        className={`cake-warm-glow ${!lit ? 'cake-warm-glow--off' : ''}`}
        aria-hidden="true"
      />

      {showCelebration && !shouldReduceMotion && (
        <div className="cake-celebrate-burst" aria-hidden="true">
          {CELEBRATION_SPARKS.map((s) => (
            <motion.svg
              key={s.id}
              viewBox="0 0 24 24"
              className="cake-celebrate-spark"
              style={{ left: s.x, top: s.y, width: s.size, height: s.size }}
              fill="currentColor"
              initial={{ opacity: 0, scale: 0.3, x: 0, y: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0.4, 1.25, 0.7],
                x: s.dx,
                y: s.dy,
              }}
              transition={{ duration: 1.15, ease: MOTION_EASE.out }}
            >
              <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
            </motion.svg>
          ))}
        </div>
      )}

      <svg
        viewBox="0 0 236 168"
        className="cake-svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={
          lit
            ? 'Pink birthday cake with five lit candles'
            : 'Pink birthday cake with candles blown out'
        }
      >
        {/* Plate */}
        <ellipse cx="118" cy="148" rx="92" ry="13" fill="#FFF9F5" stroke="#E7C9D3" strokeWidth="2" />
        <ellipse cx="118" cy="146" rx="76" ry="8" fill="#FCEEF2" />

        {/* Cake Base */}
        <path
          d="M48 96 H188 V138 C188 145 156 150 118 150 C80 150 48 145 48 138 V96 Z"
          fill="#F5D5DF"
          stroke="#D98AA6"
          strokeWidth="2"
        />

        {/* Cake Top */}
        <ellipse cx="118" cy="96" rx="70" ry="15" fill="#FFF9F5" stroke="#E8B8C9" strokeWidth="1.8" />

        {/* Scalloped Cream Drip */}
        <path
          d="M48 97 Q60 114 72 100 Q84 116 96 101 Q108 117 118 102 Q128 117 140 101 Q152 116 164 100 Q176 114 188 97 L188 95 C176 102 150 107 118 107 C86 107 60 102 48 95 Z"
          fill="#FFFFFF"
        />

        {/* Strawberries / Cherries */}
        {[72, 95, 118, 141, 164].map((x, idx) => (
          <g key={x}>
            <circle cx={x} cy={idx % 2 === 0 ? 92 : 95} r="5.2" fill="#D95F86" />
            <circle cx={x - 1.5} cy={(idx % 2 === 0 ? 92 : 95) - 1.5} r="1.4" fill="#FFD6E3" />
          </g>
        ))}

        {/* Candles */}
        {CANDLE_POSITIONS.map((cx, i) => (
          <g key={cx}>
            <rect
              x={cx - 3.2}
              y="52"
              width="6.4"
              height="36"
              rx="2.5"
              fill={i % 2 === 0 ? '#FCEEF2' : '#E79CB7'}
              stroke="#D98AA6"
              strokeWidth="1"
            />
            <line x1={cx} y1="48" x2={cx} y2="52" stroke="#6D4B56" strokeWidth="1.4" strokeLinecap="round" />

            <AnimatePresence>
              {lit && (
                <CandleFlame
                  key={`flame-${cx}`}
                  cx={cx}
                  index={i}
                  reducedMotion={Boolean(shouldReduceMotion)}
                />
              )}
            </AnimatePresence>

            {!lit && (
              <CandleSmoke
                cx={cx}
                index={i}
                reducedMotion={Boolean(shouldReduceMotion)}
              />
            )}
          </g>
        ))}
      </svg>
    </motion.div>
  );
}
