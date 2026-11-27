import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { cn } from '../../lib/utils';

/**
 * Full-screen photo viewer.
 *
 * `photos`  [{ src, alt, caption? }]
 * `index`   open photo index, or null when closed
 * `onClose` / `onChange(nextIndex)`
 * `pannable` show the image larger than the screen on phones/tablets so
 *            detailed artwork (maps) can be dragged around and read; fits
 *            the screen from lg up.
 *
 * Escape closes, arrow keys and horizontal swipes step through photos.
 */
export function PhotoLightbox({ photos, index, onClose, onChange, pannable = false }) {
  const open = index !== null && index !== undefined && photos[index];
  const count = photos.length;
  const touchX = useRef(null);

  const go = (step) => onChange?.((index + step + count) % count);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (count > 1 && e.key === 'ArrowRight') go(1);
      else if (count > 1 && e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index, count]);

  if (typeof document === 'undefined') return null;
  const photo = open ? photos[index] : null;

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null || count < 2 || pannable) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  return createPortal(
    <AnimatePresence>
      {photo && (
        <motion.div
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={photo.caption || photo.alt}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-deep/90 backdrop-blur-md"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo"
            className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-ink-90 shadow-lg transition hover:bg-white sm:right-5 sm:top-5"
          >
            <HiX size={20} />
          </button>

          <figure className="relative z-10 flex max-h-full w-full max-w-6xl flex-col items-center">
            {pannable ? (
              <div className="max-h-[calc(100vh-10rem)] w-full overflow-auto overscroll-contain rounded-xl shadow-2xl lg:w-auto lg:overflow-visible">
                <motion.img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  draggable="false"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  className="block h-auto w-[56rem] max-w-none lg:max-h-[calc(100vh-10rem)] lg:w-auto lg:max-w-full lg:rounded-xl"
                />
              </div>
            ) : (
              <motion.img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                draggable="false"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="block max-h-[calc(100vh-10rem)] w-auto max-w-full rounded-xl object-contain shadow-2xl"
              />
            )}

            <figcaption className="mt-4 flex w-full max-w-xl flex-col items-center gap-3 text-center">
              {photo.caption && (
                <p className="text-sm leading-snug text-paper/85 sm:text-base">{photo.caption}</p>
              )}
              {pannable && (
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/60 lg:hidden">
                  Drag to explore
                </p>
              )}
              {count > 1 && (
                <div className="flex items-center gap-4">
                  <NavButton label="Previous photo" onClick={() => go(-1)}>
                    <HiChevronLeft size={22} />
                  </NavButton>
                  <span className="min-w-[3.5rem] text-xs font-semibold tabular-nums tracking-[0.2em] text-paper/70">
                    {index + 1} / {count}
                  </span>
                  <NavButton label="Next photo" onClick={() => go(1)}>
                    <HiChevronRight size={22} />
                  </NavButton>
                </div>
              )}
            </figcaption>
          </figure>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function NavButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        'grid h-11 w-11 place-items-center rounded-full bg-white/10 text-paper ring-1 ring-white/25 backdrop-blur-md transition',
        'hover:bg-volta-gold hover:text-ink-90 hover:ring-volta-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volta-gold'
      )}
    >
      {children}
    </button>
  );
}
