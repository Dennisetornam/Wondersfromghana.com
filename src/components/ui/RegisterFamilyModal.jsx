import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiCheck } from 'react-icons/hi';
import { Button } from './Button';
import { CertificateCelebration } from './CertificateCelebration';
import { certificates } from '../../data/certificates';

/**
 * Register Your Family modal — submits to Web3Forms which forwards the
 * payload to finance@soslabour.com (configured server-side at web3forms.com).
 *
 * Web3Forms model: the access key identifies the form. Web3Forms validates
 * the request origin to prevent abuse, so it's safe to embed the key client-side.
 */
const WEB3FORMS_ACCESS_KEY = '401de4e3-1ac0-4695-bc4c-661511693a73';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

// 7 Weeks of Wonder Roll Out Tour (Jan 3 – Feb 14, 2027)
const TOUR_CITIES = [
  'New York City — Mass Naming Ceremony, 14 Feb 2027',
  'Davos, Switzerland',
  'Washington, DC',
  'Atlanta, GA',
  'Chicago, IL',
  'Houston, TX',
  'Los Angeles, CA',
  'Any / Flexible',
];

export function RegisterFamilyModal({ open, onClose }) {
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [certOpen, setCertOpen] = useState(false);

  function buyVillageCertificate() {
    window.open(certificates.village.paystack, '_blank', 'noopener,noreferrer');
    setCertOpen(true);
  }

  // Lock body scroll & close on Escape while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  function reset() {
    setStatus('idle');
    setErrorMsg('');
  }

  function handleClose() {
    reset();
    onClose();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const form = e.target;
    const data = new FormData(form);
    data.append('access_key', WEB3FORMS_ACCESS_KEY);
    data.append('subject', 'New Family Registration — Wonders Naming Ceremony Tour');
    data.append('from_name', 'Wonders from Ghana — Website');

    // Web3Forms uses `replyto` so hitting "Reply" goes to the parent's email
    const parentEmail = data.get('email');
    if (parentEmail) data.append('replyto', parentEmail);

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
        setErrorMsg(json.message || 'Submission failed. Please try again.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg('Network error. Please check your connection and try again.');
    }
  }

  if (typeof document === 'undefined') return null;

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
          {/* Backdrop — fills viewport, click-to-close */}
          <button
            type="button"
            aria-label="Close registration"
            onClick={handleClose}
            className="absolute inset-0 h-full w-full bg-deep/85 backdrop-blur-md"
          />

          {/* Scroll container — fills viewport, scrolls when panel exceeds it */}
          <div className="relative h-full w-full overflow-y-auto">
            <div className="flex min-h-full items-start justify-center p-4 sm:items-center sm:p-6">
              {/* Panel — internal flex column with sticky-ish header */}
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="register-family-title"
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex max-h-[calc(100dvh-2rem)] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-paper shadow-2xl ring-1 ring-line sm:max-h-[90vh]"
              >
                {/* Header — shrink-0, always pinned at top */}
                <div className="relative shrink-0 bg-gradient-to-br from-deep via-[#1A2F52] to-river px-7 py-6 text-paper sm:px-9 sm:py-7">
                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close"
                    className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-paper/80 transition hover:bg-white/10 hover:text-paper"
                  >
                    <HiX size={20} />
                  </button>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-volta-gold">
                    7 Weeks of Wonder · Mass Naming Ceremony
                  </div>
                  <h3
                    id="register-family-title"
                    className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl"
                  >
                    Register Your Family
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-paper/80">
                    We&apos;ll be in touch with ceremony details, dates, and any preparation guidance.
                  </p>
                </div>

                {status === 'success' ? (
                  /* Success state — fills the rest of the panel */
                  <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-7 py-12 text-center sm:px-9">
                    <motion.div
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.05 }}
                      className="grid h-16 w-16 place-items-center rounded-full bg-volta-gold/15 text-volta-gold ring-2 ring-volta-gold/40"
                    >
                      <HiCheck size={32} strokeWidth={2} />
                    </motion.div>
                    <h4 className="mt-6 font-display text-xl font-semibold text-ink-90 sm:text-2xl">
                      You&apos;re on the list.
                    </h4>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-70">
                      Thank you. We&apos;ll reach out from <span className="font-medium text-ink-90">finance@soslabour.com</span> with ceremony details soon.
                    </p>

                    {/* Upsell — Wonders Village Certificate */}
                    <div className="mt-8 w-full max-w-md rounded-2xl border border-volta-gold/40 bg-volta-gold/8 p-5 text-left">
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">🪪</span>
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-sm font-semibold text-ink-90 sm:text-base">
                            Claim your Wonders Village Certificate
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-ink-70 sm:text-sm">
                            A keepsake of your family&apos;s arrival in the Wonders Village — printable, sign-able, frame-worthy.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={buyVillageCertificate}
                        className="group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-volta-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-deep shadow-soft transition hover:bg-[#FFD43A] sm:text-sm"
                      >
                        <span>Get Wonders Village Certificate</span>
                        <span className="shrink-0 transition-transform group-hover:translate-x-0.5">↗</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleClose}
                      className="mt-5 text-sm font-medium text-ink-70 transition hover:text-ink-90"
                    >
                      Close
                    </button>
                  </div>
                ) : (
                  /* Form — header is outside; body scrolls; footer is pinned */
                  <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
                    {/* Scrollable field area */}
                    <div className="flex-1 space-y-5 overflow-y-auto px-7 py-6 sm:px-9 sm:py-7">
                      <FormField label="Family Name" name="family_name" required placeholder="e.g. The Ocansey Family" />

                      <div className="grid gap-5 sm:grid-cols-2">
                        <FormField label="Parent / Guardian" name="parent_name" required placeholder="Full name" />
                        <FormField label="Email" name="email" type="email" required placeholder="you@example.com" />
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <FormField label="Phone" name="phone" type="tel" placeholder="(optional)" />
                        <FormField
                          label="Children Attending"
                          name="children_count"
                          type="number"
                          min="0"
                          required
                          defaultValue="1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="preferred_city" required>Preferred Ceremony City</Label>
                        <select
                          id="preferred_city"
                          name="preferred_city"
                          required
                          defaultValue=""
                          className="mt-2 w-full appearance-none rounded-xl border-0 bg-white px-4 py-3 text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                        >
                          <option value="" disabled>Select a city…</option>
                          {TOUR_CITIES.map((city) => (
                            <option key={city} value={city}>{city}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <Label htmlFor="children_birthdays">Children&apos;s Names &amp; Birthdays</Label>
                        <textarea
                          id="children_birthdays"
                          name="children_birthdays"
                          rows={3}
                          placeholder="e.g. Akosua Ocansey — 14 March 2018"
                          className="mt-2 w-full rounded-xl border-0 bg-white px-4 py-3 text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                        />
                        <p className="mt-2 text-xs text-ink-50">
                          So we can prepare each child&apos;s kradin (soul name) in advance.
                        </p>
                      </div>

                      <div>
                        <Label htmlFor="notes">Special Notes</Label>
                        <textarea
                          id="notes"
                          name="notes"
                          rows={2}
                          placeholder="Dietary needs, accessibility, anything else (optional)"
                          className="mt-2 w-full rounded-xl border-0 bg-white px-4 py-3 text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                        />
                      </div>

                      {/* Honeypot — bots fill this; humans can't see it */}
                      <input
                        type="checkbox"
                        name="botcheck"
                        tabIndex={-1}
                        autoComplete="off"
                        className="absolute h-0 w-0 opacity-0"
                        aria-hidden
                      />

                      {status === 'error' && (
                        <div
                          role="alert"
                          className="rounded-xl border border-volta-red/30 bg-volta-red/10 px-4 py-3 text-sm text-volta-red"
                        >
                          {errorMsg}
                        </div>
                      )}
                    </div>

                    {/* Footer — shrink-0, always pinned at bottom */}
                    <div className="shrink-0 border-t border-line bg-paper px-7 py-4 sm:px-9 sm:py-5">
                      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
                        <button
                          type="button"
                          onClick={handleClose}
                          className="rounded-full border border-line px-6 py-2.5 text-sm font-medium text-ink-70 transition hover:bg-ink-90/5"
                        >
                          Cancel
                        </button>
                        <Button
                          type="submit"
                          variant="primary"
                          size="md"
                          disabled={status === 'submitting'}
                          iconRight={status === 'submitting' ? null : <span>→</span>}
                          magnetic={false}
                          className={status === 'submitting' ? 'cursor-not-allowed opacity-80' : ''}
                        >
                          {status === 'submitting' ? 'Submitting…' : 'Register Family'}
                        </Button>
                      </div>
                      <p className="mt-3 text-center text-[11px] text-ink-50">
                        We&apos;ll only use your information to coordinate the ceremony. No marketing.
                      </p>

                      {/* Visible secondary CTA — claim Village Certificate without going through the form */}
                      <div className="mt-4 flex items-center gap-3">
                        <span className="h-px flex-1 bg-line" />
                        <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-50">
                          Or
                        </span>
                        <span className="h-px flex-1 bg-line" />
                      </div>
                      <button
                        type="button"
                        onClick={buyVillageCertificate}
                        className="group relative mt-3 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full border border-volta-gold/60 bg-volta-gold/8 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink-90 transition-all duration-300 hover:border-volta-gold hover:bg-volta-gold/15 sm:text-sm"
                      >
                        <span aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-volta-gold/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                        <span className="relative text-base">🪪</span>
                        <span className="relative">Get the Wonders Village Certificate</span>
                        <span className="relative shrink-0 transition-transform group-hover:translate-x-0.5">↗</span>
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
      <CertificateCelebration
        open={certOpen}
        onClose={() => setCertOpen(false)}
        cert={certificates.village}
      />
    </AnimatePresence>,
    document.body
  );
}

/* — Small internal field helpers, keep markup tidy — */

function Label({ htmlFor, required, children }) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-xs font-semibold uppercase tracking-[0.2em] text-ink-70"
    >
      {children} {required && <span className="text-volta-red">*</span>}
    </label>
  );
}

function FormField({ label, name, type = 'text', required, placeholder, defaultValue, min }) {
  return (
    <div>
      <Label htmlFor={name} required={required}>{label}</Label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        min={min}
        className="mt-2 w-full rounded-xl border-0 bg-white px-4 py-3 text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
      />
    </div>
  );
}
