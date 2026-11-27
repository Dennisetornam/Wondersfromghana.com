import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiOutlineCamera, HiOutlinePencilAlt, HiOutlineMail, HiOutlineSparkles } from 'react-icons/hi';
import { Button } from './Button';
import { scrollToSection } from './Deferred';

/**
 * Celebration / next-steps modal that fires the moment a user clicks
 * any certificate buy button. The button itself opens Paystack in a
 * new tab; this modal runs on the original tab so the user reads what
 * to do once their printout arrives.
 *
 * Props:
 *   open        boolean
 *   onClose     fn — close handler
 *   cert        object from data/certificates.js (or null)
 */
export function CertificateCelebration({ open, onClose, cert }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  function viewGallery() {
    onClose();
    window.setTimeout(() => scrollToSection('gallery'), 250);
  }

  const accent = cert?.color || '#F4B400';

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[9999]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute inset-0 h-full w-full bg-deep/80 backdrop-blur-md"
          />

          <div className="relative h-full w-full overflow-y-auto">
            <div className="flex min-h-full items-start justify-center p-4 sm:items-center sm:p-6">
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="cert-celebration-title"
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.94 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex max-h-[calc(100dvh-2rem)] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-paper shadow-2xl ring-1 ring-line sm:max-h-[90vh]"
              >
                {/* Header — gradient driven by the cert's accent colour */}
                <div
                  className="relative shrink-0 overflow-hidden px-6 py-7 text-paper sm:px-9 sm:py-8"
                  style={{
                    background: `linear-gradient(135deg, #0A2540 0%, ${accent}DD 100%)`,
                  }}
                >
                  {/* Floating confetti dots */}
                  <span aria-hidden className="pointer-events-none absolute inset-0">
                    {Array.from({ length: 14 }, (_, i) => (
                      <motion.span
                        key={i}
                        className="absolute rounded-full"
                        style={{
                          left: `${(i * 73) % 100}%`,
                          top: `${(i * 47) % 100}%`,
                          width: 4 + (i % 3) * 3,
                          height: 4 + (i % 3) * 3,
                          background: i % 2 === 0 ? '#FFD43A' : '#FFFFFF',
                          opacity: 0.55,
                        }}
                        animate={{ y: [-3, 4, -3], opacity: [0.4, 0.85, 0.4] }}
                        transition={{
                          duration: 2.6 + (i % 4) * 0.4,
                          delay: i * 0.05,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    ))}
                  </span>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-paper/85 transition hover:bg-white/10 hover:text-paper"
                  >
                    <HiX size={20} />
                  </button>

                  <div className="relative">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-paper ring-1 ring-white/25">
                      <HiOutlineSparkles size={14} />
                      <span>Welcome, Wonder Maker</span>
                    </div>
                    <h3
                      id="cert-celebration-title"
                      className="mt-3 font-display text-2xl font-semibold leading-tight sm:text-3xl"
                    >
                      Your {cert?.short || 'Wonder'} journey begins.
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-paper/85 sm:text-base">
                      A new tab just opened to complete your purchase securely on Paystack. Once your certificate
                      arrives — here&apos;s how to make it unforgettable.
                    </p>
                  </div>
                </div>

                {/* Steps */}
                <div className="flex-1 space-y-4 overflow-y-auto px-6 py-7 sm:space-y-5 sm:px-9">
                  <Step
                    icon={<HiOutlineMail size={22} />}
                    accent={accent}
                    title="Check your email"
                    body="A confirmation + your printable certificate land in the inbox you used at Paystack. Add info@wondersfromghana.com to your contacts so it doesn't go to spam."
                  />
                  <Step
                    icon={<HiOutlineCamera size={22} />}
                    accent={accent}
                    title="Take photos &amp; videos with the printed certificate"
                    body="Print it, hold it, frame it — capture the moment. Share to your story or send it to the gallery below."
                  />
                  <Step
                    icon={<HiOutlinePencilAlt size={22} />}
                    accent={accent}
                    title="Host a signing ceremony"
                    body="Invite an elder in your community — a grandparent, pastor, teacher, or local dignitary — to witness and sign the certificate. The signing is the soul of the tradition."
                  />
                </div>

                {/* Footer */}
                <div className="shrink-0 border-t border-line bg-paper px-6 py-4 sm:px-9 sm:py-5">
                  <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-center text-[11px] text-ink-50 sm:text-left">
                      Already have a photo? Share it in the Wonders Gallery below.
                    </p>
                    <div className="flex flex-col-reverse gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={onClose}
                        className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink-70 transition hover:bg-ink-90/5"
                      >
                        Close
                      </button>
                      <Button
                        type="button"
                        variant="primary"
                        size="md"
                        onClick={viewGallery}
                        iconRight={<span>↓</span>}
                        magnetic={false}
                      >
                        View Gallery
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function Step({ icon, title, body, accent }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl bg-white/60 p-4 ring-1 ring-line sm:p-5">
      <div
        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-paper sm:h-12 sm:w-12"
        style={{ background: accent }}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <h4 className="font-display text-base font-semibold leading-tight text-ink-90 sm:text-lg">
          {title}
        </h4>
        <p className="mt-1 text-sm leading-relaxed text-ink-70">{body}</p>
      </div>
    </div>
  );
}
