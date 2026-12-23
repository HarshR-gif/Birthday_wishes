/**
 * Progressive image preloader & async decoder.
 * Ensures assets for upcoming scenes are already downloaded and decoded
 * before transitions trigger on slow connections (e.g. mobile / Vercel CDN).
 */

const imageCache = new Map();

export const INTRO_IMAGES = [
  '/assets/decorations/heart.png',
  '/assets/decorations/bow-only.png',
  '/assets/decorations/arrow-only.png',
];

export const HOME_IMAGES = [
  '/assets/backgrounds/house-exterior.jpg',
  '/assets/characters/couple-standing.png',
  '/assets/characters/couple-walking.png',
  '/assets/characters/couple-opening-door.png',
];

export const ROOM_EARLY_IMAGES = [
  '/assets/backgrounds/room-interior.jpg',
  '/assets/characters/1-entering-the-house.png',
  '/assets/characters/2-we-hug.png',
  '/assets/characters/3a-walk-back.png',
];

export const ROOM_TABLE_IMAGES = [
  '/assets/backgrounds/sofa-table-bg.jpg',
  '/assets/characters/4-sit-on-the-sofa.png',
  '/assets/characters/4a-candle-blow.png',
  '/assets/characters/5-cut-the-cake.png',
  '/assets/characters/6-feed-each-other.png',
  '/assets/characters/6a-girl-feeds-boy.jpg',
  '/assets/characters/7-hug-again-excitement.png',
  '/assets/characters/8-read-the-letter.png',
];

export function preloadImages(urls = []) {
  if (typeof window === 'undefined') return;

  urls.forEach((url) => {
    if (!url || imageCache.has(url)) return;

    const img = new Image();
    img.decoding = 'sync';
    img.fetchPriority = 'high';
    img.src = url;
    imageCache.set(url, img);

    if (typeof img.decode === 'function') {
      img.decode().catch(() => {
        // Ignore decode errors for cancelled/aborted requests
      });
    }
  });
}

export function schedulePreload(urls = []) {
  if (typeof window === 'undefined') return () => {};

  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(() => preloadImages(urls), {
      timeout: 2000,
    });
    return () => window.cancelIdleCallback?.(id);
  }

  const timer = window.setTimeout(() => preloadImages(urls), 250);
  return () => window.clearTimeout(timer);
}
