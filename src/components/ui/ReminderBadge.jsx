import { useMemo } from 'react';
import { HiOutlineSparkles } from 'react-icons/hi';
import { cn } from '../../lib/utils';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { scrollToSection } from './Deferred';

/**
 * Pulsing notification badge that lives in the navbar.
 * - Gold dot pulses continuously (heartbeat).
 * - Bubbles emit periodically around it (kid-friendly underwater motif).
 * - Click → smooth scroll to #reminder.
 *
 * `compact` prop hides the text on small screens, keeping just the dot.
 */
export function ReminderBadge({ scrolled = false, compact = false, label = 'New' }) {
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  // 3 bubbles on desktop, 2 on mobile — runs constantly in the navbar, cost matters
  const bubbleCount = reduced ? 0 : isMobile ? 2 : 3;

  // Random bubble positions / sizes per mount, but stable across renders
  const bubbles = useMemo(
    () =>
      Array.from({ length: bubbleCount }, (_, i) => ({
        id: i,
        x: -6 + Math.random() * 28, // px offset from dot center
        size: 4 + Math.random() * 4,
        delay: Math.random() * 2,
        duration: 2.8 + Math.random() * 1.6,
      })),
    [bubbleCount]
  );

  function handleClick(e) {
    e.preventDefault();
    scrollToSection('reminder');
  }

  return (
    <a
      href="#reminder"
      onClick={handleClick}
      aria-label="View upcoming Wonders"
      className={cn(
        'group relative inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ring-1',
        scrolled
          ? 'bg-volta-gold/10 text-ink-90 ring-volta-gold/40 hover:bg-volta-gold/20'
          : 'bg-white/10 text-paper ring-white/25 hover:bg-white/15 backdrop-blur-md'
      )}
    >
      {/* Pulsing dot + bubbles */}
      <span className="relative grid h-2.5 w-2.5 place-items-center">
        {!reduced && (
          <span
            className="absolute inset-0 animate-ping rounded-full bg-volta-gold opacity-75"
            style={{ animationDuration: '1.6s' }}
          />
        )}
        <span className="relative h-2.5 w-2.5 rounded-full bg-volta-gold shadow-[0_0_10px_rgba(244,180,0,0.9)]" />

        {/* Bubbles rising from the dot — CSS keyframes (the badge is always on
            screen, so this must cost no JavaScript per frame) */}
        {bubbleCount > 0 && (
          <span aria-hidden className="pointer-events-none absolute inset-0">
            {bubbles.map((b) => (
              <span
                key={b.id}
                className="animate-badge-bubble absolute rounded-full bg-volta-gold/55 opacity-0 ring-1 ring-volta-gold/30"
                style={{
                  left: '50%',
                  bottom: 0,
                  width: b.size,
                  height: b.size,
                  marginLeft: b.x,
                  animationDuration: `${b.duration}s`,
                  animationDelay: `${b.delay}s`,
                }}
              />
            ))}
          </span>
        )}
      </span>

      {!compact && <span>{label}</span>}
      <HiOutlineSparkles className="shrink-0 transition-transform group-hover:rotate-12" size={14} />
    </a>
  );
}
