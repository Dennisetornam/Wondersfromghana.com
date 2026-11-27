import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { BubbleField } from '../animations/BubbleField';
import { Sparkles } from '../animations/Sparkles';
import { characters } from '../../data/characters';
import { cn } from '../../lib/utils';
import { charSrcSet, charVariant } from '../../lib/images';
import { useNearViewport } from '../../hooks/useNearViewport';

// Each character gets its own playful "personality" animation when active
const characterAnimations = {
  'The most beautiful fish': {
    animate: { y: [0, -16, 0], rotate: [-2, 2, -2] },
    transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
  },
  'Frefrifrog': {
    // The frog HOPS
    animate: { y: [0, -40, 0, -20, 0], rotate: [-3, 0, 3, 0, -3] },
    transition: { duration: 2.6, repeat: Infinity, ease: [0.34, 1.56, 0.64, 1] },
  },
  'Nene Katey Kubi & Naana Kabuki': {
    // The royals sway regally
    animate: { y: [0, -6, 0, -8, 0], rotate: [-1, 1, -1, 1, -1] },
    transition: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
  },
  "Lomotey, Master of the River's talking drums": {
    // The drummer keeps a steady drumming rhythm — quick bobbing pulse
    animate: { y: [0, -10, 0, -6, 0], rotate: [-2, 2, -2, 1, -2] },
    transition: { duration: 1.6, repeat: Infinity, ease: 'easeInOut' },
  },
  'Yawa the Whale': {
    // The calm, lonely whale breathes slowly with a deep, gentle undulation
    animate: { y: [0, -10, 0], scale: [1, 1.03, 1], rotate: [-1, 1, -1] },
    transition: { duration: 9, repeat: Infinity, ease: 'easeInOut' },
  },
};

export function Characters() {
  const [active, setActive] = useState(0);
  const c = characters[active];
  const anim = characterAnimations[c.name] || characterAnimations['The most beautiful fish'];
  // The bob is an endless JS animation — only run it while the cast is on screen
  const [panelRef, onScreen] = useNearViewport();

  return (
    <section
      id="characters"
      className="section-contain relative isolate overflow-hidden bg-gradient-to-b from-[#FFF4DE] via-[#FCE9E5] to-deep py-28 lg:py-40"
      aria-label="The cast of the Volta River"
    >
      <BubbleField count={16} seed={31} tint="rgba(255,255,255,0.4)" />
      <Sparkles count={20} seed={29} color="#F5C842" className="opacity-60" />

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>The Main Cast</Eyebrow>
          <RevealText
            as="p"
            className="mt-6 block text-body-lg leading-relaxed text-ink-70"
            stagger={0.025}
            duration={0.6}
          >
            From the most beautiful fish to the lonely whale watching from the edge of the river — a community brought to life scale by scale, frame by frame.
          </RevealText>
        </div>

        <div className="mt-20 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          {/* Display panel — stable wrapper keeps the floating bob continuous;
              AnimatePresence handles the swap so hover doesn't flicker. */}
          <div ref={panelRef} className="relative mx-auto w-full max-w-lg">
            {/* Accent glow — animates smoothly between character colors */}
            <motion.div
              aria-hidden
              className="absolute inset-0 -z-10 rounded-full blur-3xl"
              animate={{ background: `radial-gradient(circle, ${c.accentColor}55, transparent 70%)` }}
              transition={{ duration: 0.5 }}
              style={{ opacity: 0.6 }}
            />

            {/* Floating bob — stable wrapper, animation keeps running across swaps */}
            <motion.div
              animate={onScreen ? anim.animate : { y: 0, rotate: 0, scale: 1 }}
              transition={onScreen ? anim.transition : { duration: 0.3 }}
              className="relative"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={c.image}
                  src={c.image}
                  srcSet={charSrcSet(c.image)}
                  sizes="(min-width: 640px) 440px, 88vw"
                  alt={`${c.name} — ${c.role}`}
                  className="mx-auto h-auto w-full max-w-[440px] select-none"
                  draggable="false"
                  style={{ filter: `drop-shadow(0 25px 50px ${c.accentColor}55)` }}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
              </AnimatePresence>
            </motion.div>

            {/* Caption — fades in/out cleanly per character */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`name-${c.name}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 text-center"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.32em] text-volta-gold">
                  Featured in Book {c.book}
                </div>
                <h3
                  className={cn(
                    'mt-3 text-balance font-playful text-paper',
                    // Longer royal/drummer titles step down a size so they stay 2–3 lines on phones
                    c.name.length > 24 ? 'text-3xl leading-[1.1] sm:text-4xl lg:text-5xl' : 'text-5xl sm:text-6xl'
                  )}
                >
                  {c.name}
                </h3>
                <p className="mt-1 font-display italic text-paper/70">{c.role}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* List */}
          <div>
            <ul
              className="space-y-3 rounded-3xl bg-deep/55 p-3 ring-1 ring-white/10 shadow-[0_20px_60px_-20px_rgba(10,37,64,0.55)] backdrop-blur-xl sm:p-4"
              role="tablist"
            >
              {characters.map((ch, i) => (
                <li key={ch.name}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    className={cn(
                      'group flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-300',
                      i === active
                        ? 'border-volta-gold/70 bg-white/15 shadow-soft'
                        : 'border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/10'
                    )}
                  >
                    <span
                      className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full"
                      style={{ background: `${ch.accentColor}22`, boxShadow: i === active ? `0 0 0 2px ${ch.accentColor}` : undefined }}
                    >
                      <img
                        src={charVariant(ch.image, 'thumb')}
                        alt=""
                        width={48}
                        height={48}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className={cn('font-playful text-lg leading-tight', i === active ? 'text-paper' : 'text-paper/80')}>
                        {ch.name}
                      </div>
                      <div className="mt-1 truncate text-xs text-paper/60">{ch.role}</div>
                    </div>
                    <span
                      className={cn(
                        'text-sm transition-all',
                        i === active ? 'text-volta-gold translate-x-1' : 'text-paper/40'
                      )}
                      aria-hidden
                    >
                      →
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={`desc-${c.name}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 max-w-prose text-body-lg leading-relaxed text-paper/85"
              >
                {c.description}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
