import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button';
import { discoverSlides } from '../../data/discover';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useNearViewport } from '../../hooks/useNearViewport';
import { cn } from '../../lib/utils';

const SLIDE_DURATION_MS = 6000;

/**
 * Full-bleed cinematic hero with auto-rotating background slideshow.
 * Crossfades between Ghana ↔ USA landscapes — anchors the diaspora theme.
 * "Book Now" button smooth-scrolls to the #events section.
 */
export function DiscoverGhana() {
  const reduced = useReducedMotion();
  const [sectionRef, near] = useNearViewport();
  const [index, setIndex] = useState(0);
  const intervalRef = useRef(null);
  const autoplay = near && !reduced;

  // Auto-advance only while the section is on screen (no off-screen photo
  // downloads) — paused for reduced-motion users
  useEffect(() => {
    if (!autoplay || discoverSlides.length < 2) return;
    intervalRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % discoverSlides.length);
    }, SLIDE_DURATION_MS);
    return () => {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [autoplay]);

  // Warm up the next photo so the crossfade never shows a half-loaded image
  useEffect(() => {
    if (!autoplay) return;
    const next = discoverSlides[(index + 1) % discoverSlides.length];
    const img = new Image();
    img.sizes = '100vw';
    if (next.srcSet) img.srcset = next.srcSet;
    img.src = next.src;
  }, [index, autoplay]);

  function goTo(i) {
    setIndex(i);
    // Reset the timer so the new slide gets its full window
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      if (autoplay) {
        intervalRef.current = window.setInterval(() => {
          setIndex((j) => (j + 1) % discoverSlides.length);
        }, SLIDE_DURATION_MS);
      }
    }
  }

  function scrollToEvents(e) {
    e.preventDefault();
    const target = document.getElementById('events');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <section
      id="discover"
      ref={sectionRef}
      className="relative isolate w-full overflow-hidden"
      aria-label="Discover Ghana — and the Wonders journey"
    >
      {/* Slideshow stack */}
      <div className="relative h-[75vh] min-h-[480px] w-full sm:h-[80vh] sm:min-h-[560px] lg:h-[78vh]">
        <AnimatePresence initial={false}>
          <motion.img
            key={discoverSlides[index].src}
            src={discoverSlides[index].src}
            srcSet={discoverSlides[index].srcSet}
            sizes="100vw"
            alt={discoverSlides[index].alt}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.2 }, scale: { duration: 8, ease: 'easeOut' } }}
            className="absolute inset-0 h-full w-full object-cover"
            loading={index === 0 ? 'eager' : 'lazy'}
            draggable="false"
          />
        </AnimatePresence>

        {/* Dark overlay for legibility */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-deep/40 via-deep/45 to-deep/75"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-deep/55 via-deep/25 to-transparent"
        />

        {/* Content overlay */}
        <div className="relative z-10 flex h-full items-center justify-center px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-3xl text-center text-paper"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.32em] text-paper ring-1 ring-white/30 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-volta-gold shadow-[0_0_12px_rgba(244,180,0,0.9)]" />
              Wonders Journeys
            </div>

            <h2 className="mt-5 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[1.05] tracking-display-tight">
              Discover{' '}
              <span className="bg-gradient-to-r from-volta-gold via-[#FFD43A] to-volta-red bg-clip-text text-transparent">
                Ghana
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-paper/90 sm:text-lg">
              Immerse yourself in the rich culture, vibrant traditions, and unforgettable experience of Ghana
              — and the Wonders that ripple from the Volta River out into the diaspora.
            </p>

            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
              <Button
                as="a"
                href="#events"
                onClick={scrollToEvents}
                variant="primary"
                size="lg"
                iconRight={<span>↓</span>}
              >
                Book Now
              </Button>
              <a
                href="#world"
                className="text-xs font-semibold uppercase tracking-[0.28em] text-paper/85 underline-offset-4 transition hover:text-paper hover:underline"
              >
                Read the books
              </a>
            </div>
          </motion.div>
        </div>

        {/* Pagination dots */}
        <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center gap-2 sm:bottom-8">
          {discoverSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show slide ${i + 1} of ${discoverSlides.length}`}
              aria-current={i === index}
              className={cn(
                'h-1.5 rounded-full transition-all duration-500',
                i === index
                  ? 'w-8 bg-volta-gold shadow-[0_0_12px_rgba(244,180,0,0.7)]'
                  : 'w-1.5 bg-paper/40 hover:bg-paper/60'
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
