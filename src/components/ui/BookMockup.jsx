import { useTilt } from '../../hooks/useTilt';

/**
 * 3D book mockup with mouse-tilt, cursor-tracked specular glare, and depth pages.
 * Falls back to a still image on touch / reduced-motion.
 */
export function BookMockup({
  cover,
  alt,
  size = [720, 700], // cover file's [width, height] — reserves space before it loads
  accentColor = '#F4B400',
  className = '',
  tilt = true,
  glare = true,
}) {
  const ref = useTilt({ max: 12, scale: 1.025, perspective: 1100, glare: tilt });

  return (
    <div
      ref={tilt ? ref : null}
      className={`relative ${className}`}
      style={{
        // Defaults for the CSS vars used by the glare
        ['--mx']: 0.5,
        ['--my']: 0.5,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Glow behind */}
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[2rem] blur-2xl opacity-60"
        style={{
          background: `radial-gradient(circle at 50% 60%, ${accentColor}55, transparent 70%)`,
        }}
      />

      {/* Page edges */}
      <div
        aria-hidden
        className="absolute inset-y-2 right-0 w-2 rounded-r-md bg-gradient-to-r from-white/40 to-white/85"
        style={{ transform: 'translateZ(-10px) translateX(4px)' }}
      />
      <div
        aria-hidden
        className="absolute inset-y-3 right-0 w-1.5 rounded-r-md bg-gradient-to-r from-white/30 to-white/70"
        style={{ transform: 'translateZ(-18px) translateX(7px)' }}
      />

      {/* Cover */}
      <div
        className="relative overflow-hidden rounded-[14px] shadow-book ring-1 ring-black/5"
        style={{ transformStyle: 'preserve-3d', transform: 'translateZ(0)' }}
      >
        <img
          src={cover}
          alt={alt}
          width={size[0]}
          height={size[1]}
          decoding="async"
          className="block h-auto w-full select-none"
          draggable="false"
          loading="lazy"/>

        {/* Cursor-tracked specular glare */}
        {glare && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-70 mix-blend-screen"
            style={{
              background:
                'radial-gradient(circle 240px at calc(var(--mx) * 100%) calc(var(--my) * 100%), rgba(255,255,255,0.55), rgba(255,255,255,0) 60%)',
              transition: 'opacity 300ms ease',
            }}
          />
        )}

        {/* Static editorial gloss */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(110deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 30%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.15) 100%)',
          }}
        />

        {/* Spine shadow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-[8%] bg-gradient-to-r from-black/35 to-transparent"
        />
      </div>
    </div>
  );
}
