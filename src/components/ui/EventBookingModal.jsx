import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiX,
  HiCheck,
  HiOutlineCalendar,
  HiOutlineLocationMarker,
  HiOutlineExternalLink,
  HiOutlineShieldCheck,
  HiOutlineBan,
  HiOutlineHome,
  HiOutlineMail,
  HiChevronDown,
  HiChevronUp,
} from 'react-icons/hi';

// Web3Forms is the same endpoint the Gallery submission form uses.
// The access key is intentionally client-side — that's how Web3Forms works.
const WEB3FORMS_ACCESS_KEY = '401de4e3-1ac0-4695-bc4c-661511693a73';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
import {
  tourPackages,
  tourInclusions,
  tourExclusions,
  tourCancellationPolicy,
} from '../../data/tourPackages';

/**
 * EventBookingModal — full-screen booking sheet.
 *
 * Desktop layout: three-column body so packages, inclusions, and
 * (exclusions + policy) all fit in the viewport with no vertical scroll.
 *   ├─ col 1 (widest): 4 family package cards in a 2×2 grid
 *   ├─ col 2: what every package covers (8 checkmark items)
 *   └─ col 3: what's not covered + cancellation policy
 * Each column scrolls independently only if that specific column overflows
 * (which shouldn't happen at 1280 px+), so there's no full-modal scroll.
 *
 * Mobile / tablet: everything stacks and the whole body scrolls — that's
 * unavoidable on a phone, but the desktop-first structure keeps the
 * information hierarchy identical.
 */
