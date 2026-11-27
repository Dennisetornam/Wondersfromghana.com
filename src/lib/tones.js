/**
 * Colour tones for the brochure-style colour-coded blocks (programme days,
 * the 7 Wonders, the 7 Weeks, the 2027 calendar). Each pairing passes
 * WCAG AA for normal text:
 *   white on red #B7202E 6.1:1 · aubergine 8.3:1 · green 5.6:1 · blue 7.5:1
 *   · teal 6.0:1 · navy — and navy text on gold 8.8:1 · orange 5.2:1.
 * `text` is the same hue darkened for use as a label on paper (≥4.5:1).
 */
export const TONES = {
  red: { bar: 'bg-[#B7202E]', card: 'bg-[#B7202E] text-white', muted: 'text-white/80', text: 'text-[#B7202E]' },
  purple: { bar: 'bg-prayer-aubergine', card: 'bg-prayer-aubergine text-white', muted: 'text-white/80', text: 'text-prayer-aubergine' },
  gold: { bar: 'bg-volta-gold', card: 'bg-volta-gold text-deep', muted: 'text-deep/75', text: 'text-[#8A6500]' },
  green: { bar: 'bg-volta-green', card: 'bg-volta-green text-white', muted: 'text-white/80', text: 'text-volta-green' },
  blue: { bar: 'bg-[#1E4FA3]', card: 'bg-[#1E4FA3] text-white', muted: 'text-white/80', text: 'text-[#1E4FA3]' },
  orange: { bar: 'bg-[#E07A1F]', card: 'bg-[#E07A1F] text-deep', muted: 'text-deep/75', text: 'text-[#A3530C]' },
  teal: { bar: 'bg-[#0E6E73]', card: 'bg-[#0E6E73] text-white', muted: 'text-white/80', text: 'text-[#0E6E73]' },
  deep: { bar: 'bg-deep', card: 'bg-deep text-white', muted: 'text-white/75', text: 'text-deep' },
};

export const tone = (name) => TONES[name] || TONES.deep;
