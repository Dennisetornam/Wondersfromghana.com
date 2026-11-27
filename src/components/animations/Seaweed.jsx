/**
 * Swaying seaweed silhouettes for environmental texture.
 *
 * `loading` defaults to lazy; the hero passes "eager" because on phones the
 * seaweed is the largest thing in the first screen (the LCP element), and a
 * lazy LCP image waits seconds before it even starts downloading.
 */
export function Seaweed({ src = '/images/textures/seaweed-1.webp', side = 'left', height = '70%', delay = 0, opacity = 0.7, loading = 'lazy' }) {
  const sideClass = side === 'left' ? 'left-0 origin-bottom-left' : 'right-0 origin-bottom-right';
  return (
    <img
      aria-hidden
      src={src}
      alt=""
      className={`absolute bottom-0 ${sideClass} pointer-events-none select-none animate-sway`}
      style={{
        height,
        width: 'auto',
        opacity,
        animationDelay: `${delay}s`,
        filter: 'drop-shadow(0 6px 12px rgba(10,37,64,0.25))',
      }}
      width={512}
      height={512}
      draggable="false"
      loading={loading}
      decoding="async"
    />
  );
}
