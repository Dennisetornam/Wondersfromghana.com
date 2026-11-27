import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { Button } from '../ui/Button';
import { BulkOrderModal } from '../ui/BulkOrderModal';
import { OrdersPausedNotice } from '../ui/OrdersPausedNotice';
import { ordersOpen } from '../../config/orders';
import { BubbleField } from '../animations/BubbleField';
import { Sparkles } from '../animations/Sparkles';
import { coloringLanguages, coloringBooks } from '../../data/coloring';

/**
 * ColoringBooks — the Just One Wish coloring-book line in four Ghanaian
 * languages (Twi, Ga, Dagbani, Ewe).
 *
 * Placement: sits after the TrilogyBundle so the visitor's product ladder
 * reads Trilogy → Coloring Books → Membership/Certificates → Tour.
 *
 * Design
 *   · Underwater cream-and-teal palette so the section bridges the deep-navy
 *     TrilogyBundle above and the paper-toned SoulName below without a jarring
 *     switch. BubbleField + Sparkles echo the flyer's own ocean-floor design.
 *   · Split layout on desktop — flyer plays the role of a printed poster on
 *     the left, purchase panel with 4 language cards on the right.
 *   · Each language card takes a distinct Ghana-flag accent (gold / red /
 *     green + aubergine) so the four editions read as siblings, not clones.
 *
 * Responsive
 *   · Mobile: flyer stacks first (context-setter), then price banner, then a
 *     2×2 grid of language cards. All tap targets ≥ 44 px.
 *   · Tablet+: same stack, but breathing room grows.
 *   · Desktop (lg+): 2-column grid — flyer left, purchase panel right.
 */

// Accent palette per language card — used for the top rule + hover glow.
const ACCENTS = {
  gold: {
    bar: 'bg-volta-gold',
    hoverRing: 'hover:ring-volta-gold/60',
    glow: 'group-hover:shadow-[0_25px_60px_-15px_rgba(244,180,0,0.35)]',
    dot: 'bg-volta-gold',
    tag: 'text-volta-red',
  },
  red: {
    bar: 'bg-volta-red',
    hoverRing: 'hover:ring-volta-red/60',
    glow: 'group-hover:shadow-[0_25px_60px_-15px_rgba(230,57,70,0.35)]',
    dot: 'bg-volta-red',
    tag: 'text-volta-red',
  },
  green: {
    bar: 'bg-volta-green',
    hoverRing: 'hover:ring-volta-green/60',
    glow: 'group-hover:shadow-[0_25px_60px_-15px_rgba(15,122,46,0.35)]',
    dot: 'bg-volta-green',
    tag: 'text-volta-green',
  },
  aubergine: {
    bar: 'bg-prayer-aubergine',
    hoverRing: 'hover:ring-prayer-aubergine/60',
    glow: 'group-hover:shadow-[0_25px_60px_-15px_rgba(107,58,138,0.35)]',
    dot: 'bg-prayer-aubergine',
    tag: 'text-prayer-aubergine',
  },
};