export function EventBookingModal({ open, onClose, event }) {
  // Inquiry-form state — idle | submitting | success | error
  const [inquiryStatus, setInquiryStatus] = useState('idle');
  const [inquiryError, setInquiryError] = useState('');
  // Inquiry form is collapsed by default so packages + inclusions get first-fold
  // attention. Users tap the "Or arrange a date" header to expand it.
  const [inquiryExpanded, setInquiryExpanded] = useState(false);

  useEffect(() => {
    if (!open) return;
    // Reset the inquiry form + collapse it whenever the modal is (re-)opened
    // for a fresh event.
    setInquiryStatus('idle');
    setInquiryError('');
    setInquiryExpanded(false);
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose, event?.id]);

  // Inquiry submission handler — POSTs to Web3Forms which emails the wonders inbox.
  async function handleInquirySubmit(e) {
    e.preventDefault();
    setInquiryStatus('submitting');
    setInquiryError('');

    const form = e.target;
    const data = new FormData(form);
    data.append('access_key', WEB3FORMS_ACCESS_KEY);
    data.append('event_id', event.id);
    data.append('event_title', event.title);
    data.append('event_location', event.location);
    data.append(
      'subject',
      `[Wonders Booking Inquiry] ${event.title} — preferred date ${data.get('preferredDate') || 'TBD'}`
    );
    data.append('from_name', 'Wonders from Ghana — Event Booking Inquiry');
    const email = data.get('email');
    if (email) data.append('replyto', email);

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, { method: 'POST', body: data });
      const json = await res.json();
      if (json.success) {
        setInquiryStatus('success');
        form.reset();
      } else {
        setInquiryStatus('error');
        setInquiryError(json.message || 'Submission failed. Please try again.');
      }
    } catch {
      setInquiryStatus('error');
      setInquiryError('Network error. Please check your connection and try again.');
    }
  }

  if (typeof document === 'undefined' || !event) return null;
  const accent = event.color || '#F4B400';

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
            className="absolute inset-0 h-full w-full bg-deep/85 backdrop-blur-md"
          />

          {/* Full-screen modal wrapper — fills the viewport with tiny margins
              so the modal itself IS the screen on desktop */}
          <div className="pointer-events-none absolute inset-2 flex sm:inset-4 lg:inset-6">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="event-booking-title"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto relative m-auto flex h-full w-full max-w-7xl flex-col overflow-hidden rounded-2xl bg-paper shadow-2xl ring-1 ring-line sm:rounded-3xl"
            >
              {/* ─── HEADER ─── compact so more room for the body */}
              <div
                className="relative shrink-0 overflow-hidden px-5 py-4 text-paper sm:px-8 sm:py-5"
                style={{ background: `linear-gradient(135deg, #0A2540 0%, ${accent}DD 100%)` }}
              >
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full text-paper/85 transition hover:bg-white/10 hover:text-paper sm:right-4 sm:top-4"
                >
                  <HiX size={20} />
                </button>
                <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-paper/85 sm:text-[11px]">
                  Book your place
                </div>
                <h3
                  id="event-booking-title"
                  className="mt-1.5 pr-10 font-display text-lg font-semibold leading-tight sm:text-2xl lg:text-[1.65rem]"
                >
                  {event.title}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-paper/90 sm:mt-2.5 sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <HiOutlineCalendar size={14} />
                    {event.shortDates}
                  </span>
                  <span aria-hidden className="h-1 w-1 rounded-full bg-paper/40" />
                  <span className="inline-flex items-center gap-1.5">
                    <HiOutlineLocationMarker size={14} />
                    {event.location}
                  </span>
                </div>
              </div>

              {/* ─── BODY ─── three columns on desktop */}
              <div className="min-h-0 flex-1 overflow-y-auto lg:grid lg:grid-cols-[1.2fr_0.85fr_0.9fr] lg:divide-x lg:divide-line lg:overflow-hidden">
                {/* ── COLUMN 1: PACKAGES ── */}
                <section
                  aria-labelledby="packages-heading"
                  className="px-5 py-5 sm:px-8 sm:py-6 lg:overflow-y-auto lg:px-7"
                >
                  <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-volta-red">
                    Family Packages
                  </div>
                  <h4
                    id="packages-heading"
                    className="mt-1 font-display text-base font-semibold leading-tight text-ink-90 sm:text-lg lg:text-base xl:text-lg"
                  >
                    Choose the package that fits your family.
                  </h4>
                  <p className="mt-1 text-[11px] leading-snug text-ink-70 sm:text-xs">
                    Same four tiers across every destination. Tap a card to check out with Paystack.
                  </p>

                  {/* 2×2 grid — always two columns so the price ladder reads left-to-right */}
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-2.5">
                    {tourPackages.map((pkg, i) => (
                      <motion.a
                        key={pkg.id}
                        href={pkg.paystack}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Book the ${pkg.composition} package (${pkg.price}) on Paystack`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.05 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                        className="group relative flex flex-col rounded-xl bg-white p-2.5 ring-1 ring-line shadow-soft transition-all duration-500 hover:-translate-y-0.5 hover:ring-volta-gold hover:shadow-[0_18px_40px_-15px_rgba(244,180,0,0.35)] sm:p-3.5"
                        style={{ borderTop: `3px solid ${accent}` }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-[0.2em] text-ink-50 sm:text-[10px]">
                            <HiOutlineHome size={11} />
                            Package
                          </span>
                          <HiOutlineExternalLink
                            size={12}
                            className="text-ink-50/60 transition group-hover:translate-x-0.5 group-hover:text-volta-gold"
                          />
                        </div>

                        <div className="mt-1.5 font-display text-[13px] font-semibold leading-snug text-ink-90 sm:text-sm">
                          {pkg.composition}
                        </div>
                        <div className="mt-0.5 text-[10px] italic leading-tight text-ink-50 sm:text-[11px]">
                          {pkg.tagline}
                        </div>

                        <div className="mt-2 font-display text-lg font-bold leading-none text-ink-90 sm:text-xl xl:text-2xl">
                          {pkg.price}
                        </div>
                        <div className="mt-0.5 text-[10px] text-ink-50">per family package</div>

                        <div className="mt-2 inline-flex items-center gap-1 self-start rounded-full bg-ink-90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-paper transition group-hover:bg-volta-gold group-hover:text-deep sm:mt-2.5">
                          Book Now →
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </section>

                {/* ── COLUMN 2: INCLUSIONS ── */}
                <section
                  aria-labelledby="inclusions-heading"
                  className="border-t border-line px-5 py-5 sm:px-8 sm:py-6 lg:border-t-0 lg:overflow-y-auto lg:px-7"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-volta-green/15 text-volta-green ring-1 ring-volta-green/30">
                      <HiOutlineShieldCheck size={14} />
                    </span>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-volta-green">
                        Included
                      </div>
                      <h4
                        id="inclusions-heading"
                        className="font-display text-base font-semibold leading-tight text-ink-90 sm:text-lg"
                      >
                        Every package covers
                      </h4>
                    </div>
                  </div>
                  <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
                    {tourInclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-volta-green/15 text-volta-green">
                          <HiCheck size={10} strokeWidth={3} />
                        </span>
                        <span className="text-[13px] leading-snug text-ink-70 sm:text-sm">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* ── COLUMN 3: EXCLUSIONS + POLICY ── */}
                <section
                  aria-label="Exclusions and cancellation policy"
                  className="border-t border-line px-5 py-5 sm:px-8 sm:py-6 lg:border-t-0 lg:overflow-y-auto lg:px-7"
                >
                  {/* Exclusions */}
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-volta-red/12 text-volta-red ring-1 ring-volta-red/30">
                        <HiOutlineBan size={14} />
                      </span>
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-volta-red">
                          Not Included
                        </div>
                        <h4 className="font-display text-base font-semibold leading-tight text-ink-90 sm:text-lg">
                          Arrange separately
                        </h4>
                      </div>
                    </div>
                    <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
                      {tourExclusions.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-volta-red" />
                          <span className="text-[13px] leading-snug text-ink-70 sm:text-sm">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Cancellation policy */}
                  <div className="mt-6 sm:mt-7">
                    <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-ink-50">
                      Fine Print
                    </div>
                    <h4 className="mt-0.5 font-display text-base font-semibold leading-tight text-ink-90 sm:text-lg">
                      Cancellation Policy
                    </h4>
                    <div className="mt-3 rounded-xl bg-ink-90/[0.04] p-3 ring-1 ring-line sm:p-4">
                      <ul className="space-y-1.5">
                        {tourCancellationPolicy.map((line) => (
                          <li
                            key={line}
                            className="text-[12px] leading-snug text-ink-70 sm:text-[13px]"
                          >
                            {line}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>
              </div>

              {/* ─── INQUIRY FORM ─── collapsible strip below the body.
                  Collapsed by default so packages + policy are the first-fold
                  content; users tap the header to expand the date-picker form.
                  Independent from the modal-level "Close" button, which
                  closes the entire booking sheet. */}
              <div className="shrink-0 border-t border-line bg-gradient-to-r from-volta-gold/5 via-white to-volta-red/5">
                {inquiryStatus === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-center gap-3 px-5 py-4 text-center sm:px-8 sm:py-5"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-volta-green/15 text-volta-green ring-1 ring-volta-green/40">
                      <HiCheck size={16} strokeWidth={3} />
                    </span>
                    <div className="text-left">
                      <div className="font-display text-sm font-semibold text-ink-90 sm:text-base">
                        Inquiry received.
                      </div>
                      <div className="text-[11px] text-ink-70 sm:text-xs">
                        Our team will email you back within 1–2 business days at{' '}
                        <span className="font-semibold">finance@soslabour.com</span>.
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <>
                    {/* Header — always visible, click to expand / collapse */}
                    <button
                      type="button"
                      onClick={() => setInquiryExpanded((v) => !v)}
                      aria-expanded={inquiryExpanded}
                      aria-controls="inquiry-form-panel"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-white/40 sm:px-8 sm:py-5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-volta-red">
                          Or Arrange a Date
                        </div>
                        <h4 className="font-display text-base font-semibold leading-tight text-ink-90 sm:text-lg">
                          Pick a preferred date and we&apos;ll get back to you.
                        </h4>
                      </div>
                      <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-ink-70 ring-1 ring-line sm:text-xs">
                        <HiOutlineMail size={13} />
                        <span className="hidden sm:inline">Sent to the Wonders team</span>
                        {inquiryExpanded ? <HiChevronUp size={14} /> : <HiChevronDown size={14} />}
                      </span>
                    </button>

                    {/* Expandable form panel */}
                    <AnimatePresence initial={false}>
                      {inquiryExpanded && (
                        <motion.div
                          key="inquiry-panel"
                          id="inquiry-form-panel"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <form onSubmit={handleInquirySubmit} className="px-5 pb-5 sm:px-8 sm:pb-6">

                    {/* Fields — stack on mobile, single row on desktop */}
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:mt-4 sm:grid-cols-2 md:grid-cols-4 md:gap-3">
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Your name *"
                        className="rounded-lg border-0 bg-white px-3 py-2.5 text-sm text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                      />
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="Email *"
                        className="rounded-lg border-0 bg-white px-3 py-2.5 text-sm text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                      />
                      <input
                        type="date"
                        name="preferredDate"
                        required
                        aria-label="Preferred date"
                        className="rounded-lg border-0 bg-white px-3 py-2.5 text-sm text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                      />
                      <input
                        type="text"
                        name="notes"
                        placeholder="Group size / notes (optional)"
                        className="rounded-lg border-0 bg-white px-3 py-2.5 text-sm text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                      />
                    </div>

                    {/* Honeypot — anti-bot, visually hidden */}
                    <input
                      type="checkbox"
                      name="botcheck"
                      tabIndex={-1}
                      autoComplete="off"
                      className="absolute h-0 w-0 opacity-0"
                      aria-hidden
                    />

                    <div className="mt-3 flex flex-col-reverse items-stretch gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                      {inquiryStatus === 'error' ? (
                        <p role="alert" className="text-xs text-volta-red">
                          {inquiryError}
                        </p>
                      ) : (
                        <p className="text-[11px] text-ink-50">
                          You can still book instantly above — this is for groups that need a custom date.
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={inquiryStatus === 'submitting'}
                        className={
                          'inline-flex items-center justify-center gap-2 rounded-full bg-ink-90 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.22em] text-paper shadow-soft transition hover:bg-volta-gold hover:text-deep ' +
                          (inquiryStatus === 'submitting' ? 'cursor-not-allowed opacity-70' : '')
                        }
                      >
                        {inquiryStatus === 'submitting' ? 'Sending…' : 'Send Inquiry →'}
                      </button>
                    </div>
                          </form>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                )}
              </div>

              {/* ─── FOOTER ─── */}
              <div className="shrink-0 border-t border-line bg-paper px-5 py-3 sm:px-8 sm:py-4">
                <div className="flex flex-col-reverse items-stretch gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <p className="text-center text-[11px] leading-relaxed text-ink-50 sm:text-left sm:text-xs">
                    Secure checkout via Paystack &middot; Booking confirmation &amp; travel details
                    sent by email
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full border border-line px-6 py-2 text-sm font-medium text-ink-70 transition hover:bg-ink-90/5"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
