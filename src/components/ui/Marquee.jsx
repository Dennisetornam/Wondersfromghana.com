import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../lib/utils';

/**
 * Infinite horizontal marquee — duplicates content for seamless loop.
 * `direction`: 'left' or 'right'
 * `speed`: pixels-per-second base, mapped to CSS animation duration.
 */
export function Marquee({
  children,
  direction = 'left',
  speed = 50,
  className,
  itemClassName,
  separator = '★',
  pauseOnHover = false,
  ...rest
}) {
  const reduced = useReducedMotion();
  const items = Array.isArray(children) ? children : [children];
  // 2 sets of items for seamless loop
  const duplicated = [...items, ...items];

  const animationDuration = `${Math.max(8, items.length * (200 / speed))}s`;
  const animationName = direction === 'right' ? 'marqueeRight' : 'marqueeLeft';

  return (
    <div
      className={cn('group relative w-full overflow-hidden', className)}
      role="marquee"
      aria-label="Decorative banner"
      {...rest}
    >
      <div
        className="flex w-max shrink-0 items-center gap-12"
        style={
          reduced
            ? undefined
            : {
                animation: `${animationName} ${animationDuration} linear infinite`,
                animationPlayState: pauseOnHover ? undefined : 'running',
              }
        }
      >
        {duplicated.map((child, i) => (
          <span key={i} className={cn('flex items-center gap-12', itemClassName)}>
            <span>{child}</span>
            <span aria-hidden className="text-current opacity-50">
              {separator}
            </span>
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marqueeLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        ${pauseOnHover ? `.group:hover [style*='marquee'] { animation-play-state: paused; }` : ''}
      `}</style>
    </div>
  );
}
