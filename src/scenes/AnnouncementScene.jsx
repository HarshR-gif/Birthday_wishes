import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useAnimate,
  useReducedMotion,
} from 'framer-motion';
import { CuteCat, TypewriterText } from '@/components';
import { MOTION_EASE } from '@/animations/motionTokens';
import {
  ANNOUNCEMENT_MESSAGES,
  NO_RETRY_MESSAGES,
} from '@/data/announcementMessages';
import './AnnouncementScene.css';

const AMBIENT_HEARTS = [
  { id: 1, left: '12%', bottom: '18%', size: 28, delay: 0, dur: 6.4 },
  { id: 2, left: '24%', bottom: '68%', size: 22, delay: 1.2, dur: 7.2 },
  { id: 3, left: '84%', bottom: '24%', size: 32, delay: 0.6, dur: 6.8 },
  { id: 4, left: '76%', bottom: '72%', size: 24, delay: 1.8, dur: 7.5 },
  { id: 5, left: '16%', bottom: '45%', size: 22, delay: 2.4, dur: 6.9 },
  { id: 6, left: '88%', bottom: '54%', size: 26, delay: 1.0, dur: 7.1 },
  { id: 7, left: '50%', bottom: '12%', size: 24, delay: 1.5, dur: 6.6 },
];

/**
 * Phase 4 — Birthday Announcement, Arched Question, Cute Cat & YES/NO.
 * 1. Types out the first two birthday messages sequentially.
 * 2. Displays "Are you ready to be showered with love?" in a semi-circle arc
 *    above the animated mochi cat and matching YES ❤️ / NO 🥺 pill buttons.
 * 3. YES -> cat gives flying kisses, then transitions to Phase 5.
 * 4. NO -> cat cries smoothly and cycles through the 3 retry lines.
 */
export function AnnouncementScene({ onAccept }) {
  const shouldReduceMotion = useReducedMotion();
  const [noBtnScope, animateNoBtn] = useAnimate();

  const [messageIndex, setMessageIndex] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [noCount, setNoCount] = useState(0);

  const pauseTimerRef = useRef(null);
  const acceptTimerRef = useRef(null);

  const currentMessage = ANNOUNCEMENT_MESSAGES[messageIndex];
  const isQuestionStep = messageIndex === ANNOUNCEMENT_MESSAGES.length - 1;

  useEffect(() => {
    return () => {
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
      if (acceptTimerRef.current) clearTimeout(acceptTimerRef.current);
    };
  }, []);

  const handleTypingComplete = useCallback(() => {
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);

    if (!isQuestionStep) {
      pauseTimerRef.current = setTimeout(() => {
        setMessageIndex((prev) => prev + 1);
      }, currentMessage.pauseMs);
    }
  }, [currentMessage.pauseMs, isQuestionStep]);

  const handleYesClick = () => {
    if (accepted) return;
    setAccepted(true);
    acceptTimerRef.current = setTimeout(
      () => {
        onAccept?.();
      },
      shouldReduceMotion ? 450 : 1450
    );
  };

  const handleNoClick = () => {
    if (accepted) return;
    setNoCount((prev) => prev + 1);
    if (!shouldReduceMotion && noBtnScope.current) {
      animateNoBtn(
        noBtnScope.current,
        {
          rotate: [0, -6, 6, -4, 3, 0],
          y: [0, -4, 0],
        },
        { duration: 0.36, ease: MOTION_EASE.spring }
      );
    }
  };

  const catMood = accepted ? 'kiss' : noCount > 0 ? 'cry' : 'idle';
  const retryText =
    !accepted && noCount > 0
      ? NO_RETRY_MESSAGES[(noCount - 1) % NO_RETRY_MESSAGES.length]
      : null;

  return (
    <motion.section
      className="announcement-scene"
      aria-live="polite"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: MOTION_EASE.soft }}
    >
      {!shouldReduceMotion && (
        <div className="announcement-hearts" aria-hidden="true">
          {AMBIENT_HEARTS.map((h) => (
            <motion.svg
              key={h.id}
              viewBox="0 0 24 24"
              className="announcement-bg-heart"
              style={{
                left: h.left,
                bottom: h.bottom,
                width: h.size,
                height: h.size,
              }}
              fill="currentColor"
              animate={{
                y: [0, -24, 0],
                opacity: [0.16, 0.36, 0.16],
                scale: [0.95, 1.06, 0.95],
              }}
              transition={{
                duration: h.dur,
                delay: h.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </motion.svg>
          ))}
        </div>
      )}

      <div className="announcement-card">
        {!isQuestionStep ? (
          <div className="announcement-message-wrap">
            <AnimatePresence mode="wait">
              <motion.h1
                key={currentMessage.id}
                className="announcement-message"
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
                transition={{ duration: 0.35, ease: MOTION_EASE.soft }}
              >
                <TypewriterText
                  text={currentMessage.text}
                  onTypingComplete={handleTypingComplete}
                />
              </motion.h1>
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            key="question-stage"
            className="stack"
            style={{ alignItems: 'center', width: '100%', gap: 'var(--space-3)' }}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: MOTION_EASE.out }}
          >
            {/* Semi-circle arched question */}
            <div className="announcement-arc-wrap">
              <svg
                viewBox="0 0 520 140"
                className="announcement-arc-svg"
                role="heading"
                aria-level={1}
                aria-label={currentMessage.text}
              >
                <defs>
                  <path
                    id="announcementArc"
                    d="M 30 132 A 240 165 0 0 1 490 132"
                  />
                </defs>
                <text className="announcement-arc-text">
                  <textPath
                    href="#announcementArc"
                    startOffset="50%"
                    textAnchor="middle"
                  >
                    {currentMessage.text}
                  </textPath>
                </text>
              </svg>
            </div>

            {/* Animated Cute Cat */}
            <CuteCat mood={catMood} />

            {/* Matching YES / NO Pill Buttons */}
            <div className="announcement-actions">
              <motion.button
                type="button"
                className="btn announcement-btn"
                onClick={handleYesClick}
                disabled={accepted}
                whileHover={
                  !accepted && !shouldReduceMotion ? { scale: 1.05 } : undefined
                }
                whileTap={
                  !accepted && !shouldReduceMotion ? { scale: 0.96 } : undefined
                }
                transition={{ duration: 0.18, ease: MOTION_EASE.out }}
              >
                YES ❤️
              </motion.button>

              <motion.button
                ref={noBtnScope}
                type="button"
                className="btn announcement-btn"
                onClick={handleNoClick}
                disabled={accepted}
                whileHover={
                  !accepted && !shouldReduceMotion ? { scale: 1.04 } : undefined
                }
                whileTap={
                  !accepted && !shouldReduceMotion ? { scale: 0.96 } : undefined
                }
                transition={{ duration: 0.18, ease: MOTION_EASE.out }}
              >
                NO 🥺
              </motion.button>
            </div>

            <div className="announcement-retry-slot">
              <AnimatePresence mode="wait">
                {retryText && (
                  <motion.p
                    key={`retry-${noCount}`}
                    className="announcement-retry-text"
                    initial={{
                      opacity: 0,
                      y: shouldReduceMotion ? 0 : 6,
                      scale: shouldReduceMotion ? 1 : 0.96,
                    }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -4 }}
                    transition={{ duration: 0.28, ease: MOTION_EASE.soft }}
                  >
                    {retryText}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}
