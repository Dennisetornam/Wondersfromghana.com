import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCalendar, HiOutlineSparkles, HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { BubbleField } from '../animations/BubbleField';
import { Sparkles } from '../animations/Sparkles';
import { WhatsAppButton } from '../ui/WhatsAppButton';
import { cn } from '../../lib/utils';
import { tone } from '../../lib/tones';
import { reminders } from '../../data/reminders';
import { calendar2027 } from '../../data/calendar2027';

// Dot + ring + glow use the brand accent. Text uses a brighter shade
// because the section sits on a dark navy gradient — dark green text on
// dark navy fails contrast badly. WCAG AA ≥ 4.5:1 against #0E3556.
const colorMap = {
  gold:  { ring: 'ring-volta-gold/40',   accent: 'text-[#FFD43A]', dot: 'bg-volta-gold',  glow: 'rgba(244,180,0,0.35)' },
  red:   { ring: 'ring-volta-red/40',    accent: 'text-[#FF8FA3]', dot: 'bg-volta-red',   glow: 'rgba(230,57,70,0.35)' },
  green: { ring: 'ring-volta-green/40',  accent: 'text-[#6BD080]', dot: 'bg-volta-green', glow: 'rgba(15,122,46,0.35)' },
  river: { ring: 'ring-river/40',        accent: 'text-shallow',   dot: 'bg-river',       glow: 'rgba(31,138,138,0.35)' },
};

/** Width of one card plus the gap — the distance between snap points. */
function cardStep(rail) {
  const card = rail.firstElementChild;
  if (!card) return Math.max(rail.clientWidth, 1);
  return Math.max(card.getBoundingClientRect().width + (parseFloat(getComputedStyle(rail).columnGap) || 0), 1);
}

/**
 * Upcoming Wonders — a horizontal, snap-scrolling card rail.
 *   · Desktop: three cards per view, arrow buttons step one card at a time.
 *   · Tablet: two per view. Phone: one card plus a peek of the next, swipe
 *     to move, dots show the position.
 * Pure CSS scroll-snap — no carousel library, no work while idle; the scroll
 * listener is passive and rAF-throttled and only sets state on change.
 */
