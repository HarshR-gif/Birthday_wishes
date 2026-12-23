import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from '@/animations/motionTokens';

/**
 * Lightweight typewriter text component.
 * Uses Array.from() so multi-byte emoji characters never split.
 * Renders a single text slice instead of hundreds of animated DOM nodes.
 */
export function TypewriterText({
  text,
  charDelay = 0.036,
  className = '',
  onTypingComplete,
}) {
  const shouldReduceMotion = useReducedMotion();
  const characters = useMemo(() => Array.from(text), [text]);
  const [visibleCount, setVisibleCount] = useState(
    shouldReduceMotion ? characters.length : 0
  );
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onTypingComplete);

  useEffect(() => {
    onCompleteRef.current = onTypingComplete;
  }, [onTypingComplete]);

  useEffect(() => {
    completedRef.current = false;

    if (shouldReduceMotion) {
      setVisibleCount(characters.length);
      const timer = setTimeout(() => {
        if (!completedRef.current) {
          completedRef.current = true;
          onCompleteRef.current?.();
        }
      }, 280);
      return () => clearTimeout(timer);
    }

    setVisibleCount(0);
    const delayMs = Math.max(16, Math.round(charDelay * 1000));
    const startTime = performance.now();
    let rafId = null;
    let doneTimer = null;

    const tick = (now) => {
      const elapsed = now - startTime;
      const nextCount = Math.min(
        characters.length,
        Math.floor(elapsed / delayMs) + 1
      );
      setVisibleCount((prev) => (prev === nextCount ? prev : nextCount));

      if (nextCount < characters.length) {
        rafId = requestAnimationFrame(tick);
      } else {
        doneTimer = setTimeout(() => {
          if (!completedRef.current) {
            completedRef.current = true;
            onCompleteRef.current?.();
          }
        }, 140);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (doneTimer !== null) clearTimeout(doneTimer);
    };
  }, [characters.length, charDelay, shouldReduceMotion, text]);

  if (shouldReduceMotion) {
    return (
      <motion.span
        className={className}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: MOTION_EASE.soft }}
      >
        {text}
      </motion.span>
    );
  }

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{characters.slice(0, visibleCount).join('')}</span>
    </span>
  );
}
