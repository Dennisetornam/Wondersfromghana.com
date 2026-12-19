import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  HiOutlineCalendar,
  HiOutlineLocationMarker,
  HiOutlineExternalLink,
  HiArrowRight,
} from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { Button } from '../ui/Button';
import { StepVideo } from '../ui/StepVideo';
import { cn } from '../../lib/utils';
import { BubbleField } from '../animations/BubbleField';
import { community } from '../../data/community';
import { wonderWeek } from '../../data/wonderWeek';
import { roadmap, roadmapWithStatus, countdownLabel, stepCalendarUrl } from '../../data/roadmap';

const EASE = [0.16, 1, 0.3, 1];
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

/** { days: '11–12', month: 'DEC', year: '2026' } for a step with a start date. */
function dateParts(step) {
  if (!step.start) return null;
  const [y, m, d] = step.start.split('-').map(Number);
  const endDay = Number(step.end.split('-')[2]);
  const sameMonth = step.end.slice(0, 7) === step.start.slice(0, 7);
  return {
    days: step.end !== step.start && sameMonth ? `${d}–${endDay}` : String(d),
    month: MONTHS[m - 1],
    year: String(y),
  };
}

/**
 * UpNext — the next event on the road map with RSVP, a countdown and
 * add-to-calendar, then the events that follow. Reads data/roadmap.js, so
 * it moves on by itself as each date passes (replaces the November
 * Week of Wonders programme, which has taken place).
 */
