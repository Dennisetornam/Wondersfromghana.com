import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HiOutlineCalendar,
  HiOutlineLocationMarker,
  HiOutlineSparkles,
  HiOutlineMail,
  HiOutlineZoomIn,
  HiOutlineDownload,
  HiOutlineBookOpen,
  HiOutlineExternalLink,
  HiOutlineSun,
  HiOutlineMusicNote,
  HiOutlinePencilAlt,
} from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { Button } from '../ui/Button';
import { PhotoLightbox } from '../ui/PhotoLightbox';
import { BubbleField } from '../animations/BubbleField';
import { cn } from '../../lib/utils';
import { tone } from '../../lib/tones';
import { community } from '../../data/community';
import { wonderWeek, wonderWeekCalendarUrl } from '../../data/wonderWeek';

const EASE = [0.16, 1, 0.3, 1];
const TEXT_LINK =
  'inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink-70 underline decoration-volta-gold/60 underline-offset-4 transition hover:text-ink-90';
const LAUNCH_ICONS = {
  breakfast: HiOutlineSun,
  calendar: HiOutlineCalendar,
  performance: HiOutlineMusicNote,
  petition: HiOutlinePencilAlt,
};

/**
 * Not rendered since 27 Nov 2026 — the week has taken place and UpNext.jsx
 * took its spot (it keeps a #wonder-week anchor). Kept for reference.
 *
 * WonderWeek — the "7 Days of Wonder" pilot & launch (15–22 Nov 2026),
 * online and at the UN. Section id stays `wonder-week` so existing links work.
 *
 * Desktop: brochure cover + brochure pages left, programme card right, then
 * the Launch Day band and the RSVP block. Mobile stacks in that order.
 */
