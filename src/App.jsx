import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import {
  AnnouncementScene,
  HomeScene,
  IntroHeartScene,
  RoomScene,
} from '@/scenes';
import { useBackgroundMusic } from '@/hooks/useBackgroundMusic';
import {
  HOME_IMAGES,
  INTRO_IMAGES,
  ROOM_EARLY_IMAGES,
  ROOM_TABLE_IMAGES,
  preloadImages,
  schedulePreload,
} from '@/utils/preloadImages';

export default function App() {
  const [scene, setScene] = useState('intro'); // 'intro' | 'announcement' | 'home' | 'room'
  const [worldLoopKey, setWorldLoopKey] = useState(0);
  const { hasStarted, isPlaying, startMusic, toggleMusic, playWishChime } =
    useBackgroundMusic();

  // Progressively preload upcoming scene assets so transitions never stall
  useEffect(() => {
    preloadImages(INTRO_IMAGES);
    return schedulePreload(HOME_IMAGES);
  }, []);

  useEffect(() => {
    if (scene === 'announcement' || scene === 'home') {
      return schedulePreload([...HOME_IMAGES, ...ROOM_EARLY_IMAGES]);
    }
    if (scene === 'room') {
      preloadImages([...ROOM_EARLY_IMAGES, ...ROOM_TABLE_IMAGES]);
      return undefined;
    }
    return undefined;
  }, [scene]);

  const handleReplayWorld = () => {
    setWorldLoopKey((k) => k + 1);
    setScene('home');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{
          position: 'relative',
          minHeight: '100dvh',
          background:
            'linear-gradient(160deg, #fff5f8 0%, var(--color-blush) 48%, var(--color-soft-rose) 100%)',
        }}
      >
        {hasStarted && (
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
            style={{
              position: 'fixed',
              top: 'max(0.85rem, env(safe-area-inset-top))',
              right: 'max(0.85rem, env(safe-area-inset-right))',
              zIndex: 50,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '2.75rem',
              height: '2.75rem',
              borderRadius: '9999px',
              background: 'rgba(255, 249, 245, 0.9)',
              border: '1px solid var(--color-border-rose)',
              color: 'var(--color-deep-mauve)',
              boxShadow: 'var(--shadow-md)',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
            }}
          >
            {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        )}

        <AnimatePresence mode="wait">
          {scene === 'intro' && (
            <IntroHeartScene
              key="intro"
              onComplete={() => setScene('announcement')}
            />
          )}

          {scene === 'announcement' && (
            <AnnouncementScene
              key="announcement"
              onAccept={() => setScene('home')}
            />
          )}

          {scene === 'home' && (
            <HomeScene
              key={`home-${worldLoopKey}`}
              onEnterHouse={() => setScene('room')}
            />
          )}

          {scene === 'room' && (
            <RoomScene
              key={`room-${worldLoopKey}`}
              musicStarted={hasStarted}
              onStartMusic={startMusic}
              onWishChime={playWishChime}
              onReplayWorld={handleReplayWorld}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
