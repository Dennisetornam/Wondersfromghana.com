import { forwardRef } from 'react';
import { cn } from '../../lib/utils';
import { useMagnetic } from '../../hooks/useMagnetic';

const variants = {
  primary:
    'bg-volta-gold text-ink-90 hover:bg-[#FFD43A] shadow-gold hover:shadow-[0_18px_40px_-10px_rgba(244,180,0,0.7)]',
  secondary:
    'bg-volta-red text-paper hover:bg-[#FF4E5C] shadow-[0_12px_32px_-10px_rgba(230,57,70,0.6)]',
  ghost:
    'bg-white/10 text-paper border border-white/30 hover:bg-white/20 backdrop-blur-md',
  ghostDark:
    'bg-ink-90/5 text-ink-90 border border-ink-90/15 hover:bg-ink-90/10',
  outline:
    'bg-transparent border-2 border-volta-gold text-volta-gold hover:bg-volta-gold hover:text-ink-90',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-base',
  xl: 'px-10 py-5 text-lg',
};

/**
 * Base button with magnetic-hover support (desktop only, reduced-motion safe).
 * Pass `magnetic={false}` to disable.
 */
export const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    as: Tag = 'button',
    className,
    icon,
    iconRight,
    magnetic = true,
    magneticStrength = 0.3,
    ...rest
  },
  ref
) {
  const magneticRef = useMagnetic({ strength: magneticStrength, radius: 90 });

  // Combine refs if external ref was passed
  const setRefs = (el) => {
    if (magnetic) magneticRef.current = el;
    if (typeof ref === 'function') ref(el);
    else if (ref) ref.current = el;
  };

  return (
    <Tag
      ref={magnetic ? setRefs : ref}
      className={cn(
        'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-colors duration-300',
        'focus-visible:ring-2 focus-visible:ring-volta-gold focus-visible:ring-offset-2',
        'will-change-transform',
        variants[variant],
        sizes[size],
        className
      )}
      {...rest}
    >
      {/* Soft hover ripple */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 translate-y-full bg-white/15 transition-transform duration-500 ease-out group-hover:translate-y-0"
      />
      {icon && <span className="relative z-10 shrink-0">{icon}</span>}
      <span className="relative z-10">{children}</span>
      {iconRight && (
        <span className="relative z-10 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">
          {iconRight}
        </span>
      )}
    </Tag>
  );
});
