import { cn } from '../../lib/utils';

export function Eyebrow({ children, className, light = false }) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em]',
        light ? 'text-volta-gold' : 'text-volta-red',
        className
      )}
    >
      <span
        className="h-px w-8"
        style={{ background: 'currentColor', opacity: 0.6 }}
        aria-hidden
      />
      <span>{children}</span>
      <span
        className="h-px w-8"
        style={{ background: 'currentColor', opacity: 0.6 }}
        aria-hidden
      />
    </div>
  );
}
