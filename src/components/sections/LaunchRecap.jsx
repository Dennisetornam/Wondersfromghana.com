import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HiOutlineCalendar,
  HiOutlineLocationMarker,
  HiOutlineExternalLink,
  HiOutlinePhotograph,
  HiOutlineZoomIn,
} from 'react-icons/hi';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { Button } from '../ui/Button';
import { PhotoLightbox } from '../ui/PhotoLightbox';
import { BubbleField } from '../animations/BubbleField';
import { cn } from '../../lib/utils';
import { launchRecap } from '../../data/launchRecap';

// Bento placement per photo. Phones/tablets: 2 columns (feature 2×2, tall
// portrait beside two squares, then a pair). Desktop: 4 columns × 3 rows.
const TILE = [
  'col-span-2 row-span-2',
  'row-span-2',
  '',
  '',
  'lg:col-span-2',
  'lg:col-span-2',
];
const SIZES = [
  '(min-width: 1024px) 576px, 100vw',
  '(min-width: 1024px) 288px, 50vw',
  '(min-width: 1024px) 288px, 50vw',
  '(min-width: 1024px) 288px, 50vw',
  '(min-width: 1024px) 576px, 50vw',
  '(min-width: 1024px) 576px, 50vw',
];

/**
 * LaunchRecap — recap of the most recent past event (content in
 * data/launchRecap.js): six highlight photos, a link to the full set and a
 * link to the previous event's photos.
 */
export function LaunchRecap() {
  const [active, setActive] = useState(null);
  const { photos, more, earlier } = launchRecap;

  return (
    <section
      id={launchRecap.id}
      className="section-contain relative isolate overflow-hidden bg-gradient-to-b from-paper via-[#E7F5F6] to-paper py-20 sm:py-24 lg:py-28"
      aria-label={`${launchRecap.headline} — ${launchRecap.eyebrow}`}
    >
      <BubbleField count={12} seed={51} tint="rgba(31,138,138,0.35)" />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-2/3 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 0%, rgba(31,138,138,0.20), transparent 70%)',
        }}
      />

      <div className="container-x relative">
        {/* ─── HEADER ─── */}
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>{launchRecap.eyebrow}</Eyebrow>
          <RevealText
            as="h2"
            className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight text-ink-90"
          >
            {launchRecap.headline}
          </RevealText>
          <p className="mt-4 font-display text-lg italic text-ink-70 sm:text-xl">
            {launchRecap.subhead}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <MetaChip icon={<HiOutlineCalendar size={16} />} accent="text-volta-red">
              {launchRecap.date}
            </MetaChip>
            <MetaChip icon={<HiOutlineLocationMarker size={16} />} accent="text-river">
              {launchRecap.venue}
            </MetaChip>
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-body-lg leading-relaxed text-ink-70">
            {launchRecap.description}
          </p>
        </div>

        {/* ─── PHOTO BENTO ─── */}
        <div className="mx-auto mt-12 grid max-w-6xl auto-rows-[9.5rem] grid-cols-2 gap-2.5 sm:mt-14 sm:auto-rows-[12rem] sm:gap-3 lg:grid-cols-4 lg:grid-rows-[13rem_13rem_16rem] lg:gap-4">
          {photos.map((p, i) => (
            <motion.button
              key={p.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View photo ${i + 1} of ${photos.length}: ${p.caption}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.06 * i, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                'group relative overflow-hidden rounded-2xl bg-deep/10 shadow-[0_18px_40px_-22px_rgba(10,37,64,0.55)] ring-1 ring-black/5 sm:rounded-[1.35rem]',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volta-gold',
                TILE[i]
              )}
            >
              <img
                src={p.thumb}
                srcSet={p.srcSet ?? `${p.xs} 400w, ${p.thumb} 800w, ${p.src} 1600w`}
                sizes={SIZES[i]}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                draggable="false"
                style={{ objectPosition: p.focus }}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              {/* Hover: soft scrim + caption (desktop) */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-deep/75 via-deep/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <span className="pointer-events-none absolute inset-x-4 bottom-4 hidden translate-y-2 text-left text-sm font-semibold leading-snug text-paper opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 lg:block">
                {p.caption}
              </span>
              <span
                aria-hidden
                className="pointer-events-none absolute right-3 top-3 hidden h-9 w-9 place-items-center rounded-full bg-white/90 text-ink-90 opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 lg:grid"
              >
                <HiOutlineZoomIn size={17} />
              </span>

              {i === 0 && (
                <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-deep/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-paper backdrop-blur-md transition-opacity duration-300 sm:bottom-4 sm:left-4 lg:group-hover:opacity-0">
                  <HiOutlinePhotograph size={13} />
                  {photos.length} photos
                </span>
              )}
            </motion.button>
          ))}
        </div>

        {/* ─── VIEW MORE ─── */}
        <div className="mt-10 flex flex-col items-center gap-3 text-center sm:mt-12">
          <Button
            as="a"
            href={more.href}
            variant="primary"
            size="lg"
            magnetic={false}
            iconRight={<span aria-hidden>→</span>}
            className="w-full sm:w-auto"
          >
            {more.label}
          </Button>
          <p className="max-w-xl text-sm text-ink-50">{more.note}</p>
          {earlier && (
            <a
              href={earlier.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-ink-70 underline decoration-volta-gold/60 underline-offset-4 transition hover:text-ink-90"
            >
              {earlier.label}
              <HiOutlineExternalLink size={14} aria-hidden />
            </a>
          )}
        </div>

        {/* ─── CREDITS ─── */}
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 border-t border-line pt-8 text-center sm:grid-cols-2 sm:gap-10">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-50">
              Co-authors
            </div>
            <ul className="mt-2 space-y-1 text-sm font-semibold leading-snug text-ink-90">
              {launchRecap.authors.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-50">
              Presented by
            </div>
            <ul className="mt-2 space-y-1 text-sm leading-snug text-ink-70">
              {launchRecap.partners.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <PhotoLightbox
        photos={photos}
        index={active}
        onClose={() => setActive(null)}
        onChange={setActive}
      />
    </section>
  );
}

/** Small white pill with an icon — date / venue. Wraps to a rounded card on phones. */
function MetaChip({ icon, accent, children }) {
  return (
    <span className="inline-flex max-w-full items-center gap-2 rounded-2xl bg-white px-3.5 py-1.5 text-left text-xs font-semibold leading-snug text-ink-90 shadow-soft ring-1 ring-line sm:rounded-full sm:text-sm">
      <span className={cn('shrink-0', accent)}>{icon}</span>
      <span>{children}</span>
    </span>
  );
}
