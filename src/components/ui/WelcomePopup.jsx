import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiOutlineExternalLink, HiOutlineCalendar, HiOutlineLocationMarker, HiArrowRight, HiPlay } from 'react-icons/hi';
import { Button } from './Button';
import { scrollToSection } from './Deferred';
import { roadmap, roadmapWithStatus } from '../../data/roadmap';

const SEEN_KEY = 'wonders-welcome-seen';

/**
 * Welcome screen shown once per browser session: the next event on the
 * road map with its RSVP, and recaps of the most recent past events.
 * Both come from data/roadmap.js, so the pop-up moves on by itself as
 * each event's date passes.
 */
export function WelcomePopup() {
  const [open, setOpen] = useState(false);
  const steps = useMemo(() => roadmapWithStatus(), []);
  const next = steps.find((s) => s.status === 'next');
  const recaps = steps
    .filter((s) => s.status === 'done' && s.image && s.link)
    .reverse()
    .slice(0, 2);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === '1';
    } catch {
      // storage blocked — just show it
    }
    if (!seen) setOpen(true);
  }, []);

  function close() {
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      // ignore
    }
    setOpen(false);
  }

  // Close first, then glide to the section once the scroll lock is released.
  function goTo(e, href) {
    e.preventDefault();
    close();
    setTimeout(() => scrollToSection(href.slice(1)), 60);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (typeof document === 'undefined' || (!next && !recaps.length)) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <button
            type="button"
            aria-label="Close welcome message"
            onClick={close}
            className="absolute inset-0 h-full w-full cursor-default bg-deep/85 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-title"
            data-lenis-prevent
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[calc(100svh-2rem)] w-full max-w-2xl overflow-y-auto overflow-x-hidden overscroll-contain rounded-2xl [scrollbar-width:thin] bg-gradient-to-br from-deep via-[#13305A] to-[#3A2462] text-paper shadow-[0_40px_100px_-20px_rgba(0,0,0,0.7)] ring-1 ring-volta-gold/40 sm:rounded-3xl"
          >
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-volta-gold/20 blur-3xl" />
            <div aria-hidden className="flex h-1">
              <span className="flex-1 bg-volta-red" />
              <span className="flex-1 bg-volta-gold" />
              <span className="flex-1 bg-volta-green" />
            </div>

            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-ink-90 shadow-lg transition hover:bg-white sm:right-4 sm:top-5"
            >
              <HiX size={20} />
            </button>

            <div className="relative px-5 pb-5 pt-5 sm:px-8 sm:pb-6 sm:pt-6">
              <div className="flex items-center gap-3 pr-12">
                <span className="grid shrink-0 place-items-center rounded-xl bg-paper px-2 py-1">
                  <img
                    src="/images/logo/wonders-logo-final-220.webp"
                    alt="Wonders from Ghana's Volta River"
                    width={220}
                    height={130}
                    className="block h-8 w-auto sm:h-9"
                  />
                </span>
                <span className="text-[10px] font-bold uppercase leading-snug tracking-[0.2em] text-volta-gold sm:text-[11px]">
                  {roadmap.eyebrow}
                </span>
              </div>

              {/* ─── NEXT UP ─── */}
              {next && (
                <div className="mt-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-volta-gold px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-deep">
                    <span className="relative grid h-2 w-2 place-items-center">
                      <span className="absolute inset-0 animate-ping rounded-full bg-deep/50" />
                      <span className="relative h-1.5 w-1.5 rounded-full bg-deep" />
                    </span>
                    Next up
                  </span>
                  <h2 id="welcome-title" className="mt-3 font-display text-2xl font-light leading-tight sm:text-[1.75rem]">
                    {next.title}
                  </h2>
                  <ul className="mt-3 flex flex-wrap gap-2 text-xs font-semibold sm:text-sm">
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
                  <p className="mt-3 text-sm leading-relaxed text-paper/80 sm:text-base">{next.text}</p>
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                    {next.link && (
                      <Button
                        as="a"
                        href={next.link.href}
                        {...(next.link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        variant="primary"
                        size="lg"
                        magnetic={false}
                        iconRight={next.link.external ? <HiOutlineExternalLink size={17} /> : undefined}
                        className="w-full sm:w-auto"
                      >
                        {next.link.label === 'RSVP' ? 'RSVP Now' : next.link.label}
                      </Button>
                    )}
                    {!next.link && next.video && (
                      <Button
                        as="a"
                        href="#up-next"
                        onClick={(e) => goTo(e, '#up-next')}
                        variant="primary"
                        size="lg"
                        magnetic={false}
                        icon={<HiPlay size={17} />}
                        className="w-full sm:w-auto"
                      >
                        {next.video.cta || next.video.label}
                      </Button>
                    )}
                    <a
                      href={`#${roadmap.id}`}
                      onClick={(e) => goTo(e, `#${roadmap.id}`)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-sm font-semibold text-paper/85 underline decoration-volta-gold/60 underline-offset-4 transition hover:text-volta-gold"
                    >
                      See the full road map
                    </a>
                  </div>
                </div>
              )}

              {/* ─── RECENT RECAPS ─── */}
              {recaps.length > 0 && (
                <div className="mt-5 border-t border-white/10 pt-5">
                  {next ? (
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] text-paper/60 sm:text-[11px]">
                      Recent recaps
                    </h3>
                  ) : (
                    <h2 id="welcome-title" className="font-display text-2xl font-light">
                      Recent recaps
                    </h2>
                  )}
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {recaps.map((r) => (
                      <li key={r.title}>
                        <a
                          href={r.link.href}
                          {...(r.link.external
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : { onClick: (e) => goTo(e, r.link.href) })}
                          className="group flex h-full items-center gap-3 rounded-2xl bg-white/[0.07] p-2.5 ring-1 ring-white/10 transition hover:bg-white/[0.12] hover:ring-volta-gold/40"
                        >
                          <img
                            src={r.image}
                            alt=""
                            width={80}
                            height={80}
                            decoding="async"
                            className="h-16 w-16 shrink-0 rounded-xl object-cover sm:h-[72px] sm:w-[72px]"
                          />
                          <span className="min-w-0">
                            <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-volta-gold">
                              {r.when}
                              {r.place && ` · ${r.place}`}
                            </span>
                            <span className="mt-0.5 block text-sm font-semibold leading-snug text-paper">{r.title}</span>
                            <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-paper/70 transition group-hover:text-volta-gold">
                              {r.link.label}
                              {r.link.external ? (
                                <HiOutlineExternalLink size={12} aria-hidden />
                              ) : (
                                <HiArrowRight size={12} aria-hidden />
                              )}
                            </span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-4 flex justify-center">
                <button
                  type="button"
                  onClick={close}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-semibold text-paper/80 ring-1 ring-white/20 transition hover:bg-white/10 hover:text-paper"
                >
                  Explore Wonders
                  <HiArrowRight size={15} aria-hidden />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
