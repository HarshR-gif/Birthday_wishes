import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useAnimate, useMotionValue, useReducedMotion } from 'framer-motion';
import {
  AMBIENT_PARTICLES,
  HEART_IDLE_ANIMATE,
  HEART_IDLE_TRANSITION,
  runBowReleaseSequence,
} from '@/animations/introHeartMotion';
import { MOTION_EASE } from '@/animations/motionTokens';
import './IntroHeartScene.css';

/**
 * Phase 3 — Intro Scene: Heart & Orbiting Bow/Arrow.
 * - Bow & arrow follow the pointer around the screen, always pointing at the heart.
 * - Pressing stretches the bowstring & pulls the arrow back.
 * - Releasing keeps the bow constant and launches ONLY the arrow into the heart.
 */
export function IntroHeartScene({ onComplete }) {
  const shouldReduceMotion = useReducedMotion();
  const [scope, animate] = useAnimate();

  const heartRef = useRef(null);
  const bowWrapRef = useRef(null);
  const arrowWrapRef = useRef(null);
  const circleRef = useRef(null);
  const overlayRef = useRef(null);
  const promptRef = useRef(null);

  const hasTriggeredRef = useRef(false);
  const pressTimeRef = useRef(0);
  const quickReleaseTimerRef = useRef(null);

  const [phase, setPhase] = useState('idle'); // 'idle' | 'pulling' | 'transitioning' | 'complete'
  const [aimReady, setAimReady] = useState(false);
  const [circleOrigin, setCircleOrigin] = useState({ x: 0, y: 0 });

  const aimX = useMotionValue(0);
  const aimY = useMotionValue(0);
  const aimAngle = useMotionValue(-42);

  const getHeartCenter = useCallback(() => {
    const el = heartRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }, []);

  // Compute orbiting bow position & angle pointing directly at the heart
  const updateAimFromPointer = useCallback(
    (clientX, clientY) => {
      if (hasTriggeredRef.current) return;
      const hc = getHeartCenter();
      if (!hc) return;

      const rawDx = hc.x - clientX;
      const rawDy = hc.y - clientY;
      const dist = Math.hypot(rawDx, rawDy);
      const minOrbit = 96;

      let posX = clientX;
      let posY = clientY;

      if (dist < minOrbit) {
        const angle = dist > 0.5 ? Math.atan2(rawDy, rawDx) : (-135 * Math.PI) / 180;
        posX = hc.x - Math.cos(angle) * minOrbit;
        posY = hc.y - Math.sin(angle) * minOrbit;
      }

      const angleDeg =
        (Math.atan2(hc.y - posY, hc.x - posX) * 180) / Math.PI;

      aimX.set(posX);
      aimY.set(posY);
      aimAngle.set(angleDeg);
      if (!aimReady) setAimReady(true);
    },
    [aimAngle, aimReady, aimX, aimY, getHeartCenter]
  );

  // Initial resting position (bottom-left of the heart) before pointer moves
  useEffect(() => {
    const setInitial = () => {
      if (hasTriggeredRef.current) return;
      const hc = getHeartCenter();
      if (!hc) return;
      const offsetX = Math.min(165, window.innerWidth * 0.28);
      const offsetY = Math.min(140, window.innerHeight * 0.22);
      setAimReady((prev) => {
        if (prev) return prev;
        aimX.set(hc.x - offsetX);
        aimY.set(hc.y + offsetY);
        aimAngle.set((Math.atan2(-offsetY, offsetX) * 180) / Math.PI);
        return true;
      });
    };

    const frame = requestAnimationFrame(setInitial);
    window.addEventListener('resize', setInitial);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', setInitial);
      if (quickReleaseTimerRef.current) {
        clearTimeout(quickReleaseTimerRef.current);
      }
    };
  }, [aimAngle, aimX, aimY, getHeartCenter]);

  const fireArrow = useCallback(() => {
    if (hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;
    setPhase('transitioning');

    const hc = getHeartCenter();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const dropDistance = Math.min(160, Math.max(76, vh * 0.22));

    const originX = hc ? hc.x : vw / 2;
    const originY = (hc ? hc.y : vh / 2) + dropDistance;
    setCircleOrigin({ x: originX, y: originY });

    const maxCornerDist = Math.max(
      Math.hypot(originX, originY),
      Math.hypot(vw - originX, originY),
      Math.hypot(originX, vh - originY),
      Math.hypot(vw - originX, vh - originY)
    );
    const expandScale = (maxCornerDist / 16) * 1.15;

    // Fade the constant bow out gently after the arrow separates
    if (bowWrapRef.current) {
      animate(
        bowWrapRef.current,
        { opacity: 0 },
        { duration: 0.35, delay: 0.15, ease: MOTION_EASE.soft }
      );
    }

    requestAnimationFrame(() => {
      runBowReleaseSequence({
        animate,
        arrowEl: arrowWrapRef.current,
        heartEl: heartRef.current,
        circleEl: circleRef.current,
        overlayEl: overlayRef.current,
        promptEl: promptRef.current,
        flightX: hc ? hc.x : vw / 2,
        flightY: hc ? hc.y : vh / 2,
        angleDeg: aimAngle.get(),
        dropDistance,
        expandScale,
        reducedMotion: Boolean(shouldReduceMotion),
        onComplete: () => {
          setPhase('complete');
          onComplete?.();
        },
      });
    });
  }, [aimAngle, animate, getHeartCenter, onComplete, shouldReduceMotion]);

  const handlePressStart = (e) => {
    if (hasTriggeredRef.current || phase === 'pulling') return;
    if (e.touches && e.touches.length > 0) {
      updateAimFromPointer(e.touches[0].clientX, e.touches[0].clientY);
    } else if (typeof e.clientX === 'number') {
      updateAimFromPointer(e.clientX, e.clientY);
    }
    pressTimeRef.current = Date.now();
    setPhase('pulling');
  };

  const handlePressRelease = useCallback(() => {
    if (hasTriggeredRef.current || phase !== 'pulling') return;

    const elapsed = Date.now() - pressTimeRef.current;
    const minPullMs = shouldReduceMotion ? 0 : 120;

    if (elapsed < minPullMs) {
      quickReleaseTimerRef.current = setTimeout(() => {
        fireArrow();
      }, minPullMs - elapsed);
    } else {
      fireArrow();
    }
  }, [fireArrow, phase, shouldReduceMotion]);

  useEffect(() => {
    if (phase !== 'pulling') return undefined;
    const onWinUp = () => handlePressRelease();
    window.addEventListener('pointerup', onWinUp);
    window.addEventListener('touchend', onWinUp);
    return () => {
      window.removeEventListener('pointerup', onWinUp);
      window.removeEventListener('touchend', onWinUp);
    };
  }, [handlePressRelease, phase]);

  const isPulling = phase === 'pulling';
  const isTransitioning = phase === 'transitioning' || phase === 'complete';

  // Dynamic bowstring path in 425x516 viewBox:
  // Top tip: (212, 68), Bottom tip: (212, 444), Nock point pulls back from x=92 to x=36!
  const nockX = isPulling ? 36 : 92;
  const stringPath = `M 212 68 L ${nockX} 258 L 212 444`;

  return (
    <div
      ref={scope}
      className={`intro-scene ${!isTransitioning ? 'intro-scene--active' : ''}`}
      onPointerMove={(e) => updateAimFromPointer(e.clientX, e.clientY)}
      onPointerDown={handlePressStart}
      onPointerUp={handlePressRelease}
      onTouchStart={handlePressStart}
      onTouchMove={(e) => {
        if (e.touches && e.touches.length > 0) {
          updateAimFromPointer(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onTouchEnd={handlePressRelease}
    >
      {/* Ambient floating particles */}
      {!shouldReduceMotion && (
        <div className="intro-particles" aria-hidden="true">
          {AMBIENT_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              className="intro-particle"
              style={{
                left: p.x,
                top: p.y,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -14, 0],
                opacity: [0.35, 0.7, 0.35],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}

      {/* Centre Heart & Prompt */}
      <div className="intro-stage">
        <div className="intro-heart-anchor">
          <motion.div
            ref={heartRef}
            className="intro-heart-wrap"
            animate={
              !isTransitioning && !shouldReduceMotion
                ? HEART_IDLE_ANIMATE
                : undefined
            }
            transition={
              !isTransitioning && !shouldReduceMotion
                ? HEART_IDLE_TRANSITION
                : undefined
            }
          >
            <img
              src="/assets/decorations/heart.png"
              alt="Sparkling pink heart"
              className="intro-heart-img"
              draggable={false}
            />
          </motion.div>
        </div>

        <p ref={promptRef} className="intro-prompt">
          Aim, hold &amp; release to shoot the heart ❤️
        </p>
      </div>

      {/* Layer A: Constant Wooden Bow + Dynamic Stretching String */}
      {aimReady && phase !== 'complete' && (
        <motion.div
          ref={bowWrapRef}
          className="intro-weapon-box intro-bow-layer"
          aria-hidden="true"
          style={{
            x: aimX,
            y: aimY,
            rotate: aimAngle,
          }}
          animate={
            isPulling
              ? { scaleX: 0.95, scaleY: 1.03 }
              : { scaleX: 1, scaleY: 1 }
          }
          transition={{ duration: 0.16, ease: MOTION_EASE.out }}
        >
          <svg
            viewBox="0 0 425 516"
            className="intro-string-svg"
            fill="none"
          >
            <motion.path
              d={stringPath}
              stroke="#2F2327"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{ d: stringPath }}
              transition={{ duration: isPulling ? 0.16 : 0.12, ease: MOTION_EASE.out }}
            />
          </svg>
          <img
            src="/assets/decorations/bow-only.png"
            alt=""
            className="intro-weapon-img"
            draggable={false}
          />
        </motion.div>
      )}

      {/* Layer B: Arrow (pulls back with string, then separates & flies to heart) */}
      {aimReady && phase !== 'complete' && (
        <motion.div
          ref={arrowWrapRef}
          className="intro-weapon-box intro-arrow-layer"
          aria-hidden="true"
          style={{
            x: aimX,
            y: aimY,
            rotate: aimAngle,
          }}
        >
          <motion.img
            src="/assets/decorations/arrow-only.png"
            alt=""
            className="intro-weapon-img"
            draggable={false}
            animate={isPulling ? { x: '-14%' } : { x: '0%' }}
            transition={{ duration: isPulling ? 0.16 : 0.1, ease: MOTION_EASE.out }}
          />
        </motion.div>
      )}

      {/* Expanding baby pink circle */}
      <div
        ref={circleRef}
        className="intro-morph-circle"
        aria-hidden="true"
        style={{
          left: circleOrigin.x,
          top: circleOrigin.y,
        }}
      />

      {/* Full-screen light baby pink gradient */}
      <div ref={overlayRef} className="intro-pink-overlay" aria-hidden="true" />
    </div>
  );
}
