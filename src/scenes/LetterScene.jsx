import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { Button, TypewriterText } from '@/components';
import { MOTION_EASE } from '@/animations/motionTokens';
import { LETTER_CONTENT } from '@/data/letterContent';
import './LetterScene.css';

/**
 * Phase 10 — The Heartfelt Letter Scene.
 * 1. Intro: Couple holding letter + animated envelope with heart seal + CTA button.
 * 2. Opening: Envelope flap opens and letter slides out/unfolds.
 * 3. Reading: Soft handwritten-paper letter types out in Caveat, followed by Continue ❤️.
 */
export function LetterScene({ onContinue }) {
  const shouldReduceMotion = useReducedMotion();
  const [stage, setStage] = useState('intro'); // 'intro' | 'opening' | 'reading'
  const [typedStep, setTypedStep] = useState(0);
  const timerRef = useRef(null);

  const totalSteps = 1 + LETTER_CONTENT.paragraphs.length + 2; // salutation + paragraphs + closing + signature
  const letterComplete = typedStep >= totalSteps;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleOpenLetter = () => {
    if (stage !== 'intro') return;
    setStage('opening');
    timerRef.current = setTimeout(
      () => {
        setStage('reading');
      },
      shouldReduceMotion ? 300 : 1050
    );
  };

  const advanceLine = useCallback(() => {
    setTypedStep((prev) => Math.min(prev + 1, totalSteps));
  }, [totalSteps]);

  const isOpening = stage === 'opening';

  return (
    <motion.section
      className="letter-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: MOTION_EASE.soft }}
    >
      <div className="letter-stage">
        <AnimatePresence mode="wait">
          {stage !== 'reading' ? (
            <motion.div
              key="envelope-intro"
              className="stack stack--lg"
              style={{ alignItems: 'center', width: '100%' }}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -18, scale: 0.96 }}
              transition={{ duration: 0.5, ease: MOTION_EASE.soft }}
            >
              {/* Couple holding the letter illustration */}
              <motion.div
                className="letter-couple-wrap"
                animate={
                  shouldReduceMotion ? undefined : { y: [0, -5, 0] }
                }
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <img
                  src="/assets/characters/8-read-the-letter.png"
                  alt="Couple smiling warmly while holding a letter"
                  className="letter-couple-img"
                  draggable={false}
                />
              </motion.div>

              {/* Animated Envelope with Heart Seal */}
              <motion.div
                className="envelope-wrapper"
                onClick={handleOpenLetter}
                whileHover={
                  stage === 'intro' && !shouldReduceMotion
                    ? { y: -4, scale: 1.02 }
                    : undefined
                }
                transition={{ duration: 0.25, ease: MOTION_EASE.out }}
              >
                <div className="envelope-body">
                  {/* Peeking letter card when opening */}
                  <motion.div
                    style={{
                      position: 'absolute',
                      left: '8%',
                      right: '8%',
                      bottom: '10%',
                      height: '78%',
                      borderRadius: '0.65rem',
                      background: '#FFFDF9',
                      border: '1px solid rgba(217, 138, 166, 0.35)',
                      zIndex: 1,
                    }}
                    initial={{ y: 0 }}
                    animate={isOpening ? { y: -56 } : { y: 0 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.25,
                      ease: MOTION_EASE.out,
                    }}
                  />

                  <div className="envelope-fold-left" />
                  <div className="envelope-fold-right" />
                  <div className="envelope-fold-bottom" />

                  {/* Top Flap */}
                  <motion.div
                    className="envelope-flap"
                    initial={{ rotateX: 0 }}
                    animate={isOpening ? { rotateX: 180 } : { rotateX: 0 }}
                    transition={{ duration: 0.65, ease: MOTION_EASE.out }}
                  >
                    <svg
                      viewBox="0 0 320 120"
                      preserveAspectRatio="none"
                      className="envelope-flap-svg"
                    >
                      <polygon
                        points="0,0 320,0 160,115"
                        fill="#FCEEF2"
                        stroke="#D98AA6"
                        strokeOpacity="0.4"
                        strokeWidth="2"
                      />
                    </svg>
                  </motion.div>

                  {/* Heart Wax Seal */}
                  <motion.div
                    className="envelope-seal"
                    animate={
                      isOpening
                        ? { scale: 0, opacity: 0 }
                        : shouldReduceMotion
                          ? { scale: 1 }
                          : { scale: [1, 1.08, 1] }
                    }
                    transition={
                      isOpening
                        ? { duration: 0.25 }
                        : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                    }
                  >
                    <Heart size={18} fill="currentColor" aria-hidden="true" />
                  </motion.div>
                </div>
              </motion.div>

              <div className="letter-actions">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleOpenLetter}
                  disabled={stage !== 'intro'}
                >
                  A Little Something From My Heart 💌
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="letter-paper-view"
              className="stack stack--lg"
              style={{ alignItems: 'center', width: '100%' }}
            >
              {/* Unfolding Handwritten Paper */}
              <motion.article
                className="letter-paper"
                aria-label="Personal birthday letter"
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 44,
                  scaleY: shouldReduceMotion ? 1 : 0.72,
                }}
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                transition={{ duration: 0.75, ease: MOTION_EASE.out }}
              >
                <div className="letter-paper-decor" aria-hidden="true">
                  <Heart size={16} fill="currentColor" />
                  <Sparkles size={16} />
                  <Heart size={16} fill="currentColor" />
                </div>

                <div className="letter-content">
                  <p className="letter-salutation">
                    <TypewriterText
                      text={LETTER_CONTENT.salutation}
                      charDelay={0.03}
                      onTypingComplete={typedStep === 0 ? advanceLine : undefined}
                    />
                  </p>

                  {LETTER_CONTENT.paragraphs.map((para, idx) => {
                    const stepIndex = idx + 1;
                    if (typedStep < stepIndex) return null;
                    return (
                      <p key={idx}>
                        <TypewriterText
                          text={para}
                          charDelay={0.024}
                          onTypingComplete={
                            typedStep === stepIndex ? advanceLine : undefined
                          }
                        />
                      </p>
                    );
                  })}

                  {typedStep >= 1 + LETTER_CONTENT.paragraphs.length && (
                    <div className="letter-signature-block">
                      <p>
                        <TypewriterText
                          text={LETTER_CONTENT.closing}
                          charDelay={0.028}
                          onTypingComplete={
                            typedStep === 1 + LETTER_CONTENT.paragraphs.length
                              ? advanceLine
                              : undefined
                          }
                        />
                      </p>
                      {typedStep >= 2 + LETTER_CONTENT.paragraphs.length && (
                        <p className="letter-signature">
                          <TypewriterText
                            text={LETTER_CONTENT.signature}
                            charDelay={0.028}
                            onTypingComplete={
                              typedStep === 2 + LETTER_CONTENT.paragraphs.length
                                ? advanceLine
                                : undefined
                            }
                          />
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>

              <div className="letter-actions">
                <AnimatePresence>
                  {letterComplete && (
                    <motion.div
                      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, ease: MOTION_EASE.out }}
                    >
                      <Button variant="primary" size="lg" onClick={onContinue}>
                        Continue ❤️
                      </Button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
