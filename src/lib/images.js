/**
 * Character artwork ships in several widths so each spot on the page loads
 * only what it needs:
 *   name.webp        1000px (full)
 *   name-720.webp     720px
 *   name-480.webp     480px — small swimmers, book teasers, footer fish
 *   name-320.webp     320px — small swimmers and teasers on 1–2× screens
 *   name-thumb.webp   128px on the short side — 48px list avatars
 */
export function charVariant(src, size) {
  return src.replace(/\.webp$/, `-${size}.webp`);
}

/** srcSet for a character image shown large (hero, cast display). Must match the hero preload in index.html. */
export function charSrcSet(src) {
  return `${charVariant(src, 480)} 480w, ${charVariant(src, 720)} 720w, ${src} 1000w`;
}

/** srcSet for a character drawn small (≤ 240px): book teasers, swimmers. */
export function charSmallSrcSet(src) {
  return `${charVariant(src, 320)} 320w, ${charVariant(src, 480)} 480w`;
}

/** Wonders wordmark — shown ~60–110px wide in the navbar, menu and footer. */
export const logo = {
  src: '/images/logo/wonders-logo-final-320.webp',
  srcSet: '/images/logo/wonders-logo-final-220.webp 220w, /images/logo/wonders-logo-final-320.webp 320w',
};
