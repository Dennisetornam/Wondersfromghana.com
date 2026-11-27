import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Counts from 0 (or `from`) to `to` when scrolled into view.
 */
export function Counter({
  to,
  from = 0,
  duration = 1.8,
  prefix = '',
  suffix = '',
  decimals = 0,
  separator = ',',
  className,
  ...rest
}) {
  const [val, setVal] = useState(from);
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const started = useRef(false);

  useEffect(() => {
    if (!ref.current) return;
    if (reduced) {
      setVal(to);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();
            const animate = (now) => {
              const t = Math.min(1, (now - start) / (duration * 1000));
              // easeOutCubic
              const e = 1 - Math.pow(1 - t, 3);
              setVal(from + (to - from) * e);
              if (t < 1) requestAnimationFrame(animate);
            };
            requestAnimationFrame(animate);
          }
        });
      },
      { threshold: 0.3 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to, from, duration, reduced]);

  const formatted = (() => {
    const n = decimals === 0 ? Math.round(val) : val.toFixed(decimals);
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  })();

  return (
    <span ref={ref} className={className} {...rest}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