export function WonderWeek() {
  const [viewing, setViewing] = useState(null);
  const { images, venue, brochure, launchDay, hostQuote } = wonderWeek;
  const [cover, ...pages] = images;
  const mailto = `mailto:${wonderWeek.enquiryEmail}?subject=${encodeURIComponent('Week of Wonders — 15–22 November 2026')}`;

  return (
    <section
      id={wonderWeek.id}
      // z-10 keeps the booking area above the decorative SwimmingLayer (z-5)
      className="section-contain relative isolate z-10 overflow-hidden bg-gradient-to-b from-paper via-[#ECF1FF] to-paper py-20 sm:py-24 lg:py-28"
      aria-label="Week of Wonders — 7 Days of Wonder, 15 to 22 November 2026"
    >
      <BubbleField count={12} seed={63} tint="rgba(107,58,138,0.28)" />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-2/3 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 0%, rgba(107,58,138,0.16), transparent 70%)',
        }}
      />

      <div className="container-x relative">
        {/* ─── HEADER ─── */}
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>{wonderWeek.eyebrow}</Eyebrow>
          <RevealText
            as="h2"
            className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight text-ink-90"
          >
            {wonderWeek.headline}
          </RevealText>
          <p className="mt-4 font-display text-lg italic text-ink-70 sm:text-xl">{wonderWeek.subhead}</p>
          <p className="mx-auto mt-5 max-w-2xl text-body-lg leading-relaxed text-ink-70">{wonderWeek.intro}</p>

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

        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 items-start gap-8 sm:mt-14 md:grid-cols-[0.92fr_1.08fr] lg:gap-12">
          {/* ─── BROCHURE ─── */}
          <div className="mx-auto w-full max-w-md space-y-5 md:max-w-none">
            <motion.button
              type="button"
              onClick={() => setViewing(0)}
              aria-label="Open the Week of Wonders brochure cover full size"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, ease: EASE }}
              className="group relative block w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-prayer-aubergine/40 via-white to-volta-gold/35 p-1.5 shadow-[0_30px_70px_-20px_rgba(10,37,64,0.45)] transition-transform duration-500 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volta-gold sm:rounded-[2rem]"
            >
              <span className="relative block overflow-hidden rounded-[1.15rem] bg-deep sm:rounded-[1.65rem]">
                <img
                  src={cover.src}
                  srcSet={`${cover.srcSm} 600w, ${cover.src} 1100w`}
                  sizes="(min-width: 1152px) 520px, (min-width: 768px) 44vw, 92vw"
                  width={cover.width}
                  height={cover.height}
                  alt={cover.alt}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <ZoomChip />
              </span>
            </motion.button>

            {/* Brochure pages + PDF download */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
              className="overflow-hidden rounded-[1.25rem] bg-white shadow-[0_20px_50px_-25px_rgba(10,37,64,0.4)] ring-1 ring-line sm:rounded-[1.5rem]"
            >
              <div className="grid grid-cols-2 gap-2 bg-paper p-2">
                {pages.map((p, i) => (
                  <button
                    key={p.src}
                    type="button"
                    onClick={() => setViewing(i + 1)}
                    aria-label={`Open brochure page: ${p.caption}`}
                    className="group relative block overflow-hidden rounded-xl bg-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volta-gold"
                  >
                    <img
                      src={p.srcSm}
                      width={600}
                      height={776}
                      alt={p.alt}
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                      className="block aspect-[4/3] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/85 to-transparent px-2.5 pb-2 pt-6 text-left text-[11px] font-semibold leading-tight text-paper">
                      {p.caption.split(' — ')[0]}
                    </span>
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3.5 sm:px-5">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-prayer-aubergine/10 text-prayer-aubergine">
                    <HiOutlineBookOpen size={18} aria-hidden />
                  </span>
                  <div className="leading-tight">
                    <div className="text-sm font-semibold text-ink-90">Week of Wonders brochure</div>
                    <div className="text-xs text-ink-50">{brochure.pdfSizeLabel}</div>
                  </div>
                </div>
                <a
                  href={brochure.pdf}
                  download="Week of Wonders brochure.pdf"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-ink-90/5 px-4 text-sm font-semibold text-ink-90 ring-1 ring-ink-90/15 transition hover:bg-ink-90/10"
                >
                  <HiOutlineDownload size={16} aria-hidden />
                  Download
                </a>
              </div>
            </motion.div>
          </div>

          {/* ─── PROGRAMME CARD ─── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
            className="relative overflow-hidden rounded-[1.5rem] bg-white p-6 shadow-[0_25px_60px_-25px_rgba(10,37,64,0.35)] ring-1 ring-line sm:rounded-[2rem] sm:p-8"
          >
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-prayer-aubergine via-volta-gold to-shallow"
            />

            <div className="inline-flex max-w-full items-center gap-2 rounded-2xl bg-deep px-3.5 py-1.5 text-[10px] font-bold uppercase leading-snug tracking-[0.16em] text-paper shadow-soft sm:text-[11px] sm:tracking-[0.2em]">
              <HiOutlineSparkles size={13} className="shrink-0 text-volta-gold" aria-hidden />
              <span>{wonderWeek.campaign}</span>
            </div>

            <div className="mt-6 divide-y divide-line rounded-2xl bg-paper/70 ring-1 ring-line">
              <DetailRow icon={<HiOutlineCalendar size={18} />} label="When" accent="text-volta-red">
                <span className="block font-semibold text-ink-90">{wonderWeek.dates}</span>
                <span className="block text-ink-50">{wonderWeek.datesNote}</span>
              </DetailRow>
              <DetailRow icon={<HiOutlineLocationMarker size={18} />} label="Where" accent="text-river">
                <span className="block font-semibold text-ink-90">{venue.name}</span>
                <span className="block text-ink-70">{venue.place}</span>
              </DetailRow>
            </div>

            <h3 className="mt-7 text-[10px] font-bold uppercase tracking-[0.24em] text-ink-50">The Programme</h3>
            <ol className="mt-3 space-y-2">
              {wonderWeek.programme.map((p) => {
                const t = tone(p.tone);
                return (
                  <li
                    key={p.day}
                    className={cn(
                      'relative overflow-hidden rounded-xl py-2.5 pl-5 pr-3 ring-1',
                      p.highlight ? 'bg-volta-gold/15 ring-volta-gold/50' : 'bg-paper/60 ring-line'
                    )}
                  >
                    <span aria-hidden className={cn('absolute inset-y-0 left-0 w-1.5', t.bar)} />
                    <div className={cn('text-[10px] font-bold uppercase tracking-[0.14em]', t.text)}>{p.day}</div>
                    <div className="mt-0.5 font-display text-base font-semibold leading-snug text-ink-90 sm:text-[17px]">
                      {p.title}
                    </div>
                    {p.note && <p className="mt-1 text-[13px] leading-snug text-ink-70 sm:text-sm">{p.note}</p>}
                  </li>
                );
              })}
            </ol>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                as="a"
                href={wonderWeek.rsvpUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
                magnetic={false}
                iconRight={<HiOutlineExternalLink size={16} />}
                className="w-full sm:w-auto"
              >
                RSVP Now
              </Button>
              <Button
                as="a"
                href={brochure.pdf}
                download="Week of Wonders brochure.pdf"
                variant="ghostDark"
                size="lg"
                magnetic={false}
                icon={<HiOutlineDownload size={17} />}
                className="w-full sm:w-auto"
              >
                Download Brochure
              </Button>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-6">
              <a href={wonderWeekCalendarUrl()} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
                <HiOutlineCalendar size={15} aria-hidden />
                Add to calendar
              </a>
              <a href={mailto} className={TEXT_LINK}>
                <HiOutlineMail size={15} aria-hidden />
                Enquire by email
              </a>
            </div>
          </motion.div>
        </div>

        {/* ─── LAUNCH DAY AT THE UN ─── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mx-auto mt-10 max-w-6xl rounded-[1.5rem] bg-white p-6 ring-1 ring-line shadow-[0_25px_60px_-30px_rgba(10,37,64,0.35)] sm:mt-12 sm:rounded-[2rem] sm:p-9"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#8A6500] sm:text-[11px]">
                {launchDay.context}
              </div>
              <h3 className="mt-2 font-display text-2xl font-light leading-tight text-ink-90 sm:text-3xl">
                {launchDay.title}
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-full bg-volta-gold/15 px-3.5 py-1.5 text-sm font-semibold text-ink-90 ring-1 ring-volta-gold/40 sm:self-auto">
              <HiOutlineCalendar size={15} className="text-[#8A6500]" aria-hidden />
              {launchDay.date}
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-70 sm:text-lg">{launchDay.intro}</p>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2">
            {launchDay.items.map((item) => {
              const Icon = LAUNCH_ICONS[item.key] || HiOutlineSparkles;
              return (
                <li key={item.key} className="flex gap-4 rounded-2xl bg-paper/70 p-4 ring-1 ring-line sm:p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-deep text-volta-gold">
                    <Icon size={20} aria-hidden />
                  </span>
                  <div>
                    <div className="font-display text-lg font-semibold leading-tight text-ink-90">{item.title}</div>
                    <p className="mt-1 text-sm leading-relaxed text-ink-70">{item.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </motion.div>

        {/* ─── RSVP BLOCK ─── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative mx-auto mt-10 max-w-6xl overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-deep via-[#1C2C63] to-[#4A2A6B] p-6 text-paper shadow-[0_35px_80px_-30px_rgba(10,37,64,0.7)] ring-1 ring-volta-gold/30 sm:mt-12 sm:rounded-[2rem] sm:p-9 lg:p-11"
          aria-labelledby="wonder-week-rsvp"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-volta-gold/25 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-volta-gold/70 to-transparent"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-volta-gold/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-volta-gold ring-1 ring-volta-gold/40 sm:text-[11px]">
                <span className="relative grid h-2 w-2 place-items-center">
                  <span className="absolute inset-0 animate-ping rounded-full bg-volta-gold opacity-70" />
                  <span className="relative h-2 w-2 rounded-full bg-volta-gold" />
                </span>
                RSVP · Week of Wonders
              </div>
              <h3
                id="wonder-week-rsvp"
                className="mt-4 font-display text-2xl font-light leading-tight tracking-display-tight sm:text-3xl lg:text-4xl"
              >
                Reserve your place at the Week of Wonders.
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper/80 sm:text-base">
                Join us online and at the UN in New York for 7 Days of Wonder. Bookings are handled by the
                African-U.S. Presidential Forum.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2 text-xs font-semibold sm:text-sm">
                <li className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 ring-1 ring-white/15">
                  <HiOutlineCalendar size={14} className="shrink-0 text-volta-gold" aria-hidden />
                  {wonderWeek.dates}
                </li>
                <li className="inline-flex items-center gap-1.5 rounded-2xl bg-white/10 px-3 py-1.5 ring-1 ring-white/15 sm:rounded-full">
                  <HiOutlineLocationMarker size={14} className="shrink-0 text-volta-gold" aria-hidden />
                  Online &amp; at the UN, New York
                </li>
              </ul>
              <a
                href={community.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#5BEA92] underline decoration-[#25D366]/50 underline-offset-4 transition hover:text-[#8BF3B4]"
              >
                <FaWhatsapp size={16} aria-hidden />
                Can&apos;t make it? Join the community for live updates
              </a>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button
                as="a"
                href={wonderWeek.rsvpUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="xl"
                magnetic={false}
                iconRight={<HiOutlineExternalLink size={18} />}
                className="w-full sm:w-auto lg:w-full"
              >
                RSVP Now
              </Button>
              <Button
                as="a"
                href={brochure.pdf}
                download="Week of Wonders brochure.pdf"
                variant="ghost"
                size="lg"
                magnetic={false}
                icon={<HiOutlineDownload size={17} />}
                className="w-full sm:w-auto lg:w-full"
              >
                Download Brochure
              </Button>
              <p className="text-center text-xs text-paper/55 sm:self-center lg:self-auto">
                Opens {wonderWeek.rsvpHost}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <PhotoLightbox
        photos={images}
        index={viewing}
        onClose={() => setViewing(null)}
        onChange={setViewing}
      />
    </section>
  );
}

function ZoomChip() {
  return (
    <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-deep/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-paper backdrop-blur-md sm:bottom-4 sm:right-4">
      <HiOutlineZoomIn size={13} aria-hidden />
      Tap to enlarge
    </span>
  );
}

/** One row of the key details: icon · label · content. */
function DetailRow({ icon, label, accent, children }) {
  return (
    <div className="flex items-start gap-3 px-4 py-4 sm:gap-4 sm:px-5">
      <span aria-hidden className={`grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white ring-1 ring-line ${accent}`}>
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-50">{label}</div>
        <div className="mt-1 text-sm leading-relaxed sm:text-[15px]">{children}</div>
      </div>
    </div>
  );
}
