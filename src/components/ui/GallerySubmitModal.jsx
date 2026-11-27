import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiCheck, HiOutlinePhotograph } from 'react-icons/hi';
import { Button } from './Button';

const WEB3FORMS_ACCESS_KEY = '401de4e3-1ac0-4695-bc4c-661511693a73';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const MAX_BYTES = 8 * 1024 * 1024; // 8 MB cap — Web3Forms server limit

export function GallerySubmitModal({ open, onClose }) {
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [filePreview, setFilePreview] = useState(null);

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

  function reset() {
    setStatus('idle');
    setErrorMsg('');
    setFilePreview(null);
  }

  function handleClose() {
    reset();
    onClose();
  }

  function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) {
      setFilePreview(null);
      return;
    }
    if (file.size > MAX_BYTES) {
      setErrorMsg('That image is larger than 8 MB. Please resize and try again.');
      e.target.value = '';
      return;
    }
    setErrorMsg('');
    const url = URL.createObjectURL(file);
    setFilePreview({ name: file.name, url });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const photoInput = form.elements.photo;
    if (!photoInput.files || photoInput.files.length === 0) {
      setErrorMsg('Please attach a photo.');
      return;
    }
    setStatus('submitting');
    setErrorMsg('');

    const data = new FormData(form);
    data.append('access_key', WEB3FORMS_ACCESS_KEY);
    data.append('subject', 'New Wonders Gallery Submission');
    data.append('from_name', 'Wonders from Ghana — Gallery Submission');
    const email = data.get('email');
    if (email) data.append('replyto', email);

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, { method: 'POST', body: data });
      const json = await res.json();
      if (json.success) {
        setStatus('success');
        form.reset();
        setFilePreview(null);
      } else {
        setStatus('error');
        setErrorMsg(json.message || 'Submission failed. Please try again.');
      }
    } catch {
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
            aria-label="Close"
            onClick={handleClose}
            className="absolute inset-0 h-full w-full bg-deep/85 backdrop-blur-md"
          />

          <div className="relative h-full w-full overflow-y-auto">
            <div className="flex min-h-full items-start justify-center p-4 sm:items-center sm:p-6">
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="gallery-submit-title"
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex max-h-[calc(100dvh-2rem)] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-paper shadow-2xl ring-1 ring-line sm:max-h-[90vh]"
              >
                {/* Header */}
                <div className="relative shrink-0 bg-gradient-to-br from-deep via-[#1A2F52] to-river px-6 py-6 text-paper sm:px-9 sm:py-7">
                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close"
                    className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-paper/80 transition hover:bg-white/10 hover:text-paper"
                  >
                    <HiX size={20} />
                  </button>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-volta-gold">
                    Wonders Gallery
                  </div>
                  <h3 id="gallery-submit-title" className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">
                    Share your moment
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-paper/85">
                    Upload a photo of you, your family, or your community holding the certificate. Approved
                    submissions appear in the gallery below.
                  </p>
                </div>

                {status === 'success' ? (
                  <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-12 text-center sm:px-9">
                    <motion.div
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.05 }}
                      className="grid h-16 w-16 place-items-center rounded-full bg-volta-gold/15 text-volta-gold ring-2 ring-volta-gold/40"
                    >
                      <HiCheck size={32} strokeWidth={2} />
                    </motion.div>
                    <h4 className="mt-6 font-display text-xl font-semibold text-ink-90 sm:text-2xl">
                      Thank you — your moment is in.
                    </h4>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-70">
                      We&apos;ll review and add it to the public gallery soon. Watch this space.
                    </p>
                    <Button variant="primary" size="md" onClick={handleClose} className="mt-8" magnetic={false}>
                      Close
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col" encType="multipart/form-data">
                    <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6 sm:px-9 sm:py-7">
                      {/* File upload */}
                      <div>
                        <Label htmlFor="photo" required>Your photo (JPG / PNG, max 8MB)</Label>
                        <label
                          htmlFor="photo"
                          className="mt-2 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line bg-white px-4 py-8 text-center transition hover:border-volta-gold/60 hover:bg-volta-gold/5"
                        >
                          {filePreview ? (
                            <>
                              <img
                                src={filePreview.url}
                                alt="Preview"
                                className="max-h-40 w-auto rounded-lg object-contain"/>
                              <span className="text-xs text-ink-70">{filePreview.name}</span>
                              <span className="text-xs font-semibold text-volta-gold">Tap to replace</span>
                            </>
                          ) : (
                            <>
                              <HiOutlinePhotograph size={32} className="text-ink-50" />
                              <span className="text-sm font-medium text-ink-70">Tap to choose a photo</span>
                              <span className="text-xs text-ink-50">or drag &amp; drop</span>
                            </>
                          )}
                        </label>
                        <input
                          id="photo"
                          name="photo"
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleFile}
                          className="sr-only"
                          required
                        />
                      </div>

                      {/* Name + email */}
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <Label htmlFor="g_name" required>Your name</Label>
                          <input
                            id="g_name"
                            name="name"
                            type="text"
                            required
                            placeholder="e.g. Akua Mensah"
                            className="mt-2 w-full rounded-xl border-0 bg-white px-4 py-3 text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                          />
                        </div>
                        <div>
                          <Label htmlFor="g_email" required>Email</Label>
                          <input
                            id="g_email"
                            name="email"
                            type="email"
                            required
                            placeholder="you@example.com"
                            className="mt-2 w-full rounded-xl border-0 bg-white px-4 py-3 text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                          />
                        </div>
                      </div>

                      {/* Location + caption */}
                      <div>
                        <Label htmlFor="g_location">City / Country</Label>
                        <input
                          id="g_location"
                          name="location"
                          type="text"
                          placeholder="e.g. Brooklyn, NY"
                          className="mt-2 w-full rounded-xl border-0 bg-white px-4 py-3 text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                        />
                      </div>

                      <div>
                        <Label htmlFor="g_caption">A few words about this moment</Label>
                        <textarea
                          id="g_caption"
                          name="caption"
                          rows={3}
                          placeholder="e.g. The day we framed the certificate after a signing ceremony with grandma…"
                          className="mt-2 w-full rounded-xl border-0 bg-white px-4 py-3 text-ink-90 ring-1 ring-line transition focus:outline-none focus:ring-2 focus:ring-volta-gold"
                        />
                      </div>

                      {/* Consent */}
                      <label className="flex items-start gap-3 text-xs leading-relaxed text-ink-70">
                        <input
                          type="checkbox"
                          name="consent"
                          required
                          className="mt-0.5 h-4 w-4 shrink-0 rounded border-line text-volta-gold focus:ring-volta-gold"
                        />
                        <span>
                          I&apos;m happy for Wonders from Ghana to feature this photo in the public Wonders Gallery
                          with my name and location. I confirm I have the right to share it.
                        </span>
                      </label>

                      {/* Honeypot */}
                      <input
                        type="checkbox"
                        name="botcheck"
                        tabIndex={-1}
                        autoComplete="off"
                        className="absolute h-0 w-0 opacity-0"
                        aria-hidden
                      />

                      {errorMsg && (
                        <div role="alert" className="rounded-xl border border-volta-red/30 bg-volta-red/10 px-4 py-3 text-sm text-volta-red">
                          {errorMsg}
                        </div>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="shrink-0 border-t border-line bg-paper px-6 py-4 sm:px-9 sm:py-5">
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
                          {status === 'submitting' ? 'Uploading…' : 'Submit Photo'}
                        </Button>
                      </div>
                      <p className="mt-3 text-center text-[11px] text-ink-50">
                        Submissions are reviewed before appearing in the public gallery.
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
    <label htmlFor={htmlFor} className="block text-xs font-semibold uppercase tracking-[0.2em] text-ink-70">
      {children} {required && <span className="text-volta-red">*</span>}
    </label>
  );
}
