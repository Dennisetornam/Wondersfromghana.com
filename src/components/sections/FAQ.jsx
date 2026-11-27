import { useMemo, useState } from 'react';
import { HiPlus, HiOutlineMail } from 'react-icons/hi';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { WhatsAppButton } from '../ui/WhatsAppButton';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { faq, faqCategories } from '../../data/faq';
import { cn } from '../../lib/utils';

const CAT_LABEL = Object.fromEntries(faqCategories.map((c) => [c.id, c.label]));

/**
 * FAQ — category chips filter the questions; from tablet up they sit in two
 * independent columns (so opening one never shifts the other), on phones a
 * single column in reading order. The expand/collapse is pure CSS
 * (grid-template-rows), so toggling costs no animation JavaScript.
 */
export function FAQ() {
  const [cat, setCat] = useState('all');
  const [open, setOpen] = useState(() => new Set([faq[0].q]));
  const twoCols = useMediaQuery('(min-width: 768px)');

  const items = useMemo(() => (cat === 'all' ? faq : faq.filter((f) => f.cat === cat)), [cat]);
  const columns = twoCols
    ? [items.filter((_, i) => i % 2 === 0), items.filter((_, i) => i % 2 === 1)]
    : [items];

  const toggle = (q) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(q)) next.delete(q);
      else next.add(q);
      return next;
    });

  return (
    <section
      id="faq"
      className="section-contain relative isolate overflow-hidden bg-paper py-24 lg:py-32"
      aria-label="Frequently asked questions"
    >
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Common Questions</Eyebrow>
          <RevealText
            as="h2"
            className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight text-ink-90"
          >
            Curious about the Wonder?
          </RevealText>
          <p className="mx-auto mt-4 max-w-xl text-body-lg leading-relaxed text-ink-70">
            Quick answers about the books, the events and how to get involved.
          </p>
        </div>

        {/* ─── CATEGORY CHIPS ─── */}
        <div className="mt-9">
          <div className="mx-auto flex max-w-2xl flex-wrap justify-center gap-2" role="group" aria-label="Filter questions by topic">
            {faqCategories.map((c) => {
              const count = c.id === 'all' ? faq.length : faq.filter((f) => f.cat === c.id).length;
              const active = cat === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCat(c.id)}
                  aria-pressed={active}
                  className={cn(
                    'inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition',
                    active
                      ? 'bg-deep text-paper shadow-[0_10px_24px_-12px_rgba(10,37,64,0.7)]'
                      : 'bg-white text-ink-70 ring-1 ring-line hover:text-ink-90 hover:ring-ink-90/25'
                  )}
                >
                  {c.label}
                  <span
                    className={cn(
                      'grid h-5 min-w-[1.25rem] place-items-center rounded-full px-1.5 text-[11px] font-bold tabular-nums',
                      active ? 'bg-volta-gold text-deep' : 'bg-paper text-ink-50'
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ─── QUESTIONS ─── */}
        <div className={cn('mx-auto mt-8 grid max-w-6xl items-start gap-3 sm:mt-10', twoCols && 'grid-cols-2 gap-4 lg:gap-5')}>
          {columns.map((col, ci) => (
            <ul key={ci} className="space-y-3 lg:space-y-4">
              {col.map((item) => (
                <FaqItem
                  key={item.q}
                  item={item}
                  showCat={cat === 'all'}
                  isOpen={open.has(item.q)}
                  onToggle={() => toggle(item.q)}
                />
              ))}
            </ul>
          ))}
        </div>

        {/* ─── STILL HAVE A QUESTION ─── */}
        <div className="mx-auto mt-10 flex max-w-6xl flex-col items-start gap-5 rounded-[1.5rem] bg-deep p-6 text-paper sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h3 className="font-display text-2xl font-light leading-tight sm:text-[1.75rem]">Still have a question?</h3>
            <p className="mt-1 text-sm text-paper/75 sm:text-base">We&apos;re happy to help — by email or in the community.</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <a
              href="mailto:info@nekotechcenter.org"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white/10 px-6 font-semibold text-paper ring-1 ring-white/25 transition hover:bg-white/20"
            >
              <HiOutlineMail size={17} aria-hidden />
              Email us
            </a>
            <WhatsAppButton size="md">Ask the community</WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqItem({ item, showCat, isOpen, onToggle }) {
  const id = `faq-${item.q.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`;
  return (
    <li
      className={cn(
        'rounded-2xl border bg-white transition-shadow duration-300',
        isOpen ? 'border-volta-gold/50 shadow-soft' : 'border-line hover:border-ink-90/20 hover:shadow-sm'
      )}
    >
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={id}
          className="group flex w-full items-start gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
        >
          <span className="min-w-0 flex-1">
            {showCat && (
              <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A6500]">
                {CAT_LABEL[item.cat]}
              </span>
            )}
            <span className="block font-display text-[17px] font-semibold leading-snug text-ink-90 sm:text-lg">
              {item.q}
            </span>
          </span>
          <span
            aria-hidden
            className={cn(
              'mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-transform duration-300',
              isOpen ? 'rotate-45 border-volta-gold bg-volta-gold text-deep' : 'border-line text-ink-50 group-hover:border-ink-90/30'
            )}
          >
            <HiPlus size={16} />
          </span>
        </button>
      </h3>
      <div
        id={id}
        role="region"
        aria-labelledby={`${id}-q`}
        aria-hidden={!isOpen}
        className={cn(
          'grid transition-[grid-template-rows] duration-300 ease-out',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        )}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink-70 sm:px-6 sm:pb-6 sm:text-base">{item.a}</p>
        </div>
      </div>
    </li>
  );
}
