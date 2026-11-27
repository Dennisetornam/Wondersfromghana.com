import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiOutlineCalendar, HiOutlineSparkles } from 'react-icons/hi';
import { Button } from './Button';
import { scrollToSection } from './Deferred';
import { reminders } from '../../data/reminders';

// Bumped to v2 — content has changed substantially since first launch.
// Previous dismissals shouldn't suppress the new lineup.
const STORAGE_KEY = 'wfg-reminder-dismissed-v2';

/**
 * Hook-style modal that auto-opens 4s after page load on a visitor's
 * FIRST visit. Sets a localStorage flag on dismissal so returning
 * visitors are not nagged. Shows the next upcoming reminder + a
 * "View Details" CTA that smooth-scrolls to the on-page Reminder section.
 */
export function ReminderPopup() {
  const [open, setOpen] = useState(false);
  const upcoming = reminders[0]; // for now we always show the first/next

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
    } catch {
      /* localStorage may be unavailable (private mode, etc.) — just don't show */
      return;
    }
    const t = window.setTimeout(() => setOpen(true), 4000);
    return () => window.clearTimeout(t);
  }, []);

  function dismiss() {
    setOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* ignore */
    }
  }

  function viewDetails() {
    dismiss();
    // Small delay so the close animation can run before scroll
    window.setTimeout(() => scrollToSection('reminder'), 250);
  }

  if (typeof document === 'undefined' || !upcoming) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop — clickable to dismiss, darker so the centered card pops */}
          <motion.div
            className="fixed inset-0 z-[9990] bg-deep/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={dismiss}
            aria-hidden
          />

          {/* Hook card — bottom-right corner on desktop, bottom on mobile */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reminder-popup-title"
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-1/2 z-[9999] w-[calc(100%-1.5rem)] max-w-[420px] -translate-x-1/2 -translate-y-1/2 sm:max-w-xl"
          >
            <div className="relative max-h-[calc(100dvh-3rem)] overflow-y-auto overflow-x-hidden rounded-3xl bg-gradient-to-br from-deep via-[#0E3556] to-river p-6 text-paper shadow-2xl ring-1 ring-volta-gold/40 sm:max-h-[90vh] sm:p-10">
              {/* Warm glow — smaller on mobile so it doesn't overflow */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-60 blur-3xl sm:-right-10 sm:-top-10 sm:h-40 sm:w-40"
                style={{ background: 'radial-gradient(circle, rgba(244,180,0,0.5), transparent 70%)' }}
              />

              <button
                type="button"
                onClick={dismiss}
                aria-label="Close reminder"
                className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-paper/70 transition hover:bg-white/10 hover:text-paper"
              >
                <HiX size={18} />
              </button>

              {/* Header pill — slightly tighter on mobile so the title gets more room */}
              <div className="relative inline-flex items-center gap-2 rounded-full bg-volta-gold/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-volta-gold ring-1 ring-volta-gold/40 sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.28em]">
                <span className="relative grid h-2 w-2 place-items-center">
                  <span className="absolute inset-0 animate-ping rounded-full bg-volta-gold opacity-70" />
                  <span className="relative h-2 w-2 rounded-full bg-volta-gold" />
                </span>
                <HiOutlineSparkles size={12} />
                <span>{upcoming.eyebrow || 'Upcoming Wonder'}</span>
              </div>

              <h3
                id="reminder-popup-title"
                className="relative mt-3 font-display text-lg font-semibold leading-tight sm:mt-4 sm:text-3xl"
              >
                {upcoming.title}
              </h3>

              <div className="relative mt-3 inline-flex items-center gap-2 text-xs text-paper/85 sm:mt-4 sm:text-sm">
                <HiOutlineCalendar size={14} className="text-volta-gold" />
                <span className="font-medium">{upcoming.dates}</span>
              </div>

              <p className="relative mt-3 text-sm leading-relaxed text-paper/85 sm:mt-4 sm:text-base">
                {upcoming.description}
              </p>

              <div className="relative mt-5 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={viewDetails}
                  iconRight={<span>↓</span>}
                  magnetic={false}
                >
                  View Details
                </Button>
                <button
                  type="button"
                  onClick={dismiss}
                  className="text-sm font-medium text-paper/60 transition hover:text-paper"
                >
                  Not now
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
