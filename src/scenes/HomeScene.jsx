import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { DoorOpen } from 'lucide-react';
import { HouseEnvironment } from '@/components';
import { MOTION_EASE } from '@/animations/motionTokens';
import './HomeScene.css';

/**
 * Phase 5 — Framed Birthday Home Scene.
 * Pill button progression:
 *   0: "Welcome to Our Little World my BIRTHDAY GIRL"
 *   1: "Our Home Awaits Us, Lets Go !!!!!" -> walks couple along path to the door
 *   2: "Dar Ughad Ga Majhi Mauu" -> opens the door & enters Phase 6
 */
export function HomeScene({ onEnterHouse }) {
  const shouldReduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [houseStage, setHouseStage] = useState('standing'); // 'standing' | 'walking' | 'atDoor' | 'openingDoor'
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  const isBusy = houseStage === 'walking' || houseStage === 'openingDoor';

  const handlePillClick = () => {
    if (isBusy) return;

    if (step === 0) {
      setStep(1);
      return;
    }

    if (step === 1) {
      // Walk along the path to the cottage door
      setHouseStage('walking');
      const walkDuration = shouldReduceMotion ? 350 : 1950;
      const t = setTimeout(() => {
        setHouseStage('atDoor');
        setStep(2);
      }, walkDuration);
      timersRef.current.push(t);
      return;
    }

    if (step === 2) {
      // Open the door and enter the house
      setHouseStage('openingDoor');
      const openDuration = shouldReduceMotion ? 450 : 1250;
      const t = setTimeout(() => {
        onEnterHouse?.();
      }, openDuration);
      timersRef.current.push(t);
    }
  };

  return (
    <motion.section
      className="home-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: MOTION_EASE.soft }}
    >
      <HouseEnvironment stage={houseStage} />

      <div className="home-bottom-bar">
        <AnimatePresence mode="wait">
          <motion.button
            key={`home-pill-${step}`}
            type="button"
            className="home-pill-btn"
            onClick={handlePillClick}
            disabled={isBusy}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
            transition={{ duration: 0.28, ease: MOTION_EASE.soft }}
          >
            {step === 0 && (
              <span>
                Welcome to Our Little World my{' '}
                <strong className="home-pill-highlight">BIRTHDAY GIRL</strong>
              </span>
            )}
            {step === 1 && <span>Our Home Awaits Us, Lets Go !!!!!</span>}
            {step === 2 && (
              <>
                <DoorOpen size={18} aria-hidden="true" />
                <span>Dar Ughad Ga Majhi Mauu</span>
              </>
            )}
          </motion.button>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
