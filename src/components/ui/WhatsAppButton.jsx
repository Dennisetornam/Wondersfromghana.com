import { FaWhatsapp } from 'react-icons/fa';
import { cn } from '../../lib/utils';
import { community } from '../../data/community';

const SIZES = {
  md: 'min-h-[48px] px-6 text-base gap-2.5',
  lg: 'min-h-[56px] px-8 text-base gap-3',
  xl: 'min-h-[64px] px-9 text-lg gap-3',
};

/**
 * "Join on WhatsApp" — WhatsApp green with dark text (≈10:1 contrast; white
 * on #25D366 fails WCAG). Always opens the community invite in a new tab.
 */
export function WhatsAppButton({ size = 'lg', className, children = 'Join the Community' }) {
  return (
    <a
      href={community.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group inline-flex items-center justify-center rounded-full bg-[#25D366] font-semibold text-deep',
        'shadow-[0_14px_34px_-12px_rgba(37,211,102,0.75)] transition duration-300',
        'hover:-translate-y-0.5 hover:bg-[#3BE077] hover:shadow-[0_18px_40px_-12px_rgba(37,211,102,0.9)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-deep',
        SIZES[size],
        className
      )}
    >
      <FaWhatsapp aria-hidden className="shrink-0 text-[1.35em]" />
      <span>{children}</span>
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
    </a>
  );
}
