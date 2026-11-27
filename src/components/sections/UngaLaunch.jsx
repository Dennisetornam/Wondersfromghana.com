import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiOutlineCalendar,
  HiOutlineLocationMarker,
  HiOutlineColorSwatch,
  HiOutlineSparkles,
  HiOutlineExternalLink,
  HiOutlineZoomIn,
  HiX,
} from 'react-icons/hi';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { Button } from '../ui/Button';
import { BubbleField } from '../animations/BubbleField';
import { ungaLaunch, googleCalendarUrl } from '../../data/unga';

/**
 * UngaLaunch — the Wonders book-series launch at UNGA81 (24 Sep 2026).
 *
 * Desktop: official-programme flyer left, event details card right.
 * Mobile:  flyer, then the card. Tapping the flyer opens a lightbox so the
 * fine print (honorees, partners, programme items) is readable.
 */
export function UngaLaunch() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const { date, venue } = ungaLaunch;

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e) => e.key === 'Escape' && setLightboxOpen(false);
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [lightboxOpen]);

  return (
    <section
      id="unga-launch"
      className="section-contain relative isolate overflow-hidden bg-gradient-to-b from-paper via-[#E7F5F6] to-paper py-20 sm:py-24 lg:py-28"
      aria-label="UNGA81 launch of the Wonders book series and naming ceremony"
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
          <Eyebrow>{ungaLaunch.eyebrow}</Eyebrow>
          <RevealText
            as="h2"
            className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight text-ink-90"
          >
            {ungaLaunch.headline}
          </RevealText>
          <p className="mt-4 font-display text-lg italic text-ink-70 sm:text-xl">
            {ungaLaunch.subhead}
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-body-lg leading-relaxed text-ink-70">
            {ungaLaunch.convening}
          </p>
        </div>

        {/* ─── FLYER · DETAILS ─── */}
        <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 items-start gap-8 sm:mt-14 md:grid-cols-[0.95fr_1.05fr] md:gap-8 lg:gap-12">
          {/* ── OFFICIAL PROGRAMME FLYER ── */}
          <motion.button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open the official programme flyer full size"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="group relative mx-auto block w-full max-w-md overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-prayer-aubergine/40 via-white to-volta-gold/35 p-1.5 shadow-[0_30px_70px_-20px_rgba(10,37,64,0.45)] transition-transform duration-500 hover:-translate-y-1 md:max-w-none sm:rounded-[2rem]"
          >
            <div className="relative overflow-hidden rounded-[1.15rem] bg-white sm:rounded-[1.65rem]">
              <img
                src={ungaLaunch.flyer.webp}
                alt={ungaLaunch.flyer.alt}
                decoding="async"
                draggable="false"
                className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
              <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-deep/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-paper backdrop-blur-md sm:bottom-4 sm:right-4">
                <HiOutlineZoomIn size={13} />
                Tap to enlarge
              </span>
            </div>
          </motion.button>

          {/* ── EVENT DETAILS CARD ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[1.5rem] bg-white p-6 shadow-[0_25px_60px_-25px_rgba(10,37,64,0.35)] ring-1 ring-line sm:rounded-[2rem] sm:p-8"
          >
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-deep via-shallow to-deep"
            />

            <div className="inline-flex max-w-full items-center gap-2 rounded-2xl bg-deep px-3.5 py-1.5 text-[10px] font-bold uppercase leading-snug tracking-[0.18em] text-paper shadow-soft sm:rounded-full sm:text-[11px] sm:tracking-[0.24em]">
              <HiOutlineSparkles size={13} className="shrink-0 text-volta-gold" />
              <span>{ungaLaunch.campaign}</span>
            </div>

            <p className="mt-5 text-base leading-relaxed text-ink-70 sm:text-lg">
              {ungaLaunch.description}
            </p>

            {/* Key details */}
            <dl className="mt-6 divide-y divide-line rounded-2xl bg-paper/70 ring-1 ring-line">
              <DetailRow icon={<HiOutlineCalendar size={18} />} label="When" accent="text-volta-red">
                <span className="block font-semibold text-ink-90">{date.display}</span>
                <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-ink-70">
                  {date.time}
                  <span className="rounded-full bg-volta-red/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-volta-red">
                    {date.timeNote}
                  </span>
                </span>
              </DetailRow>
              <DetailRow icon={<HiOutlineLocationMarker size={18} />} label="Where" accent="text-river">
                <span className="block font-semibold text-ink-90">{venue.name}</span>
                <span className="block text-ink-70">{venue.place}</span>
                <span className="block text-ink-50">{venue.address}</span>
              </DetailRow>
              <DetailRow icon={<HiOutlineColorSwatch size={18} />} label="Dress code" accent="text-prayer-aubergine">
                <span className="block text-ink-90">{ungaLaunch.dressCode}</span>
              </DetailRow>
            </dl>

            {/* Actions */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                as="a"
                href={ungaLaunch.rsvpUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
                magnetic={false}
                iconRight={<span aria-hidden>→</span>}
                className="w-full sm:w-auto"
              >
                RSVP
              </Button>
              <Button
                as="a"
                href={ungaLaunch.programmeUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghostDark"
                size="lg"
                magnetic={false}
                iconRight={<HiOutlineExternalLink size={16} />}
                className="w-full sm:w-auto"
              >
                View Programme
              </Button>
            </div>
            <a
              href={googleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-70 underline decoration-volta-gold/60 underline-offset-4 transition hover:text-volta-red"
            >
              <HiOutlineCalendar size={15} />
              Add to calendar
            </a>

            {/* People & partners */}
            <div className="mt-7 grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-50">
                  Co-authors
                </div>
                <ul className="mt-2 space-y-1.5 text-sm leading-snug text-ink-90">
                  {ungaLaunch.authors.map((a) => (
                    <li key={a.name} className="font-semibold">{a.name}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-50">
                  Presented by
                </div>
                <ul className="mt-2 space-y-1.5 text-sm leading-snug text-ink-70">
                  {ungaLaunch.partners.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-volta-gold" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ─── LIGHTBOX ─── */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setLightboxOpen(false)}
              className="absolute inset-0 bg-deep/90 backdrop-blur-md"
            />
            <motion.figure
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex max-h-[92vh] w-full max-w-[720px] justify-center"
            >
              <img
                src={ungaLaunch.flyer.webp}
                alt={ungaLaunch.flyer.alt}
                className="block max-h-[92vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
                draggable="false"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close full flyer"
                className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-ink-90 shadow-lg transition hover:bg-white sm:right-4 sm:top-4"
              >
                <HiX size={20} />
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/** One row of the key-details list: icon · label · content. */
function DetailRow({ icon, label, accent, children }) {
  return (
    <div className="flex items-start gap-3 px-4 py-4 sm:gap-4 sm:px-5">
      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white ring-1 ring-line ${accent}`}>
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <dt className="text-[10px] font-bold uppercase tracking-[0.24em] text-ink-50">{label}</dt>
        <dd className="mt-1 text-sm leading-relaxed sm:text-[15px]">{children}</dd>
      </div>
    </div>
  );
}
