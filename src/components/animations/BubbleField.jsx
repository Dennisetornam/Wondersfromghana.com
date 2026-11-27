import { useMemo } from 'react';
import { seededRandom } from '../../lib/utils';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useNearViewport } from '../../hooks/useNearViewport';

/**
 * A field of rising bubbles. Pure CSS animation (no JS per frame).
 * Bubbles only exist while the section is on or near the screen, and the
 * field ships ~60% of the requested count (~30% on phones). Reduced-motion
 * users get nothing.
 */
export function BubbleField({ count = 18, seed = 7, className = '', tint = 'rgba(232, 244, 248, 0.45)' }) {
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();
  const [ref, near] = useNearViewport();
  const effectiveCount = reduced ? 0 : Math.max(3, Math.round(count * (isMobile ? 0.3 : 0.6)));

  const rand = useMemo(() => seededRandom(seed), [seed]);
  const bubbles = useMemo(
    () =>
      Array.from({ length: effectiveCount }).map((_, i) => {
        const size = 8 + rand() * 28;
        return {
          id: i,
          size,
          left: rand() * 100,
          delay: rand() * -10,
          duration: 6 + rand() * 10,
          drift: -10 + rand() * 20,
          opacity: 0.35 + rand() * 0.55,
        };
      }),
    [effectiveCount, rand]
  );

  if (effectiveCount === 0) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {near &&
        bubbles.map((b) => (
          <span
            key={b.id}
            className="absolute bottom-0 rounded-full animate-rise"
            style={{
              left: `${b.left}%`,
              width: `${b.size}px`,
              height: `${b.size}px`,
              background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.85), ${tint})`,
              boxShadow: 'inset 0 0 4px rgba(255,255,255,0.5)',
              animationDelay: `${b.delay}s`,
              animationDuration: `${b.duration}s`,
              transform: `translateX(${b.drift}px)`,
              opacity: b.opacity,
            }}
          />
        ))}
    </div>
  );
}