export function UpNext() {
  const steps = useMemo(() => roadmapWithStatus(), []);
  const nextIndex = steps.findIndex((s) => s.status === 'next');
  const next = steps[nextIndex];
  const later = nextIndex < 0 ? [] : steps.slice(nextIndex + 1).filter((s) => !s.goal).slice(0, 3);
  const { hostQuote } = wonderWeek;

  if (!next) return null;
  const countdown = countdownLabel(next);
  const calendarUrl = stepCalendarUrl(next);
  const parts = dateParts(next);

  return (
    <section
      id="up-next"
      // z-10 keeps the cards above the decorative SwimmingLayer (z-5)
      className="section-contain relative isolate z-10 overflow-hidden bg-gradient-to-b from-paper via-[#ECF1FF] to-paper py-20 sm:py-24 lg:py-28"
      aria-labelledby="up-next-title"
    >
      {/* Older links and saved calendar entries point at #wonder-week */}
      <span id="wonder-week" aria-hidden className="absolute top-0" />
      <BubbleField count={12} seed={63} tint="rgba(107,58,138,0.28)" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-2/3 opacity-60"
        style={{ background: 'radial-gradient(ellipse 70% 55% at 50% 0%, rgba(107,58,138,0.16), transparent 70%)' }}
      />

      <div className="container-x relative">
        {/* ─── HEADER ─── */}
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Up next</Eyebrow>
          <RevealText
            as="h2"
            id="up-next-title"
            className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight text-ink-90"
          >
            Where the Wonders go next
          </RevealText>
          <p className="mt-4 font-display text-lg italic text-ink-70 sm:text-xl">
            {roadmap.eyebrow} · from the UN in New York to Accra and beyond
          </p>

          <figure className="mx-auto mt-7 max-w-2xl">
            <blockquote className="text-balance font-display text-xl italic leading-snug text-prayer-aubergine sm:text-2xl">
              &ldquo;{hostQuote.text}&rdquo;
            </blockquote>
            <figcaption className="mt-3 text-balance text-[11px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-ink-50 sm:text-xs">
              <span className="block">{hostQuote.by.join(' & ')}</span>
              <span className="mt-1 block text-[#8A6500]">{hostQuote.role}</span>
            </figcaption>
          </figure>
        </div>

        {/* ─── NEXT EVENT ─── */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative mx-auto mt-12 max-w-6xl overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-deep via-[#1C2C63] to-[#4A2A6B] p-6 text-paper shadow-[0_35px_80px_-30px_rgba(10,37,64,0.7)] ring-1 ring-volta-gold/30 sm:mt-14 sm:rounded-[2rem] sm:p-9 lg:p-11"
          aria-labelledby="up-next-event"
        >
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-volta-gold/25 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-volta-gold/70 to-transparent" />

          <div
            className={cn(
              'relative grid items-center gap-8 lg:gap-12',
              next.video ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)]' : 'md:grid-cols-[1fr_auto]'
            )}
          >
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-volta-gold/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-volta-gold ring-1 ring-volta-gold/40 sm:text-[11px]">
                  <span className="relative grid h-2 w-2 place-items-center">
                    <span className="absolute inset-0 animate-ping rounded-full bg-volta-gold opacity-70" />
                    <span className="relative h-2 w-2 rounded-full bg-volta-gold" />
                  </span>
                  Next up
                </span>
                {countdown && (
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-paper ring-1 ring-white/15">
                    {countdown}
                  </span>
                )}
              </div>

              <h3
                id="up-next-event"
                className="mt-4 font-display text-3xl font-light leading-tight tracking-display-tight sm:text-4xl lg:text-5xl"
              >
                {next.title}
              </h3>

              <ul className="mt-4 flex flex-wrap gap-2 text-xs font-semibold sm:text-sm">
                <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 ring-1 ring-white/15">
                  <HiOutlineCalendar size={14} className="shrink-0 text-volta-gold" aria-hidden />
                  {next.when}
                </li>
                {next.place && (
                  <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 ring-1 ring-white/15">
                    <HiOutlineLocationMarker size={14} className="shrink-0 text-volta-gold" aria-hidden />
                    {next.place}
                  </li>
                )}
              </ul>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/85 sm:text-lg">{next.text}</p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {next.link && (
                  <Button
                    as="a"
                    href={next.link.href}
                    {...(next.link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    variant="primary"
                    size="xl"
                    magnetic={false}
                    iconRight={next.link.external ? <HiOutlineExternalLink size={18} /> : undefined}
                    className="w-full sm:w-auto"
                  >
                    {next.link.label === 'RSVP' ? 'RSVP Now' : next.link.label}
                  </Button>
                )}
                {calendarUrl && (
                  <Button
                    as="a"
                    href={calendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ghost"
                    size="lg"
                    magnetic={false}
                    icon={<HiOutlineCalendar size={17} />}
                    className="w-full sm:w-auto"
                  >
                    Add to calendar
                  </Button>
                )}
              </div>

              <a
                href={community.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#5BEA92] underline decoration-[#25D366]/50 underline-offset-4 transition hover:text-[#8BF3B4]"
              >
                <FaWhatsapp size={16} aria-hidden />
                Can&apos;t make it? Join the community for live updates
              </a>
            </div>

            {/* A step with a video shows it here; otherwise the ticket stub —
                the date at a glance (tablet and up) */}
            {next.video ? (
              <StepVideo video={next.video} className="mx-auto max-w-2xl lg:max-w-none" />
            ) : parts && (
              <div
                aria-hidden
                className="hidden w-44 shrink-0 flex-col items-center rounded-2xl bg-paper px-5 py-6 text-center text-deep shadow-[0_20px_45px_-20px_rgba(0,0,0,0.6)] md:flex lg:w-52"
              >
                <span className="text-xs font-bold tracking-[0.3em] text-volta-red">{parts.month}</span>
                <span className="mt-1 font-display text-5xl font-semibold leading-none lg:text-6xl">{parts.days}</span>
                <span className="mt-2 text-sm font-semibold text-ink-50">{parts.year}</span>
                <span className="my-4 w-full border-t-2 border-dashed border-line" />
                <span className="text-sm font-semibold leading-snug">{next.place}</span>
              </div>
            )}
          </div>
        </motion.article>

        {/* ─── ALSO COMING UP ─── */}
        {later.length > 0 && (
          <div className="mx-auto mt-12 max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.24em] text-ink-50 sm:text-xs">Also coming up</h3>
              <a
                href={`#${roadmap.id}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink-70 underline decoration-volta-gold/60 underline-offset-4 transition hover:text-ink-90"
              >
                See the full road map
                <HiArrowRight size={14} aria-hidden />
              </a>
            </div>
            <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {later.map((s, i) => (
                <LaterCard key={s.title} step={s} index={i} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

function LaterCard({ step, index }) {
  const parts = dateParts(step);
  const calendarUrl = stepCalendarUrl(step);
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: EASE }}
      className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-line shadow-[0_20px_45px_-30px_rgba(10,37,64,0.45)]"
    >
      <div aria-hidden className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-deep text-paper">
        {parts ? (
          <>
            <span className="text-[10px] font-bold tracking-[0.2em] text-volta-gold">{parts.month}</span>
            <span className="font-display text-lg font-semibold leading-none">{parts.days}</span>
          </>
        ) : (
          <span className="px-1 text-center text-[10px] font-bold uppercase leading-tight text-volta-gold">{step.when}</span>
        )}
      </div>
      <div className="min-w-0">
        <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A6500] sm:text-[11px]">
          {step.when}
          {step.place && ` · ${step.place}`}
        </div>
        <div className="mt-1 font-display text-lg font-semibold leading-snug text-ink-90">{step.title}</div>
        <p className="mt-1 text-sm leading-relaxed text-ink-70">{step.text}</p>
        {calendarUrl && (
          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-ink-70 underline decoration-volta-gold/60 underline-offset-4 transition hover:text-ink-90"
          >
            <HiOutlineCalendar size={14} aria-hidden />
            Add to calendar
          </a>
        )}
      </div>
    </motion.li>
  );
}
