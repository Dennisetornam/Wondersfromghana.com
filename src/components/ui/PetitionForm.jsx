import { useState } from 'react';
import { HiCheck, HiOutlineExclamation } from 'react-icons/hi';

// Same Web3Forms form as the site's other forms (key is public by design);
// signatures arrive in the configured inbox with a petition subject line.
const WEB3FORMS_ACCESS_KEY = '401de4e3-1ac0-4695-bc4c-661511693a73';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const FIELD =
  'mt-1.5 w-full rounded-xl border-0 bg-white px-4 py-3 text-base text-ink-90 ring-1 ring-deep/15 transition placeholder:text-ink-50 focus:outline-none focus:ring-2 focus:ring-deep';

/**
 * "Add your name" — the petition for the right to the right name.
 * Name + country required, email optional (for updates only).
 */
export function PetitionForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | done | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append('access_key', WEB3FORMS_ACCESS_KEY);
    data.append('subject', `Petition signature — The right to the right name — ${data.get('country')}`);
    data.append('from_name', 'Wonders petition');
    const email = data.get('email');
    if (email) data.append('replyto', email);
    setStatus('sending');
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, { method: 'POST', body: data });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error(json.message || 'Submit failed');
      form.reset();
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'done') {
    return (
      <div role="status" className="flex items-start gap-3 rounded-2xl bg-white/80 p-5 ring-1 ring-deep/10">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-volta-green text-white">
          <HiCheck size={18} aria-hidden />
        </span>
        <div>
          <p className="font-display text-lg font-semibold text-ink-90">Thank you — your name has been added.</p>
          <p className="mt-1 text-sm text-ink-70">Share the petition so every child can have the right name.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" noValidate={false}>
      {/* Honeypot — Web3Forms drops submissions that fill it */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div>
        <label htmlFor="petition-name" className="text-sm font-semibold text-ink-90">
          Full name <span className="text-[#8A1620]" aria-hidden>*</span>
        </label>
        <input id="petition-name" name="name" required autoComplete="name" className={FIELD} />
      </div>
      <div>
        <label htmlFor="petition-country" className="text-sm font-semibold text-ink-90">
          Country <span className="text-[#8A1620]" aria-hidden>*</span>
        </label>
        <input id="petition-country" name="country" required autoComplete="country-name" className={FIELD} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="petition-email" className="text-sm font-semibold text-ink-90">
          Email <span className="font-normal text-ink-70">(optional — for updates)</span>
        </label>
        <input id="petition-email" name="email" type="email" autoComplete="email" className={FIELD} />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-deep px-7 font-semibold text-paper shadow-[0_14px_30px_-14px_rgba(10,37,64,0.8)] transition hover:bg-[#123459] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
        >
          {status === 'sending' ? 'Adding your name…' : 'Add my name'}
        </button>
        {status === 'error' && (
          <p role="alert" className="inline-flex items-center gap-2 text-sm font-semibold text-[#8A1620]">
            <HiOutlineExclamation size={16} aria-hidden />
            Something went wrong — please try again.
          </p>
        )}
      </div>
    </form>
  );
}
