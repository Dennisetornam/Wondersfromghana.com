import { useEffect, useRef, useState } from 'react';

/**
 * Is this element on or near the screen? One shared IntersectionObserver
 * serves every caller, so decorative effects (bubbles, sparkles, floating
 * characters) only run while they could actually be seen.
 *
 *   const [ref, near] = useNearViewport();
 *   <div ref={ref}>{near && <Expensive />}</div>
 */
const listeners = new Map();
let observer = null;

function getObserver() {
  if (observer || typeof IntersectionObserver === 'undefined') return observer;
  observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => listeners.get(e.target)?.(e.isIntersecting)),
    { rootMargin: '250px 0px' }
  );
  return observer;
}

export function useNearViewport() {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const io = getObserver();
    if (!el || !io) {
      setNear(true); // no IntersectionObserver — just show the effect
      return undefined;
    }
    listeners.set(el, setNear);
    io.observe(el);
    return () => {
      io.unobserve(el);
      listeners.delete(el);
    };
  }, []);

  return [ref, near];
}
