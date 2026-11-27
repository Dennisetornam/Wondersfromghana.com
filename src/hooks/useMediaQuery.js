import { useEffect, useState } from 'react';

/**
 * Reactive media-query hook. Defaults to `false` on the server so SSR/SSG
 * stays predictable; client effect updates on mount and on viewport change.
 *
 * Use to scale particle counts / disable expensive effects on phones.
 */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const handler = (e) => setMatches(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [query]);

  return matches;
}

/** Convenience: true on phones (< 640px / Tailwind's sm breakpoint). */
export function useIsMobile() {
  return useMediaQuery('(max-width: 639px)');
}
