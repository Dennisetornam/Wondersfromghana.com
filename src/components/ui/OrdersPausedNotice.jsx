import { HiOutlineClock, HiOutlineMail } from 'react-icons/hi';
import { WhatsAppButton } from './WhatsAppButton';
import { cn } from '../../lib/utils';
import { ordersPaused } from '../../config/orders';

/**
 * Shown in place of a book's pre-order button while ordering is paused
 * (see src/config/orders.js). `tone` matches the section it sits in.
 */
export function OrdersPausedNotice({ tone = 'dark', emailSubject = 'Wonders books', className }) {
  const dark = tone === 'dark';
  return (
    <div
      role="status"
      className={cn(
        'rounded-2xl p-5 sm:p-6',
        dark ? 'bg-white/[0.07] ring-1 ring-white/15' : 'bg-white/80 ring-1 ring-line',
        className
      )}
    >
      <div
        className={cn(
          'inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] sm:text-[11px]',
          dark ? 'bg-volta-gold/15 text-volta-gold ring-1 ring-volta-gold/40' : 'bg-volta-gold/20 text-[#8A6500] ring-1 ring-volta-gold/50'
        )}
      >
        <HiOutlineClock size={13} aria-hidden />
        {ordersPaused.label}
      </div>
      <p className={cn('mt-3 font-display text-xl font-semibold leading-snug', dark ? 'text-paper' : 'text-ink-90')}>
        {ordersPaused.title}
      </p>
      <p className={cn('mt-2 text-sm leading-relaxed sm:text-[15px]', dark ? 'text-paper/80' : 'text-ink-70')}>
        {ordersPaused.text}
      </p>
      <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
        <WhatsAppButton size="md">Get notified on WhatsApp</WhatsAppButton>
        <a
          href={`mailto:info@wondersfromghana.com?subject=${encodeURIComponent(`Question — ${emailSubject}`)}`}
          className={cn(
            'inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold underline underline-offset-4 transition',
            dark ? 'text-paper/80 decoration-volta-gold/60 hover:text-volta-gold' : 'text-ink-70 decoration-volta-gold/70 hover:text-ink-90'
          )}
        >
          <HiOutlineMail size={15} aria-hidden />
          Questions? Email us
        </a>
      </div>
    </div>
  );
}
