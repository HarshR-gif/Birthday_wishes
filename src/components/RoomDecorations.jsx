import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from '@/animations/motionTokens';
import './RoomDecorations.css';

const FAIRY_BULBS = [
  { x: 30, y: 24, delay: 0 },
  { x: 95, y: 38, delay: 0.4 },
  { x: 165, y: 32, delay: 0.8 },
  { x: 240, y: 22, delay: 0.2 },
  { x: 315, y: 36, delay: 0.6 },
  { x: 390, y: 32, delay: 1.0 },
  { x: 465, y: 22, delay: 0.3 },
  { x: 540, y: 36, delay: 0.7 },
  { x: 615, y: 26, delay: 0.5 },
];

const SPARKLES = [
  { id: 1, left: '26%', top: '14%', size: 14, delay: 0 },
  { id: 2, left: '72%', top: '16%', size: 12, delay: 0.7 },
  { id: 3, left: '49%', top: '9%', size: 15, delay: 1.2 },
  { id: 4, left: '16%', top: '28%', size: 11, delay: 0.4 },
  { id: 5, left: '84%', top: '26%', size: 12, delay: 1.0 },
];

const CONFETTI_PIECES = [
  { id: 1, left: '12%', w: 7, h: 11, color: '#F5D5DF', delay: 0, dur: 6.2 },
  { id: 2, left: '22%', w: 8, h: 8, color: '#FFF9F5', delay: 1.1, dur: 7.0 },
  { id: 3, left: '33%', w: 6, h: 10, color: '#D98AA6', delay: 2.3, dur: 6.5 },
  { id: 4, left: '44%', w: 7, h: 9, color: '#FCEEF2', delay: 0.6, dur: 7.4 },
  { id: 5, left: '56%', w: 8, h: 10, color: '#F5D5DF', delay: 1.7, dur: 6.8 },
  { id: 6, left: '67%', w: 6, h: 9, color: '#FFF9F5', delay: 2.9, dur: 7.2 },
  { id: 7, left: '78%', w: 7, h: 11, color: '#D98AA6', delay: 0.9, dur: 6.4 },
  { id: 8, left: '88%', w: 7, h: 9, color: '#FCEEF2', delay: 2.0, dur: 7.1 },
  { id: 9, left: '38%', w: 6, h: 8, color: '#F2C6D6', delay: 3.4, dur: 6.9 },
  { id: 10, left: '62%', w: 7, h: 10, color: '#FCEEF2', delay: 1.4, dur: 6.6 },
];

/**
 * Modular, layered birthday decorations for Phase 7:
 * Fairy lights, Happy Birthday banner + ribbons, pink & cream balloons,
 * sparkles, and gentle falling confetti.
 */
