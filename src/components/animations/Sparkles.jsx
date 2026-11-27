import { useMemo } from 'react';
import { seededRandom } from '../../lib/utils';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useNearViewport } from '../../hooks/useNearViewport';

/**
 * Twinkling sparkles for ceremonial moments (bundle, finale, soul-name).
 * Sparkles only exist while the section is on or near the screen; ~60% of
 * the requested count ships on desktop, ~30% on phones.
 */
export function Sparkles({ count = 24, seed = 13, className = '', color = '#F5C842' }) {
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();
  const [ref, near] = useNearViewport();
  const effectiveCount = reduced ? 0 : Math.max(3, Math.round(count * (isMobile ? 0.3 : 0.6)));

  const rand = useMemo(() => seededRandom(seed), [seed]);
  const sparkles = useMemo(
    () =>
      Array.from({ length: effectiveCount }).map((_, i) => ({
        id: i,
        x: rand() * 100,
        y: rand() * 100,
        size: 2 + rand() * 6,
        delay: rand() * -3,
        duration: 1.6 + rand() * 2.2,
      })),
    [effectiveCount, rand]
  );

  if (effectiveCount === 0) return null;

  return (
    <div ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      {near &&
        sparkles.map((s) => (
          <span
            key={s.id}
            className="absolute animate-sparkle"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              background: color,
              borderRadius: '50%',
              boxShadow: `0 0 ${s.size * 3}px ${color}`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
    </div>
  );
}
