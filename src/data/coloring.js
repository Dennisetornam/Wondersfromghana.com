/**
 * Coloring Books — Just One Wish (Book I) translated into four Ghanaian
 * languages. Sold by bulk pre-order only (see BulkOrderModal).
 *
 *   code       short slug (used as React key + card accent hook)
 *   name       display name (English)
 *   bookTitle  the coloring book's title in that language
 *   accent     brand-palette accent for the card top rule
 *
 * Order below matches the flyer's book grid: top-left → top-right → bottom-left → bottom-right.
 */
export const coloringLanguages = [
  {
    code: 'twi',
    name: 'Twi',
    bookTitle: 'Apɛde Baako Pɛ',
    accent: 'gold',
  },
  {
    code: 'ga',
    name: 'Ga',
    bookTitle: 'Shwee Kome Pɛ Kɛkɛ',
    accent: 'red',
  },
  {
    code: 'dagbani',
    name: 'Dagbani',
    bookTitle: 'Yel’muyisheli Yinsi',
    accent: 'aubergine',
  },
  {
    code: 'ewe',
    name: 'Ewe',
    bookTitle: 'Didi Ɖeka',
    accent: 'green',
  },
];

export const coloringBooks = {
  // Updated poster (Sept 2026) — 1600px for large screens, 800px for phones
  flyer: '/images/coloring/poster-2026-09.webp',
  flyerSm: '/images/coloring/poster-2026-09-800.webp',
  flyerAlt: 'Wonders from Ghana’s Volta River colouring books poster — the four Just One Wish colouring-book editions in Ga, Ewe, Twi and Dagbani, out now at US$3.04 per copy, with a QR code to shop',
};
