/**
 * Soft volumetric god-rays from the top. Pure CSS, no JS.
 * Used in hero + story scenes to evoke underwater light.
 */
export function SunRays({ className = '', opacity = 0.35 }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 top-0 h-[70%] ${className}`}
      style={{ opacity }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 90% at 50% -10%, rgba(255, 240, 200, 0.75), rgba(255, 240, 200, 0) 60%)',
        }}
      />
      <div
        className="absolute left-1/2 top-0 h-full w-[80%] -translate-x-1/2"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 0%, transparent 0deg, rgba(255, 255, 255, 0.18) 4deg, transparent 8deg, transparent 16deg, rgba(255, 255, 255, 0.12) 20deg, transparent 24deg, transparent 36deg, rgba(255, 255, 255, 0.18) 40deg, transparent 44deg, transparent 56deg, rgba(255, 255, 255, 0.10) 60deg, transparent 64deg)',
          mixBlendMode: 'screen',
          filter: 'blur(8px)',
        }}
      />
    </div>
  );
}
