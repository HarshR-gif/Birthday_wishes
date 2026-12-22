import { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from '@/animations/motionTokens';

/**
 * Reusable Framer Motion typewriter text component.
 * Uses Array.from() so multi-byte emoji characters never split.
 * Calls `onTypingComplete` once all characters have appeared.
 */
export function TypewriterText({
  text,
  charDelay = 0.036,
  className = '',
  onTypingComplete,
}) {
  const shouldReduceMotion = useReducedMotion();
  const characters = useMemo(() => Array.from(text), [text]);

  useEffect(() => {
    if (!onTypingComplete) return undefined;

    const totalMs = shouldReduceMotion
      ? 280
      : Math.round(characters.length * charDelay * 1000 + 140);

    const timer = setTimeout(() => {
      onTypingComplete();
    }, totalMs);

    return () => clearTimeout(timer);
  }, [characters.length, charDelay, onTypingComplete, shouldReduceMotion, text]);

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
    <motion.span
      className={className}
      aria-label={text}
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={{
        hidden: { opacity: 1 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: charDelay,
          },
        },
        exit: {
          opacity: 0,
          y: -6,
          transition: { duration: 0.36, ease: MOTION_EASE.soft },
        },
      }}
    >
      {characters.map((char, index) => (
        <motion.span
          key={`${index}-${char}`}
          aria-hidden="true"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { duration: 0.06, ease: 'easeOut' },
            },
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}
