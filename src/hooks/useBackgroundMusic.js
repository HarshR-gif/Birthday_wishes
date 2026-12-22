import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Manages persistent HTML5 background music across scenes.
 * Starts playback only on explicit user interaction.
 */
export function useBackgroundMusic(src = '/assets/audio/birthday-melody.wav') {
  const audioRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.45;
    audio.preload = 'auto';
    audioRef.current = audio;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.pause();
      audioRef.current = null;
    };
  }, [src]);

  const startMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setHasStarted(true);
      setIsPlaying(true);
    } catch {
      // Browser blocked playback without gesture; state remains unstarted
    }
  }, []);

  const toggleMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      await startMusic();
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [startMusic]);

  /**
   * Plays a brief, gentle celebratory birthday chime over the continuing music.
   */
  const playWishChime = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 - E5 - G5 - C6
      const now = ctx.currentTime;

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);

        gain.gain.setValueAtTime(0.001, now + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.12, now + idx * 0.14 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 1.1);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 1.15);
      });

      setTimeout(() => {
        ctx.close().catch(() => {});
      }, 1800);
    } catch {
      // Ignore if audio context is unavailable
    }
  }, []);

  return {
    hasStarted,
    isPlaying,
    startMusic,
    toggleMusic,
    playWishChime,
  };
}