export function RoomDecorations() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="decor-root" aria-hidden="true">
      {/* Layer 1: Fairy Lights */}
      <motion.div
        className="decor-layer--fairy-lights"
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: MOTION_EASE.soft }}
      >
        <svg viewBox="0 0 640 70" className="decor-fairy-svg" fill="none">
          <path
            d="M10 14 Q 105 48 210 22 Q 320 52 430 22 Q 535 48 630 14"
            stroke="#8C6773"
            strokeWidth="1.6"
            strokeOpacity="0.65"
          />
          {FAIRY_BULBS.map((b, i) => (
            <motion.circle
              key={i}
              cx={b.x}
              cy={b.y}
              r="4.5"
              className="decor-bulb"
              fill={i % 2 === 0 ? '#FFF3D1' : '#FFE4EC'}
              animate={
                shouldReduceMotion
                  ? { opacity: 0.9 }
                  : { opacity: [0.55, 1, 0.65], scale: [0.92, 1.15, 0.95] }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 2.2,
                      delay: b.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
            />
          ))}
        </svg>
      </motion.div>

      {/* Layer 2: Happy Birthday Banner & Ribbons/Streamers */}
      <motion.div
        className="decor-layer--banner"
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.15, ease: MOTION_EASE.out }}
      >
        <svg viewBox="0 0 420 120" className="decor-banner-svg" fill="none">
          {/* Hanging curling ribbons on left & right */}
          <path
            d="M28 24 C 12 48, 34 72, 18 102"
            stroke="#D98AA6"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M392 24 C 408 48, 386 72, 402 102"
            stroke="#F5D5DF"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Bunting string */}
          <path
            d="M24 22 Q 210 54 396 22"
            stroke="#A87C8B"
            strokeWidth="2"
          />

          {/* Pastel pennant triangles */}
          <polygon points="40,26 68,31 50,58" fill="#F5D5DF" />
          <polygon points="82,33 110,36 93,64" fill="#FFF9F5" />
          <polygon points="310,36 338,33 327,64" fill="#FFF9F5" />
          <polygon points="352,31 380,26 370,58" fill="#F5D5DF" />

          {/* Centre Happy Birthday ribbon plaque */}
          <rect
            x="114"
            y="24"
            width="192"
            height="46"
            rx="23"
            fill="#FFF9F5"
            stroke="#D98AA6"
            strokeWidth="2"
          />
          <text
            x="210"
            y="54"
            textAnchor="middle"
            className="decor-banner-title"
          >
            Happy Birthday ✨
          </text>
        </svg>
      </motion.div>

      {/* Layer 3: Pink & Cream Balloons */}
      <div className="decor-layer--balloons">
        {/* Left sofa corner cluster */}
        <motion.div
          className="decor-balloon-cluster decor-balloon-cluster--left"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: MOTION_EASE.out }}
        >
          <motion.svg
            viewBox="0 0 130 220"
            className="decor-balloon-svg"
            fill="none"
            animate={
              shouldReduceMotion ? undefined : { y: [0, -8, 0], rotate: [-1, 1.5, -1] }
            }
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M38 92 Q 48 150 56 210" stroke="#A87C8B" strokeWidth="1.4" />
            <path d="M84 84 Q 72 145 58 210" stroke="#A87C8B" strokeWidth="1.4" />
            <path d="M60 112 Q 58 160 57 210" stroke="#A87C8B" strokeWidth="1.4" />

            <ellipse cx="38" cy="54" rx="26" ry="33" fill="#F5D5DF" />
            <ellipse cx="30" cy="42" rx="6" ry="11" transform="rotate(-20 30 42)" fill="#FFFFFF" fillOpacity="0.45" />

            <ellipse cx="84" cy="46" rx="25" ry="32" fill="#FFF9F5" stroke="#F5D5DF" strokeWidth="1.5" />
            <ellipse cx="76" cy="35" rx="6" ry="10" transform="rotate(-20 76 35)" fill="#FFFFFF" fillOpacity="0.7" />

            <ellipse cx="60" cy="76" rx="27" ry="34" fill="#D98AA6" />
            <ellipse cx="51" cy="63" rx="6" ry="11" transform="rotate(-20 51 63)" fill="#FFFFFF" fillOpacity="0.38" />
          </motion.svg>
        </motion.div>

        {/* Right plant corner cluster */}
        <motion.div
          className="decor-balloon-cluster decor-balloon-cluster--right"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: MOTION_EASE.out }}
        >
          <motion.svg
            viewBox="0 0 130 220"
            className="decor-balloon-svg"
            fill="none"
            animate={
              shouldReduceMotion ? undefined : { y: [0, -9, 0], rotate: [1, -1.5, 1] }
            }
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M44 86 Q 55 148 64 210" stroke="#A87C8B" strokeWidth="1.4" />
            <path d="M90 92 Q 76 150 66 210" stroke="#A87C8B" strokeWidth="1.4" />
            <path d="M68 112 Q 66 160 65 210" stroke="#A87C8B" strokeWidth="1.4" />

            <ellipse cx="44" cy="48" rx="25" ry="32" fill="#FFF9F5" stroke="#F5D5DF" strokeWidth="1.5" />
            <ellipse cx="36" cy="36" rx="6" ry="10" transform="rotate(-20 36 36)" fill="#FFFFFF" fillOpacity="0.7" />

            <ellipse cx="90" cy="56" rx="26" ry="33" fill="#D98AA6" />
            <ellipse cx="81" cy="43" rx="6" ry="11" transform="rotate(-20 81 43)" fill="#FFFFFF" fillOpacity="0.38" />

            <ellipse cx="68" cy="76" rx="27" ry="34" fill="#FCEEF2" stroke="#F5D5DF" strokeWidth="1.5" />
            <ellipse cx="59" cy="64" rx="6" ry="11" transform="rotate(-20 59 64)" fill="#FFFFFF" fillOpacity="0.55" />
          </motion.svg>
        </motion.div>
      </div>

      {/* Layer 4: Twinkling Sparkles & Gentle Falling Confetti */}
      <div className="decor-layer--sparkles">
        {SPARKLES.map((s) => (
          <motion.svg
            key={s.id}
            viewBox="0 0 24 24"
            className="decor-sparkle"
            style={{ left: s.left, top: s.top, width: s.size, height: s.size }}
            fill="currentColor"
            animate={
              shouldReduceMotion
                ? { opacity: 0.75 }
                : { opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 2.4, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
          </motion.svg>
        ))}

        {!shouldReduceMotion &&
          CONFETTI_PIECES.map((c) => (
            <motion.span
              key={c.id}
              className="decor-confetti-piece"
              style={{
                left: c.left,
                width: c.w,
                height: c.h,
                backgroundColor: c.color,
              }}
              animate={{
                y: ['0vh', '105vh'],
                x: [0, 14, -10, 8],
                rotate: [0, 160, 320],
                opacity: [0, 0.9, 0.85, 0],
              }}
              transition={{
                duration: c.dur,
                delay: c.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
      </div>
    </div>
  );
}
