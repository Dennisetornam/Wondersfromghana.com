import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HiCheck } from 'react-icons/hi';
import { Button } from '../ui/Button';
import { Eyebrow } from '../ui/Eyebrow';
import { BookMockup } from '../ui/BookMockup';
import { RevealText } from '../ui/RevealText';
import { BulkOrderModal } from '../ui/BulkOrderModal';
import { OrdersPausedNotice } from '../ui/OrdersPausedNotice';
import { ordersOpen } from '../../config/orders';
import { Sparkles } from '../animations/Sparkles';
import { books, bundle } from '../../data/books';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function TrilogyBundle() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [bulkOpen, setBulkOpen] = useState(false);

  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-bundle-book]',
        { y: 60, opacity: 0, rotate: 0 },
        {
          y: 0,
          opacity: 1,
          rotate: (i) => (i - (books.length - 1) / 2) * 5,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: ref.current, start: 'top 70%' },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="trilogy-bundle"
      ref={ref}
      className="relative isolate overflow-hidden bg-gradient-to-b from-deep via-[#1A2F52] to-[#2E1F4E] py-28 text-paper lg:py-40"
      aria-label={bundle.title}
    >
      {/* Glow background */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(245, 200, 66, 0.25), transparent 60%)',
        }}
      />
      <Sparkles count={40} seed={77} color="#F5C842" />
      <div className="grain" />

      {/* Two-column grid on desktop:
              LEFT  (col 1, row 1)  → Book covers fan + floor reflection
              RIGHT (col 2, spans both rows) → All the copy (eyebrow → headline → desc → perks)
              LEFT  (col 1, row 2)  → CTA stack (3 tiers)

          Mobile (single column) stacks in natural document order:
              Books → Copy → CTAs  (see → understand → act). */}
      <div className="container-x relative grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-x-16 lg:gap-y-4">
        {/* Books arc — LG: col 1 / row 1 · MOBILE: 1st in flow */}
        <div className="relative lg:col-start-1 lg:row-start-1">
          <div className="relative flex items-end justify-center gap-2 sm:gap-4 lg:gap-3">
            {books.map((b, i) => {
              // Inner two books sit forward and higher; outer two drop back
              const inner = i > 0 && i < books.length - 1;
              return (
              <motion.div
                key={b.id}
                data-bundle-book
                className="w-[24%] max-w-[140px] sm:max-w-[175px] md:max-w-[195px]"
                style={{
                  zIndex: inner ? 10 : 5,
                  marginBottom: inner ? '0' : '28px',
                }}
                whileHover={{ y: -10, scale: 1.04 }}
                transition={{ type: 'spring', stiffness: 250, damping: 22 }}
              >
                <BookMockup cover={b.cover} size={b.coverSize} alt={b.title} accentColor={b.accentColor} />
              </motion.div>
              );
            })}
          </div>

          {/* Floor reflection — tightened so the CTA sits closer to the covers */}
          <div
            aria-hidden
            className="mx-auto mt-3 h-12 w-[78%] max-w-[480px] rounded-full opacity-50 blur-2xl sm:mt-4 sm:h-14"
            style={{ background: 'radial-gradient(ellipse, rgba(245,200,66,0.55), transparent 70%)' }}
          />
        </div>

        {/* Copy — LG: col 2, spans both rows · MOBILE: 2nd in flow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-start"
        >
          <Eyebrow light>The Complete Series · 4 Books</Eyebrow>
          <RevealText
            as="h2"
            className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight"
          >
            Don&apos;t miss a wonder.
          </RevealText>
          <p className="mt-6 max-w-prose text-body-lg leading-relaxed text-paper/80">
            {bundle.description}
          </p>

          <ul className="mt-8 space-y-3">
            {bundle.perks.map((perk) => (
              <li key={perk} className="flex items-start gap-3 text-paper/85">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-volta-gold text-deep">
                  <HiCheck size={12} strokeWidth={3} />
                </span>
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* CTA — LG: col 1 / row 2 (under the books) · MOBILE: 3rd in flow.
            Bulk pre-order is the only purchase route; email is the fallback.
            While ordering is paused (src/config/orders.js) a notice shows instead. */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-center lg:col-start-1 lg:row-start-2 lg:text-left"
        >
          {!ordersOpen.series ? (
            <OrdersPausedNotice tone="dark" emailSubject="Wonders series" className="text-left" />
          ) : (
          <>
          <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-volta-gold/90 sm:text-[11px]">
            Bulk pre-orders · Schools, libraries &amp; event partners
          </div>
          <Button
            type="button"
            onClick={() => setBulkOpen(true)}
            variant="primary"
            size="xl"
            iconRight={<span>→</span>}
            magnetic={false}
            className="mt-4 w-full shadow-glow sm:w-auto"
          >
            Place a Bulk Pre-order
          </Button>
          <p className="mt-3 text-xs text-paper/65 sm:text-sm">
            Minimum 200 copies, in steps of 100.
          </p>
          <p className="mt-1 text-xs text-paper/55 sm:text-sm">
            Prefer email?{' '}
            <a
              href="mailto:info@wondersfromghana.com?subject=Bulk%20pre-order%20%E2%80%94%20Wonders%20series"
              className="font-semibold text-paper/80 underline decoration-volta-gold/60 underline-offset-4 transition hover:text-volta-gold"
            >
              info@wondersfromghana.com
            </a>
          </p>
          </>
          )}
        </motion.div>
      </div>

      {ordersOpen.series && (
        <BulkOrderModal open={bulkOpen} onClose={() => setBulkOpen(false)} product="Wonders series (4 books)" />
      )}
    </section>
  );
}
