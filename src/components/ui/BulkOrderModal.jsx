import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiCheck } from 'react-icons/hi';
import { Button } from './Button';

/**
 * Bulk Order modal — submits to Web3Forms which forwards the payload to
 * finance@soslabour.com. Same sticky-header / scrollable-body / sticky-footer
 * layout as RegisterFamilyModal.
 *
 * Quantity rules: minimum 200, in steps of 100.
 */
const WEB3FORMS_ACCESS_KEY = '401de4e3-1ac0-4695-bc4c-661511693a73';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const MIN_QTY = 200;
const STEP = 100;

// Local-date YYYY-MM-DD (toISOString is UTC and can land on yesterday).
function localToday() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function BulkOrderModal({ open, onClose, product = 'Wonders series (4 books)' }) {
  const today = localToday();
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [quantity, setQuantity] = useState(MIN_QTY);
  const [qtyError, setQtyError] = useState('');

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
    setQtyError('');
    setQuantity(MIN_QTY);
  }

  function handleClose() {
    reset();
    onClose();
  }

  function validateQuantity(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return 'Please enter a number.';
    if (n < MIN_QTY) return `Minimum order is ${MIN_QTY} copies.`;
    if ((n - MIN_QTY) % STEP !== 0) return `Quantity must be in steps of ${STEP} (e.g. ${MIN_QTY}, ${MIN_QTY + STEP}, ${MIN_QTY + 2 * STEP}…)`;
    return '';
  }

  function handleQtyChange(e) {
    const v = e.target.value;
    setQuantity(v);
    setQtyError(validateQuantity(v));
  }

  function bumpQty(delta) {
    const n = Number(quantity) || MIN_QTY;
    const next = Math.max(MIN_QTY, n + delta);
    setQuantity(next);
    setQtyError(validateQuantity(next));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const err = validateQuantity(quantity);
    if (err) {
      setQtyError(err);
      return;
    }
    setStatus('submitting');
    setErrorMsg('');

    const form = e.target;
    const data = new FormData(form);
    data.append('access_key', WEB3FORMS_ACCESS_KEY);
    data.append('product', product);
    data.append(
      'subject',
      `New Bulk Pre-Order — ${product} — ${quantity} copies — deliver by ${data.get('requested_delivery_date') || 'TBD'}`
    );
    data.append('from_name', 'Wonders from Ghana — Bulk Order Form');

    const orderEmail = data.get('email');
    if (orderEmail) data.append('replyto', orderEmail);

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus('success');
        form.reset();
        setQuantity(MIN_QTY);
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
          <button
            type="button"
            aria-label="Close bulk order"
            onClick={handleClose}
            className="absolute inset-0 h-full w-full bg-deep/85 backdrop-blur-md"
          />

          <div className="relative h-full w-full overflow-y-auto">
            <div className="flex min-h-full items-start justify-center p-4 sm:items-center sm:p-6">
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="bulk-order-title"
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex max-h-[calc(100dvh-2rem)] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-paper shadow-2xl ring-1 ring-line sm:max-h-[90vh]"
              >
                {/* Header — pinned top */}
                <div className="relative shrink-0 bg-gradient-to-br from-deep via-[#1A2F52] to-river px-7 py-6 text-paper sm:px-9 sm:py-7">
                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close"
                    className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-paper/80 transition hover:bg-white/10 hover:text-paper"
                  >
                    <HiX size={20} />
                  </button>
                  <div className="pr-10 text-[11px] font-semibold uppercase tracking-[0.28em] text-volta-gold">
                    Bulk Pre-Order · {product}
                  </div>
                  <h3
                    id="bulk-order-title"
                    className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl"
                  >
                    Order in Bulk
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-paper/80">
                    Schools, libraries, and event partners — start at {MIN_QTY} copies, in steps of {STEP}. We&apos;ll
                    be in touch within 1&ndash;2 business days with pricing &amp; shipping.
                  </p>
                </div>

                {status === 'success' ? (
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
                      Order request received.
                    </h4>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-70">
                      Thank you. We&apos;ll reach out from <span className="font-medium text-ink-90">finance@soslabour.com</span> with a quote and lead-time shortly.
                    </p>
                    <Button
                      variant="primary"
                      size="md"
                      onClick={handleClose}
                      className="mt-8"
                      magnetic={false}
                    >
                      Close
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
                    <div className="flex-1 space-y-5 overflow-y-auto px-7 py-6 sm:px-9 sm:py-7">
                      {/* Contact name + email */}
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <Label htmlFor="bulk_name" required>Your Name / Organisation</Label>
                          <input
                            id="bulk_name"
                            name="name"
                            type="text"
                            required
                            placeholder="e.g. Lincoln Heights Library"
                            className="mt-2 w-full rounded-xl border-0 bg-white px-4 py-3 text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                          />
                        </div>
                        <div>
                          <Label htmlFor="bulk_email" required>Email</Label>
                          <input
                            id="bulk_email"
                            name="email"
                            type="email"
                            required
                            placeholder="you@example.com"
                            className="mt-2 w-full rounded-xl border-0 bg-white px-4 py-3 text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                          />
                        </div>
                      </div>

                      {/* Phone + country */}
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <Label htmlFor="bulk_phone">Phone</Label>
                          <input
                            id="bulk_phone"
                            name="phone"
                            type="tel"
                            placeholder="(optional)"
                            className="mt-2 w-full rounded-xl border-0 bg-white px-4 py-3 text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                          />
                        </div>
                        <div>
                          <Label htmlFor="bulk_country">Shipping Country</Label>
                          <input
                            id="bulk_country"
                            name="country"
                            type="text"
                            placeholder="e.g. Ghana, USA, UK"
                            className="mt-2 w-full rounded-xl border-0 bg-white px-4 py-3 text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                          />
                        </div>
                      </div>

                      {/* Quantity + requested delivery date — side by side on sm+.
                          grid-cols-1 (minmax(0,1fr)) stops the native date input's
                          intrinsic width from overflowing on phones. */}
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="bulk_quantity" required>Quantity</Label>
                        <div className="mt-2 flex items-stretch overflow-hidden rounded-xl ring-1 ring-line focus-within:ring-2 focus-within:ring-volta-gold">
                          <button
                            type="button"
                            onClick={() => bumpQty(-STEP)}
                            disabled={Number(quantity) <= MIN_QTY}
                            className="grid w-12 place-items-center bg-paper text-xl text-ink-70 transition hover:bg-ink-90/5 disabled:cursor-not-allowed disabled:opacity-30"
                            aria-label={`Decrease by ${STEP}`}
                          >
                            −
                          </button>
                          <input
                            id="bulk_quantity"
                            name="quantity"
                            type="number"
                            inputMode="numeric"
                            min={MIN_QTY}
                            step={STEP}
                            value={quantity}
                            onChange={handleQtyChange}
                            required
                            className="flex-1 border-0 bg-white px-4 py-3 text-center text-lg font-display font-semibold text-ink-90 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => bumpQty(STEP)}
                            className="grid w-12 place-items-center bg-paper text-xl text-ink-70 transition hover:bg-ink-90/5"
                            aria-label={`Increase by ${STEP}`}
                          >
                            +
                          </button>
                        </div>
                        <p className={`mt-2 text-xs ${qtyError ? 'text-volta-red' : 'text-ink-50'}`}>
                          {qtyError || `Minimum ${MIN_QTY} copies, in steps of ${STEP}.`}
                        </p>
                      </div>

                      <div>
                        <Label htmlFor="bulk_delivery_date" required>Requested Delivery Date</Label>
                        <input
                          id="bulk_delivery_date"
                          name="requested_delivery_date"
                          type="date"
                          required
                          min={today}
                          className="mt-2 w-full rounded-xl border-0 bg-white px-4 py-3 text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                        />
                        <p className="mt-2 text-xs text-ink-50">
                          We&apos;ll confirm whether this date is achievable.
                        </p>
                      </div>
                      </div>

                      {/* Notes / comments */}
                      <div>
                        <Label htmlFor="bulk_notes">Additional Notes / Comments</Label>
                        <textarea
                          id="bulk_notes"
                          name="notes"
                          rows={4}
                          placeholder="Edition preferences (e.g. Twi/Ga/Dangme), custom imprint, anything else…"
                          className="mt-2 w-full rounded-xl border-0 bg-white px-4 py-3 text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                        />
                      </div>

                      {/* Honeypot */}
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

                    {/* Footer — pinned bottom */}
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
                          disabled={status === 'submitting' || !!qtyError}
                          iconRight={status === 'submitting' ? null : <span>→</span>}
                          magnetic={false}
                          className={status === 'submitting' || qtyError ? 'cursor-not-allowed opacity-80' : ''}
                        >
                          {status === 'submitting' ? 'Submitting…' : 'Submit Order Request'}
                        </Button>
                      </div>
                      <p className="mt-3 text-center text-[11px] text-ink-50">
                        We&apos;ll reply with pricing &amp; shipping. No payment is taken here.
                      </p>
                    </div>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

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