export function Reminder() {
  const railRef = useRef(null);
  const frame = useRef(0);
  const [pos, setPos] = useState({ index: 0, atStart: true, atEnd: false });

  const measure = useCallback(() => {
    frame.current = 0;
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const atEnd = el.scrollLeft >= max - 4;
    const next = {
      // At the far end the last card is in view even if it can't reach the left edge
      index: atEnd ? reminders.length - 1 : Math.round(el.scrollLeft / cardStep(el)),
      atStart: el.scrollLeft <= 4,
      atEnd,
    };
    setPos((prev) =>
      prev.index === next.index && prev.atStart === next.atStart && prev.atEnd === next.atEnd ? prev : next
    );
  }, []);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return undefined;
    const onScroll = () => {
      if (!frame.current) frame.current = requestAnimationFrame(measure);
    };
    measure();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [measure]);

  const scrollToIndex = (i) => {
    const el = railRef.current;
    const card = el?.children[i];
    if (card) el.scrollTo({ left: card.offsetLeft - el.firstElementChild.offsetLeft, behavior: 'smooth' });
  };
  // Arrows move one card from wherever the rail is; scroll-snap settles it.
  const step = (dir) => {
    const el = railRef.current;
    if (el) el.scrollBy({ left: dir * cardStep(el), behavior: 'smooth' });
  };

  return (
    <section
      id="reminder"
      className="section-contain relative isolate overflow-hidden bg-gradient-to-b from-[#0A2540] via-[#0E3556] to-[#1F4E6E] py-20 text-paper sm:py-24 lg:py-32"
      aria-label="Upcoming Wonders"
    >
      <BubbleField count={18} seed={51} tint="rgba(255,255,255,0.5)" />
      <Sparkles count={28} seed={91} color="#F5C842" className="opacity-70" />

      {/* Soft warm glow at the top */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 opacity-50"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(244,180,0,0.25), transparent 70%)',
        }}
      />

      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow light>Mark Your Calendar</Eyebrow>
          <RevealText
            as="h2"
            className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight"
          >
            Upcoming Wonders.
          </RevealText>
          <p className="mt-5 text-body-lg leading-relaxed text-paper/80">
            Family experiences born from the series — online, at the UN, across 7 cities, and in Ghana.
          </p>
        </div>

        {/* Toolbar — count + arrows */}
        <div className="mx-auto mt-12 flex max-w-6xl items-center justify-between gap-4 sm:mt-14">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-paper/60">
            {reminders.length} upcoming
            <span className="ml-2 font-medium normal-case tracking-normal text-paper/45 sm:hidden">· swipe to see more</span>
          </p>
          <div className="hidden items-center gap-2 sm:flex">
            <RailButton label="Previous event" disabled={pos.atStart} onClick={() => step(-1)}>
              <HiChevronLeft size={22} />
            </RailButton>
            <RailButton label="Next event" disabled={pos.atEnd} onClick={() => step(1)}>
              <HiChevronRight size={22} />
            </RailButton>
          </div>
        </div>

        {/* Rail */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-5 max-w-6xl"
        >
          <ul
            ref={railRef}
            tabIndex={0}
            aria-label="Upcoming Wonders events"
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-4 pt-1 [scrollbar-width:none] focus-visible:outline-none sm:gap-6 [&::-webkit-scrollbar]:hidden"
          >
            {reminders.map((r) => {
              const c = colorMap[r.color] || colorMap.gold;
              return (
                <li
                  key={r.id}
                  className="flex w-[86%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
                >
                  <article
                    className={`relative flex w-full flex-col overflow-hidden rounded-3xl bg-white/[0.06] p-6 ring-1 backdrop-blur-xl shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)] sm:p-7 ${c.ring}`}
                  >
                    {/* Accent glow halo behind the card */}
                    <div
                      aria-hidden
                      className="absolute -inset-px rounded-3xl opacity-60 blur-3xl"
                      style={{ background: `radial-gradient(ellipse at top left, ${c.glow}, transparent 60%)` }}
                    />

                    <div className="relative flex h-full flex-col">
                      {/* Date strip */}
                      <div className={`inline-flex max-w-full flex-wrap items-center gap-2 self-start rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ring-1 ring-white/15 ${c.accent}`}>
                        <span className="relative grid h-2 w-2 place-items-center">
                          <span className={`absolute inset-0 animate-ping rounded-full ${c.dot} opacity-70`} />
                          <span className={`relative h-2 w-2 rounded-full ${c.dot}`} />
                        </span>
                        <HiOutlineCalendar size={12} />
                        <span>{r.dates}</span>
                      </div>

                      <div className="mt-4 text-[10px] font-bold uppercase tracking-[0.24em] text-paper/55">
                        {r.eyebrow}
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-light leading-tight tracking-display-tight sm:text-2xl">
                        {r.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-paper/80 sm:text-[15px]">
                        {r.description}
                      </p>

                      {r.tags?.length > 0 && (
                        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tags">
                          {r.tags.map((t) => (
                            <li
                              key={t}
                              className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-paper/90 ring-1 ring-white/15"
                            >
                              {t}
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-auto pt-6 text-sm">
                        {r.cta ? (
                          <a
                            href={r.cta.href}
                            className={`inline-flex min-h-[44px] items-center gap-2 font-semibold underline decoration-white/30 underline-offset-4 transition hover:decoration-current ${c.accent}`}
                          >
                            <HiOutlineSparkles />
                            {r.cta.label}
                            <span aria-hidden>→</span>
                          </a>
                        ) : (
                          <span className="inline-flex min-h-[44px] items-center gap-2 text-paper/70">
                            <HiOutlineSparkles className={c.accent} />
                            More details coming soon
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </motion.div>

        {/* Position dots — phones and tablets */}
        <div className="mt-3 flex justify-center gap-1 lg:hidden">
          {reminders.map((r, i) => (
            <button
              key={r.id}
              type="button"
              onClick={() => scrollToIndex(i)}
              aria-label={`Show event ${i + 1} of ${reminders.length}: ${r.title}`}
              aria-current={i === pos.index ? 'true' : undefined}
              className="grid h-6 w-6 place-items-center"
            >
              <span
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  i === pos.index ? 'w-5 bg-volta-gold' : 'w-1.5 bg-paper/35'
                )}
              />
            </button>
          ))}
        </div>

        {/* ─── 2027 AT A GLANCE ─── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-14 max-w-6xl rounded-[1.75rem] bg-white/[0.05] p-6 ring-1 ring-white/10 backdrop-blur-xl sm:mt-16 sm:p-9"
          aria-labelledby="calendar-2027"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-volta-gold sm:text-[11px]">
                Rolled out at the UN · November 20, 2026
              </div>
              <h3 id="calendar-2027" className="mt-2 font-display text-3xl font-light leading-tight sm:text-4xl">
                {calendar2027.title}
              </h3>
            </div>
            <p className="max-w-sm font-display text-base italic text-paper/75 sm:text-right">{calendar2027.lead}</p>
          </div>

          <ol className="mt-7 grid gap-x-8 gap-y-1 md:grid-cols-2">
            {calendar2027.items.map((item) => {
              const t = tone(item.tone);
              const Row = item.href ? 'a' : 'div';
              return (
                <li key={item.title}>
                  <Row
                    {...(item.href ? { href: item.href } : {})}
                    className={cn(
                      'group grid grid-cols-[4px_6.5rem_1fr] items-start gap-x-3 rounded-xl py-3 pr-2 sm:grid-cols-[4px_7.5rem_1fr]',
                      item.href && 'transition hover:bg-white/[0.06]'
                    )}
                  >
                    <span aria-hidden className={cn('h-full min-h-[2.25rem] rounded-full', item.tone === 'deep' ? 'bg-shallow' : t.bar)} />
                    <span className="pt-0.5 text-xs font-bold uppercase tracking-[0.12em] text-paper/75">{item.dates}</span>
                    <span>
                      <span className="block font-display text-base font-semibold leading-snug text-paper sm:text-[17px]">
                        {item.title}
                        {item.href && <span aria-hidden className="ml-1.5 text-volta-gold transition group-hover:translate-x-0.5">→</span>}
                      </span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-paper/65">{item.note}</span>
                    </span>
                  </Row>
                </li>
              );
            })}
          </ol>

          <p className="mt-6 border-t border-white/10 pt-5 text-sm text-paper/70">
            Join us:{' '}
            <a
              href={`mailto:${calendar2027.contact}`}
              className="font-semibold text-paper underline decoration-volta-gold/60 underline-offset-4 transition hover:text-volta-gold"
            >
              {calendar2027.contact}
            </a>
          </p>
        </motion.div>

        <div className="mx-auto mt-10 flex max-w-2xl flex-col items-center gap-3 text-center">
          <p className="text-sm text-paper/70">
            New Wonders are added regularly. Join the community to be the first to know.
          </p>
          <WhatsAppButton size="md">Join the Wonders Community</WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

function RailButton({ label, disabled, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-paper ring-1 ring-white/20 backdrop-blur-md transition hover:bg-volta-gold hover:text-ink-90 hover:ring-volta-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volta-gold disabled:pointer-events-none disabled:opacity-35"
    >
      {children}
    </button>
  );
}