export function ColoringBooks() {
  // If the flyer file hasn't been dropped in yet, render a soft placeholder
  // instead of a broken image icon. Purely local state — no DOM injection.
  const [flyerBroken, setFlyerBroken] = useState(false);
  const [bulkOpen, setBulkOpen] = useState(false);

  return (
    <section
      id="coloring"
      className="section-contain relative isolate overflow-hidden bg-gradient-to-b from-paper via-[#E7F5F6] to-paper pb-32 pt-32 sm:pb-36 sm:pt-36 lg:pb-44 lg:pt-44"
      aria-label="Wonders colouring books — Ghanaian language editions"
    >
      {/* ─── SEAM BLENDS ───
          The section above (TrilogyBundle) ends in deep aubergine #2E1F4E and
          the section below (SoulName) starts in the same aubergine. Without
          a bridge, the paper background here creates two hard cuts. These
          gradient overlays start at exactly that aubergine at the very edge
          and fade to transparent — so the top pixel of this section is
          indistinguishable from the last pixel of TrilogyBundle, and the
          bottom pixel matches the first pixel of SoulName. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-40 bg-gradient-to-b from-[#2E1F4E] via-[#2E1F4E]/45 to-transparent sm:h-52 lg:h-64"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-[#2E1F4E] via-[#2E1F4E]/45 to-transparent sm:h-52 lg:h-64"
      />

      {/* Underwater atmospherics — matches the flyer's own ocean-floor design.
          Placed at z-[2] so bubbles rise across both the paper middle AND the
          aubergine seams, tying the whole section together. */}
      <div className="pointer-events-none absolute inset-0 z-[2]">
        <BubbleField count={14} seed={31} tint="rgba(31,138,138,0.35)" />
        <Sparkles count={18} seed={44} color="#F5C842" className="opacity-40" />
      </div>

      {/* Soft teal glow — sits below the top seam so it doesn't fight the fade.
          Moved down and tinted to warm the paper zone rather than the seam. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/4 z-[1] h-1/3 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(31,138,138,0.28), transparent 75%)',
        }}
      />

      <div className="container-x relative z-10">
        {/* HEADER — centred */}
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Colouring Books · Just One Wish</Eyebrow>
          <RevealText
            as="h2"
            className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight text-ink-90"
          >
            Colour their Wonder — in their own language.
          </RevealText>
          <p className="mt-5 text-body-lg leading-relaxed text-ink-70">
            The very first Wonders colouring book, translated into four Ghanaian mother tongues and 10 global languages.
            Pick the edition that feels like home — every purchase is a bookmark in a childhood.
          </p>
        </div>

        {/* SPLIT LAYOUT — flyer left, purchase panel right */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:mt-16 lg:grid-cols-[1.1fr_0.95fr] lg:gap-14">
          {/* ─── FLYER ─── */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-1 lg:order-none"
          >
            {/* Frame — cream/gold ring evokes a printed poster tacked on a wall */}
            <div className="relative rounded-[1.5rem] bg-gradient-to-br from-volta-gold/40 via-white to-shallow/35 p-1.5 shadow-[0_35px_80px_-25px_rgba(10,37,64,0.45)] sm:rounded-[2rem]">
              <div className="relative overflow-hidden rounded-[1.15rem] bg-white ring-1 ring-white sm:rounded-[1.65rem]">
                {flyerBroken ? (
                  <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-shallow/20 to-volta-gold/20 p-8 text-center">
                    <p className="max-w-xs text-sm font-semibold uppercase tracking-[0.24em] text-ink-70">
                      Save the flyer to
                      <br />
                      <span className="mt-2 inline-block rounded-md bg-ink-90 px-2 py-1 font-mono text-[11px] normal-case tracking-normal text-paper">
                        public/images/coloring/poster-2026-09.webp
                      </span>
                    </p>
                  </div>
                ) : (
                  <img
                    src={coloringBooks.flyer}
                    srcSet={`${coloringBooks.flyerSm} 800w, ${coloringBooks.flyer} 1600w`}
                    sizes="(min-width: 1024px) 620px, 92vw"
                    width={1600}
                    height={1200}
                    alt={coloringBooks.flyerAlt}
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                    className="block h-auto w-full object-cover"
                    onError={() => setFlyerBroken(true)}
                  />
                )}
              </div>
            </div>

            {/* Floating brand orbs — soft, off-canvas glows */}
            <div
              aria-hidden
              className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-volta-gold/30 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-8 -right-6 h-24 w-24 rounded-full bg-shallow/35 blur-3xl"
            />
          </motion.div>

          {/* ─── EDITIONS + BULK PRE-ORDER PANEL ─── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 lg:order-none"
          >
            <h3 className="font-display text-xl font-semibold text-ink-90 sm:text-2xl">
              Four Ghanaian editions.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-70 sm:text-base">
              Four Ghanaian mother tongues, one story.
            </p>

            {/* Edition cards — informational, 2×2 at every size */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
              {coloringLanguages.map((lang, i) => {
                const a = ACCENTS[lang.accent] || ACCENTS.gold;
                return (
                  <motion.div
                    key={lang.code}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="relative flex flex-col overflow-hidden rounded-2xl bg-white/95 p-4 pt-5 ring-1 ring-line shadow-soft sm:p-5 sm:pt-6"
                  >
                    {/* Accent bar — top strip in the language's flag colour */}
                    <div aria-hidden className={`absolute inset-x-0 top-0 h-1 ${a.bar}`} />

                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${a.dot}`} />
                      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink-50">
                        Ghanaian
                      </span>
                    </div>

                    <div className="mt-3 font-display text-2xl font-bold leading-tight text-ink-90 sm:text-3xl">
                      {lang.name}
                    </div>

                    {/* Book title in that language */}
                    <div className="mt-1 line-clamp-2 font-display text-sm italic leading-snug text-ink-70 sm:text-base">
                      “{lang.bookTitle}”
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Bulk pre-order — the only purchase route (paused via src/config/orders.js) */}
            {!ordersOpen.colouring ? (
              <OrdersPausedNotice tone="light" emailSubject="Wonders colouring books" className="mt-8" />
            ) : (
            <div className="mt-8 rounded-2xl bg-white/70 p-5 ring-1 ring-line sm:p-6">
              <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-volta-red sm:text-[11px]">
                Bulk pre-orders · Schools, libraries &amp; partners
              </div>
              <Button
                type="button"
                onClick={() => setBulkOpen(true)}
                variant="primary"
                size="lg"
                iconRight={<span>→</span>}
                magnetic={false}
                className="mt-4 w-full sm:w-auto"
              >
                Pre-order Colouring Books
              </Button>
              <p className="mt-3 text-xs text-ink-70 sm:text-sm">
                Minimum 200 copies, in steps of 100. Tell us which languages you need.
              </p>
              <p className="mt-1 text-xs text-ink-50 sm:text-sm">
                Prefer email?{' '}
                <a
                  href="mailto:info@wondersfromghana.com?subject=Bulk%20pre-order%20%E2%80%94%20Wonders%20colouring%20books"
                  className="font-semibold text-ink-90 underline decoration-volta-gold/70 underline-offset-4 transition hover:text-volta-red"
                >
                  info@wondersfromghana.com
                </a>
              </p>
            </div>
            )}
          </motion.div>
        </div>
      </div>

      {ordersOpen.colouring && (
        <BulkOrderModal
          open={bulkOpen}
          onClose={() => setBulkOpen(false)}
          product="Just One Wish colouring books"
        />
      )}
    </section>
  );
}
