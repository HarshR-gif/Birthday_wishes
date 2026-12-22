import { motion, useReducedMotion } from 'framer-motion';
import { Container, Surface } from '@/components';
import { MOTION_EASE } from '@/animations/motionTokens';

/**
 * Clean placeholder destination after YES is chosen in Phase 4.
 * Will be replaced by Phase 5 in the next milestone.
 */
export function Phase5Placeholder() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      className="phase5-placeholder"
      initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: MOTION_EASE.soft }}
    >
      <Container size="sm">
        <Surface spacious className="stack stack--sm" style={{ alignItems: 'center' }}>
          <span className="eyebrow">Phase 5 · Placeholder</span>
          <h2 className="text-2xl">The surprise begins here</h2>
          <p className="text-muted text-sm">
            Ready for Phase 5 once you approve.
          </p>
        </Surface>
      </Container>
    </motion.section>
  );
}
