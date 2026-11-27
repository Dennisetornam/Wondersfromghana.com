/**
 * Slides for the Discover Ghana full-bleed slideshow hero.
 * Interleaved Ghana ↔ USA to telegraph the diaspora connection.
 * Add or reorder freely — the section auto-rotates whatever's here.
 *
 * The 1800px photos also ship at 1280 and 768px wide (srcSet), so phones
 * download a phone-sized file.
 */
const wide = (name) =>
  `/images/discover/${name}-768.webp 768w, /images/discover/${name}-1280.webp 1280w, /images/discover/${name}.webp 1800w`;

export const discoverSlides = [
  { src: '/images/discover/volta-2.webp', alt: 'Adomi Bridge over the Volta River at dawn — paddling out from a wooden canoe' },
  { src: '/images/discover/usa-1.webp', srcSet: wide('usa-1'), alt: 'Manhattan skyline at sunset — the Empire State Building catches gold' },
  { src: '/images/discover/volta-1.webp', alt: 'Palm-fringed shore of the Volta River, Ghana' },
  { src: '/images/discover/usa-2.webp', srcSet: wide('usa-2'), alt: 'Statue of Liberty against a calm sky over New York Harbour' },
  { src: '/images/discover/volta-3.webp', alt: 'The Adomi suspension bridge silhouetted at sunset over the Volta River' },
  { src: '/images/discover/usa-3.webp', srcSet: wide('usa-3'), alt: 'Seattle skyline at night with the Space Needle lit up' },
];
