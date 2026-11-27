import { clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// tailwind-merge must know the custom font sizes from tailwind.config.js —
// otherwise it reads e.g. `text-display-2` as a text *colour* and drops it
// whenever a real colour (`text-ink-90`) is present, shrinking headings to 16px.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: ['display-hero', 'display-2', 'book-title', 'h1', 'h2', 'h3', 'body-lg'] }],
    },
  },
});

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

/** Stable seeded random for SSR-safe positioning */
export function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
