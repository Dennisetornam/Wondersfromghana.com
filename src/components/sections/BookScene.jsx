import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookMockup } from '../ui/BookMockup';
import { RevealText } from '../ui/RevealText';
import { BubbleField } from '../animations/BubbleField';
import { Sparkles } from '../animations/Sparkles';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../lib/utils';
import { charSmallSrcSet, charVariant } from '../../lib/images';
import { ordersOpen } from '../../config/orders';

const themeStyles = {
  wish: {
    bg: 'bg-gradient-to-b from-paper via-[#FCE9E5] to-[#E8F4F8]',
    eyebrow: 'text-volta-red',
    title: 'text-ink-90',
    accent: 'text-wish-magenta',
    suspenseBg: 'bg-gradient-to-br from-wish-magenta/10 via-paper to-volta-gold/10',
    suspenseRing: 'ring-wish-magenta/30',
    suspenseAccent: 'text-wish-magenta',
  },
  prayer: {
    bg: 'bg-gradient-to-b from-[#E8F4F8] via-[#DBE5F2] to-[#E8DDF0]',
    eyebrow: 'text-prayer-aubergine',
    title: 'text-ink-90',
    accent: 'text-prayer-aubergine',
    suspenseBg: 'bg-gradient-to-br from-prayer-aubergine/10 via-paper to-prayer-lily/30',
    suspenseRing: 'ring-prayer-aubergine/30',
    suspenseAccent: 'text-prayer-aubergine',
  },
  miracle: {
    bg: 'bg-gradient-to-b from-[#E8DDF0] via-[#F5DCDC] to-[#FFF4DE]',
    eyebrow: 'text-volta-red',
    title: 'text-ink-90',
    accent: 'text-miracle-coral',
    suspenseBg: 'bg-gradient-to-br from-miracle-coral/15 via-paper to-miracle-gold/20',
    suspenseRing: 'ring-miracle-coral/30',
    suspenseAccent: 'text-miracle-coral',
  },
  family: {
    bg: 'bg-gradient-to-b from-[#FFF4DE] via-family-blush to-[#FFF4DE]',
    eyebrow: 'text-family-rose',
    title: 'text-ink-90',
    accent: 'text-family-rose',
    suspenseBg: 'bg-gradient-to-br from-family-pink/20 via-paper to-volta-gold/15',
    suspenseRing: 'ring-family-rose/30',
    suspenseAccent: 'text-family-rose',
  },
};

export function BookScene({ book, index }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const theme = themeStyles[book.id] || themeStyles.wish;
  const reverse = index % 2 === 1;

  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      // Float the teaser image gently — only while this scene is on screen
      gsap.to('[data-teaser]', {
        y: -22,
        ease: 'sine.inOut',
        duration: 4,
        repeat: -1,
        yoyo: true,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          toggleActions: 'play pause resume pause',
        },
      });
      // Parallax on the suspense card
      gsap.from('[data-suspense-card]', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-suspense-card]',
          start: 'top 85%',
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id={`book-${book.id}`}
      ref={ref}
      className={cn('relative isolate overflow-hidden py-24 lg:py-32', theme.bg)}
      aria-label={`${book.title} — ${book.subtitle}`}
    >
      <BubbleField count={10} seed={index * 5 + 3} tint="rgba(255,255,255,0.6)" />
      {book.id === 'miracle' && <Sparkles count={22} seed={42} color="#F5C842" />}
      {book.id === 'family' && <Sparkles count={18} seed={57} color="#F7A8D8" />}

      <div className="container-x relative">
        <div className={cn('grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20', reverse && 'lg:[&>:first-child]:order-2')}>
          {/* Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8 }}
            >
              <div className={cn('inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em]', theme.eyebrow)}>
                <span className="h-px w-8 bg-current opacity-60" />
                <span>Book {book.number}</span>
              </div>

              <RevealText
                as="h2"
                className={cn('mt-5 block font-playful text-book-title leading-tight', theme.title)}
              >
                {book.title}
              </RevealText>

              <p className={cn('mt-3 font-display text-h3 italic', theme.accent)}>
                {book.tagline}
              </p>

              {/* Summary */}
              <RevealText
                as="p"
                className="mt-7 block max-w-prose text-body-lg leading-relaxed text-ink-70"
                stagger={0.012}
                duration={0.55}
              >
                {book.summary}
              </RevealText>

              {/* Themes */}
              <div className="mt-7 flex flex-wrap gap-2">
                {book.themes.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-white/70 px-3.5 py-1.5 text-xs font-medium text-ink-70 ring-1 ring-line backdrop-blur-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* UN rights this book brings to life */}
              {book.rights?.length > 0 && (
                <div className="mt-6">
                  <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-50">
                    Rights in this book · UN Convention on the Rights of the Child
                  </div>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {book.rights.map((r) => (
                      <li
                        key={r.art}
                        className="inline-flex items-center gap-1.5 rounded-full bg-deep px-3 py-1.5 text-xs font-semibold text-paper"
                      >
                        <span className="text-volta-gold">{r.art}</span>
                        <span aria-hidden className="text-paper/40">·</span>
                        {r.label}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Meta — pages / read time only once confirmed for a book */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-50">
                {[`Ages ${book.ages}`, book.pages && `${book.pages} pages`, book.readTime]
                  .filter(Boolean)
                  .map((m, i) => (
                    <span key={m} className="inline-flex items-center gap-5">
                      {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-ink-50/30" />}
                      {m}
                    </span>
                  ))}
              </div>
            </motion.div>

            {/* Suspense card — the cliffhanger that drives the purchase */}
            <motion.div
              data-suspense-card
              className={cn(
                'mt-10 rounded-[1.5rem] p-7 ring-1 backdrop-blur-md sm:p-8',
                theme.suspenseBg,
                theme.suspenseRing
              )}
            >
              <div className={cn('text-xs font-semibold uppercase tracking-[0.32em]', theme.suspenseAccent)}>
                {book.finale ? '· The Finale ·' : '· The Cliffhanger ·'}
              </div>
              <p className="mt-4 font-display text-h2 font-light italic leading-tight text-ink-90">
                &ldquo;{book.suspense}&rdquo;
              </p>
              <p className="mt-5 text-sm text-ink-50">
                {book.finale
                  ? `Find out in Book ${book.number}, the final book${ordersOpen.series ? ' — now open for pre-order' : ''}.`
                  : `Find out in Book ${book.number}${ordersOpen.series ? ' — now open for pre-order' : ''}.`}
              </p>
            </motion.div>
          </div>

          {/* Cover + teaser character */}
          <div className="relative mx-auto w-full max-w-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <BookMockup
                cover={book.cover}
                size={book.coverSize}
                alt={`${book.title} book cover`}
                accentColor={book.accentColor}
              />

              {/* Floating teaser character peeks beside the cover */}
              {book.teaserImage && (
                <motion.img
                  data-teaser
                  src={charVariant(book.teaserImage, 480)}
                  srcSet={charSmallSrcSet(book.teaserImage)}
                  sizes="170px"
                  alt=""
                  aria-hidden
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute -bottom-8 -right-8 w-[42%] max-w-[170px] select-none lg:-right-16 lg:w-[55%]"
                  draggable="false"
                  style={{
                    filter: `drop-shadow(0 18px 30px ${book.accentColorDark}55)`,
                  }}
                  initial={{ opacity: 0, y: 30, rotate: -8 }}
                  whileInView={{ opacity: 1, y: 0, rotate: -4 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.9 }}
                />
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
