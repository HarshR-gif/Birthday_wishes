import { motion } from 'framer-motion';

const POSE_ASSETS = {
  standing: '/assets/characters/couple-standing.png',
  walking: '/assets/characters/couple-walking.png',
  openingDoor: '/assets/characters/couple-opening-door.png',
  lightSwitch: '/assets/characters/couple-light-switch.png',
  enteringHouse: '/assets/characters/1-entering-the-house.png',
  weHug: '/assets/characters/2-we-hug.png',
};

/**
 * Reusable character couple component.
 * Preserves consistent appearance across scenes using transparent pose assets.
 */
export function CoupleCharacter({
  pose = 'standing',
  alt = 'Boy and girl standing together outside the cottage',
  className = '',
  style,
  ...motionProps
}) {
  const src = POSE_ASSETS[pose] || POSE_ASSETS.standing;

  return (
    <motion.div
      className={`couple-character ${className}`.trim()}
      style={style}
      {...motionProps}
    >
      <img
        src={src}
        alt={alt}
        className="couple-character-img"
        decoding="async"
        draggable={false}
      />
      <span className="couple-character-shadow" aria-hidden="true" />
    </motion.div>
  );
}
