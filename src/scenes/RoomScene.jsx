import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CakeSlice, Heart, Lightbulb, RotateCcw, Sparkles } from 'lucide-react';
import {
  BirthdayCake,
  CelebrationEffects,
  RoomDecorations,
  TypewriterText,
} from '@/components';
import { MOTION_EASE } from '@/animations/motionTokens';
import { WALK_BOB_ANIMATE, WALK_BOB_TRANSITION } from '@/animations/homeSceneMotion';
import { LETTER_CONTENT } from '@/data/letterContent';
import './RoomScene.css';

/**
 * Phase 6–10 — Framed Interior Room Scene.
 * Keeps the sofa & table framing continuous from "Make a Wish" through the letter
 * and final celebratory hug / replay loop.
 */
export function RoomScene({
  musicStarted = false,
  onStartMusic,
  onWishChime,
  onReplayWorld,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [lightsOn, setLightsOn] = useState(false);
  const [poseStep, setPoseStep] = useState('entering'); // 'entering' | 'hug'
  const [hasHuggedOnce, setHasHuggedOnce] = useState(false);
  const [isDecorated, setIsDecorated] = useState(false);

  // 'room' | 'walkingToTable' | 'pinkTransition' | 'atTable' | 'cuttingCake'
  // | 'feedingBoyToGirl' | 'feedingGirlToBoy' | 'celebrationHug'
  // | 'readLetterIntro' | 'readingLetter' | 'finalSofaHug'
  const [tableStage, setTableStage] = useState('room');
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);
  const [cutReady, setCutReady] = useState(false);
  const [feedDone, setFeedDone] = useState(false);

  // Letter typewriter state
  const [typedStep, setTypedStep] = useState(0);
  const totalLetterSteps = 1 + LETTER_CONTENT.paragraphs.length + 2;
  const letterComplete = typedStep >= totalLetterSteps;

  // Final repetitive hug transition between 4-sit-on-the-sofa & 7-hug-again-excitement
  const [finalHugStep, setFinalHugStep] = useState('hugging'); // 'sitting' | 'hugging'

  const timersRef = useRef([]);

  const clearScheduledTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  const scheduleTimeout = useCallback((fn, delayMs) => {
    const id = setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      fn();
    }, delayMs);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    return () => {
      clearScheduledTimers();
    };
  }, [clearScheduledTimers]);

  const playHugTransition = (delayMs) => {
    clearScheduledTimers();
    setPoseStep('entering');
    scheduleTimeout(() => {
      setPoseStep('hug');
      setHasHuggedOnce(true);
    }, delayMs);
  };

  const handleLightsOn = () => {
    if (lightsOn) return;
    setLightsOn(true);
    playHugTransition(shouldReduceMotion ? 900 : 2100);
  };

  const handleHugAgain = () => {
    if (poseStep !== 'hug' || tableStage !== 'room') return;
    playHugTransition(shouldReduceMotion ? 650 : 1400);
  };

  const handleMusicOn = () => {
    onStartMusic?.();
  };

  const handleDecorate = () => {
    setIsDecorated(true);
  };

  const handleGoToTable = () => {
    if (tableStage !== 'room') return;
    setTableStage('walkingToTable');
    clearScheduledTimers();
    scheduleTimeout(
      () => {
        setTableStage('pinkTransition');
        scheduleTimeout(
          () => {
            setTableStage('atTable');
          },
          shouldReduceMotion ? 250 : 550
        );
      },
      shouldReduceMotion ? 350 : 1650
    );
  };

  const handleMakeWish = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setWishMade(true);
    onWishChime?.();
  };

  const handleCutCake = () => {
    if (tableStage !== 'atTable') return;
    setTableStage('cuttingCake');
    setCutReady(false);
    clearScheduledTimers();
    scheduleTimeout(
      () => {
        setCutReady(true);
      },
      shouldReduceMotion ? 500 : 1550
    );
  };

  const handleFeedEachOther = () => {
    if (tableStage !== 'cuttingCake') return;
    setTableStage('feedingBoyToGirl');
    setFeedDone(false);
    clearScheduledTimers();
    scheduleTimeout(
      () => {
        setTableStage('feedingGirlToBoy');
        scheduleTimeout(
          () => {
            setFeedDone(true);
          },
          shouldReduceMotion ? 500 : 1700
        );
      },
      shouldReduceMotion ? 700 : 2200
    );
  };

  const handleCelebrationHug = () => {
    setTableStage('celebrationHug');
  };

  const handleGoToLetterIntro = () => {
    setTableStage('readLetterIntro');
  };

  const handleOpenHeartLetter = () => {
    setTypedStep(0);
    setTableStage('readingLetter');
  };

  const advanceLetterLine = useCallback(() => {
    setTypedStep((prev) => Math.min(prev + 1, totalLetterSteps));
  }, [totalLetterSteps]);

  const handleLetterContinue = () => {
    setFinalHugStep('hugging');
    setTableStage('finalSofaHug');
  };

  const handleFinalHugAgain = () => {
    if (finalHugStep !== 'hugging') return;
    clearScheduledTimers();
    setFinalHugStep('sitting');
    scheduleTimeout(
      () => {
        setFinalHugStep('hugging');
      },
      shouldReduceMotion ? 550 : 1200
    );
  };

  const isWalkingToTable = tableStage === 'walkingToTable';
  const isPinkTransition = tableStage === 'pinkTransition';
  const isAtTable = tableStage === 'atTable';
  const isCuttingCake = tableStage === 'cuttingCake';
  const isFeeding =
    tableStage === 'feedingBoyToGirl' || tableStage === 'feedingGirlToBoy';
  const isCelebrationHug = tableStage === 'celebrationHug';
  const isReadLetterIntro = tableStage === 'readLetterIntro';
  const isReadingLetter = tableStage === 'readingLetter';
  const isFinalSofaHug = tableStage === 'finalSofaHug';

  const showSofaBackdrop =
    isPinkTransition ||
    isAtTable ||
    isCuttingCake ||
    isFeeding ||
    isCelebrationHug ||
    isReadLetterIntro ||
    isReadingLetter ||
    isFinalSofaHug;

  const showSitPoseInFinalHug = isFinalSofaHug && finalHugStep === 'sitting';

  return (
    <motion.section
      className="room-viewport"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: MOTION_EASE.soft }}
    >
      <div
        className={`room-stage ${lightsOn ? 'room-stage--lit' : ''}`}
        role="region"
        aria-label="Cosy living room interior"
      >
        {/* Layer 1: Room Backdrop */}
        <div className="room-layer--backdrop">
          {!showSofaBackdrop ? (
            <img
              src="/assets/backgrounds/room-interior.jpg"
              alt="Cosy pastel living room"
              className="room-backdrop-img"
              decoding="async"
              draggable={false}
            />
          ) : tableStage === 'feedingGirlToBoy' ? (
            <motion.img
              key="bg-girl-feeds-boy"
              src="/assets/characters/6a-girl-feeds-boy.jpg"
              alt="Girl feeding boy a piece of birthday cake"
              className="room-backdrop-img"
              decoding="async"
              draggable={false}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, ease: MOTION_EASE.soft }}
            />
          ) : showSitPoseInFinalHug || (isAtTable && !wishMade) || isPinkTransition ? (
            <motion.img
              key="bg-sit-sofa"
              src="/assets/characters/4-sit-on-the-sofa.png"
              alt="Couple sitting happily together on the sofa behind the table"
              className="room-backdrop-img"
              decoding="async"
              draggable={false}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, ease: MOTION_EASE.soft }}
            />
          ) : (
            <img
              key="bg-sofa-empty"
              src="/assets/backgrounds/sofa-table-bg.jpg"
              alt="Cosy pastel sofa and wooden table"
              className="room-backdrop-img"
              decoding="async"
              draggable={false}
            />
          )}
        </div>

        {/* Layer 2: Birthday Decorations (room intro view) */}
        {lightsOn && isDecorated && !showSofaBackdrop && <RoomDecorations />}

        {/* Layer 3: Room Character Layers */}
        {lightsOn && tableStage === 'room' && (
          <div className="room-layer--foreground-couple">
            <AnimatePresence mode="wait">
              {poseStep === 'entering' && (
                <motion.img
                  key="pose-entering"
                  src="/assets/characters/1-entering-the-house.png"
                  alt="Couple entering the house together"
                  className="room-foreground-img"
                  draggable={false}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.98 }}
                  transition={{ duration: 0.6, ease: MOTION_EASE.soft }}
                />
              )}

              {poseStep === 'hug' && (
                <motion.img
                  key="pose-hug"
                  src="/assets/characters/2-we-hug.png"
                  alt="Couple hugging warmly inside the house"
                  className="room-foreground-img"
                  draggable={false}
                  initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: MOTION_EASE.soft }}
                />
              )}
            </AnimatePresence>
          </div>
        )}

        {isWalkingToTable && (
          <motion.div
            className="room-layer--walk-back"
            initial={{ bottom: '-4%', x: '-50%', scale: 1, opacity: 0 }}
            animate={{
              bottom: shouldReduceMotion ? '14%' : '16%',
              x: '-50%',
              scale: 0.56,
              opacity: [0, 1, 1, 0.85],
            }}
            transition={{
              duration: shouldReduceMotion ? 0.35 : 1.65,
              ease: MOTION_EASE.soft,
            }}
          >
            <motion.img
              src="/assets/characters/3a-walk-back.png"
              alt="Couple walking toward the sofa and table"
              className="room-foreground-img"
              decoding="async"
              draggable={false}
              animate={shouldReduceMotion ? undefined : WALK_BOB_ANIMATE}
              transition={shouldReduceMotion ? undefined : WALK_BOB_TRANSITION}
            />
          </motion.div>
        )}

        {/* Baby-pink smooth veil between walking to table and sitting on sofa */}
        <AnimatePresence>
          {isPinkTransition && (
            <motion.div
              className="room-layer--pink-veil"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: MOTION_EASE.soft }}
            />
          )}
        </AnimatePresence>

        {/* Seated Candle Blow Pose (4a-candle-blow.png aligned on the sofa) */}
        {isAtTable && wishMade && (
          <div className="room-layer--table-couple room-layer--table-couple--seated">
            <motion.img
              key="pose-candle-blow"
              src="/assets/characters/4a-candle-blow.png"
              alt="Couple blowing out the birthday candles"
              className="room-foreground-img"
              decoding="async"
              draggable={false}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, ease: MOTION_EASE.soft }}
            />
          </div>
        )}

        {/* Phase 8 Cake on Table */}
        {isAtTable && (
          <BirthdayCake lit={candlesLit} showCelebration={wishMade} />
        )}

        {/* Sofa & Table Aligned Poses (Phase 9 & 10) */}
        {(isCuttingCake ||
          tableStage === 'feedingBoyToGirl' ||
          isCelebrationHug ||
          isReadLetterIntro ||
          (isFinalSofaHug && finalHugStep === 'hugging')) && (
          <div className="room-layer--table-couple">
            {isCuttingCake && (
              <motion.img
                key="pose-cut-cake"
                src="/assets/characters/5-cut-the-cake.png"
                alt="Couple cutting the birthday cake together"
                className="room-foreground-img"
                decoding="async"
                draggable={false}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 1, y: [0, 3, 0], rotate: [0, -1, 1, 0] }
                }
                transition={{ duration: 1.0, ease: MOTION_EASE.soft }}
              />
            )}

            {tableStage === 'feedingBoyToGirl' && (
              <motion.img
                key="pose-feed-1"
                src="/assets/characters/6-feed-each-other.png"
                alt="Boy feeding girl a piece of birthday cake"
                className="room-foreground-img"
                decoding="async"
                draggable={false}
                initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: MOTION_EASE.soft }}
              />
            )}

            {(isCelebrationHug || (isFinalSofaHug && finalHugStep === 'hugging')) && (
              <motion.img
                key="pose-hug-excited"
                src="/assets/characters/7-hug-again-excitement.png"
                alt="Couple sharing an excited, loving birthday hug"
                className="room-foreground-img"
                decoding="async"
                draggable={false}
                initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.94 }}
                animate={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 1, scale: [0.95, 1.04, 1] }
                }
                transition={{ duration: 0.65, ease: MOTION_EASE.out }}
              />
            )}

            {isReadLetterIntro && (
              <motion.img
                key="pose-read-letter"
                src="/assets/characters/8-read-the-letter.png"
                alt="Couple smiling warmly while holding a letter"
                className="room-foreground-img"
                decoding="async"
                draggable={false}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: MOTION_EASE.soft }}
              />
            )}
          </div>
        )}

        {/* Phase 9 & Final Hug Celebration Layers */}
        {isCuttingCake && <CelebrationEffects mode="slices" />}
        {isFeeding && <CelebrationEffects mode="hearts" />}
        {(isCelebrationHug || (isFinalSofaHug && finalHugStep === 'hugging')) && (
          <CelebrationEffects mode="hug" />
        )}

        {/* Handwritten Paper Letter Overlay (over the same sofa scene) */}
        <AnimatePresence>
          {isReadingLetter && (
            <motion.div
              className="room-letter-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: MOTION_EASE.soft }}
            >
              <motion.article
                className="room-letter-paper"
                aria-label="Personal birthday letter"
                initial={{
                  opacity: 0,
                  y: shouldReduceMotion ? 0 : 32,
                  scaleY: shouldReduceMotion ? 1 : 0.8,
                }}
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                transition={{ duration: 0.65, ease: MOTION_EASE.out }}
              >
                <div className="room-letter-decor" aria-hidden="true">
                  <Heart size={15} fill="currentColor" />
                  <Sparkles size={15} />
                  <Heart size={15} fill="currentColor" />
                </div>

                <div className="room-letter-content">
                  <p className="room-letter-salutation">
                    <TypewriterText
                      text={LETTER_CONTENT.salutation}
                      charDelay={0.028}
                      onTypingComplete={
                        typedStep === 0 ? advanceLetterLine : undefined
                      }
                    />
                  </p>

                  {LETTER_CONTENT.paragraphs.map((para, idx) => {
                    const stepIndex = idx + 1;
                    if (typedStep < stepIndex) return null;
                    return (
                      <p key={idx}>
                        <TypewriterText
                          text={para}
                          charDelay={0.02}
                          onTypingComplete={
                            typedStep === stepIndex ? advanceLetterLine : undefined
                          }
                        />
                      </p>
                    );
                  })}

                  {typedStep >= 1 + LETTER_CONTENT.paragraphs.length && (
                    <div className="room-letter-signature-block">
                      <p>
                        <TypewriterText
                          text={LETTER_CONTENT.closing}
                          charDelay={0.024}
                          onTypingComplete={
                            typedStep === 1 + LETTER_CONTENT.paragraphs.length
                              ? advanceLetterLine
                              : undefined
                          }
                        />
                      </p>
                      {typedStep >= 2 + LETTER_CONTENT.paragraphs.length && (
                        <p className="room-letter-signature">
                          <TypewriterText
                            text={LETTER_CONTENT.signature}
                            charDelay={0.024}
                            onTypingComplete={
                              typedStep === 2 + LETTER_CONTENT.paragraphs.length
                                ? advanceLetterLine
                                : undefined
                            }
                          />
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>

              {letterComplete && (
                <motion.button
                  type="button"
                  className="room-pill-btn"
                  onClick={handleLetterContinue}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: MOTION_EASE.out }}
                >
                  <span>Continue ❤️</span>
                </motion.button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cute expression caption during feeding */}
        <AnimatePresence mode="wait">
          {tableStage === 'feedingBoyToGirl' && (
            <motion.p
              key="cap-feed-1"
              className="room-feed-caption"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: MOTION_EASE.soft }}
            >
              Open wide, Majhi Mauu! 🍰❤️
            </motion.p>
          )}
          {tableStage === 'feedingGirlToBoy' && (
            <motion.p
              key="cap-feed-2"
              className="room-feed-caption"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: MOTION_EASE.soft }}
            >
              Now your turn!! 🥰🍰
            </motion.p>
          )}
        </AnimatePresence>

        {/* Layer 4: Complete Black Overlay before Lights On */}
        <div
          className={`room-layer--black ${lightsOn ? 'room-layer--black--off' : ''}`}
          aria-hidden="true"
        />

        {/* Layer 5: Warm Illuminated Glow */}
        <div
          className={`room-layer--warm-glow ${lightsOn ? 'room-layer--warm-glow--on' : ''}`}
          aria-hidden="true"
        />

        {/* Bottom Pill Actions */}
        <div className="room-bottom-bar">
          <AnimatePresence mode="wait">
            {!lightsOn && (
              <motion.button
                key="lights-on-btn"
                type="button"
                className="room-pill-btn"
                onClick={handleLightsOn}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
                transition={{ duration: 0.32, ease: MOTION_EASE.soft }}
              >
                <Lightbulb size={18} aria-hidden="true" />
                <span>Lights On</span>
              </motion.button>
            )}
          </AnimatePresence>

          {lightsOn && hasHuggedOnce && tableStage === 'room' && (
            <motion.div
              className="cluster cluster--center"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: MOTION_EASE.soft }}
            >
              <button
                type="button"
                className="room-pill-btn room-pill-btn--secondary"
                onClick={handleHugAgain}
                disabled={poseStep !== 'hug'}
              >
                <Heart size={16} aria-hidden="true" />
                <span>Hug Again</span>
              </button>

              {!musicStarted && (
                <button
                  type="button"
                  className="room-pill-btn"
                  onClick={handleMusicOn}
                >
                  <span>Music On 🎵</span>
                </button>
              )}

              {musicStarted && !isDecorated && (
                <motion.button
                  type="button"
                  className="room-pill-btn"
                  onClick={handleDecorate}
                  initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, ease: MOTION_EASE.out }}
                >
                  <span>Decorate Our Home 🎀</span>
                </motion.button>
              )}

              {isDecorated && (
                <motion.button
                  type="button"
                  className="room-pill-btn"
                  onClick={handleGoToTable}
                  initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, ease: MOTION_EASE.out }}
                >
                  <span>Let&apos;s Go to the Table, Mauu!</span>
                </motion.button>
              )}
            </motion.div>
          )}

          {isAtTable && candlesLit && (
            <motion.button
              key="make-wish-btn"
              type="button"
              className="room-pill-btn"
              onClick={handleMakeWish}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
              transition={{ duration: 0.35, ease: MOTION_EASE.out }}
            >
              <Sparkles size={17} aria-hidden="true" />
              <span>Make a Wish, Mauu! ✨</span>
            </motion.button>
          )}

          {isAtTable && wishMade && (
            <motion.button
              key="cut-cake-btn"
              type="button"
              className="room-pill-btn"
              onClick={handleCutCake}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
              transition={{ duration: 0.4, delay: 0.55, ease: MOTION_EASE.out }}
            >
              <CakeSlice size={17} aria-hidden="true" />
              <span>Let&apos;s Cut Your Cake! ❤️</span>
            </motion.button>
          )}

          {isCuttingCake && cutReady && (
            <motion.button
              key="feed-btn"
              type="button"
              className="room-pill-btn"
              onClick={handleFeedEachOther}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: MOTION_EASE.out }}
            >
              <span>Let Me Feed You, Majhi Mauu! 🥺</span>
            </motion.button>
          )}

          {tableStage === 'feedingGirlToBoy' && feedDone && (
            <motion.button
              key="one-more-hug-btn"
              type="button"
              className="room-pill-btn"
              onClick={handleCelebrationHug}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: MOTION_EASE.out }}
            >
              <Heart size={16} aria-hidden="true" />
              <span>One More Hug! ❤️</span>
            </motion.button>
          )}

          {isCelebrationHug && (
            <motion.button
              key="to-letter-btn"
              type="button"
              className="room-pill-btn"
              onClick={handleGoToLetterIntro}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 1.2, ease: MOTION_EASE.out }}
            >
              <span>Continue ❤️</span>
            </motion.button>
          )}

          {isReadLetterIntro && (
            <motion.button
              key="open-heart-letter-btn"
              type="button"
              className="room-pill-btn"
              onClick={handleOpenHeartLetter}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: MOTION_EASE.out }}
            >
              <span>A Little Something From My Heart 💌</span>
            </motion.button>
          )}

          {isFinalSofaHug && (
            <motion.div
              className="cluster cluster--center"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: MOTION_EASE.out }}
            >
              <button
                type="button"
                className="room-pill-btn room-pill-btn--secondary"
                onClick={handleFinalHugAgain}
                disabled={finalHugStep !== 'hugging'}
              >
                <Heart size={16} aria-hidden="true" />
                <span>Hug Again</span>
              </button>

              <button
                type="button"
                className="room-pill-btn"
                onClick={onReplayWorld}
              >
                <RotateCcw size={16} aria-hidden="true" />
                <span>Replay the World Again !!</span>
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
