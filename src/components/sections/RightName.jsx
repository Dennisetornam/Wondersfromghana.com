import { motion } from 'framer-motion';
import { HiOutlineCalendar, HiArrowRight } from 'react-icons/hi';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { PetitionForm } from '../ui/PetitionForm';
import { BubbleField } from '../animations/BubbleField';
import { cn } from '../../lib/utils';
import { tone } from '../../lib/tones';
import { rightName } from '../../data/rightName';

const EASE = [0.16, 1, 0.3, 1];
const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: EASE },
});

/**
 * The right to the right name — the Mass Naming Ceremony (Feb 14, 2027),
 * the March 2027 UN side event, a name reclaimed, and the petition.
 */
export function RightName() {
  const { events, reclaimed, invite, petition } = rightName;

  return (
    <section
      id="right-name"
      className="section-contain relative isolate overflow-hidden bg-gradient-to-b from-paper via-[#F3EFE6] to-paper py-24 lg:py-32"
      aria-label="The right to the right name"
    >
      <BubbleField count={10} seed={93} tint="rgba(10,37,64,0.18)" />

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>{rightName.eyebrow}</Eyebrow>
          <RevealText
            as="h2"
            className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight text-ink-90"
          >
            {rightName.title}
          </RevealText>
          <p className="mx-auto mt-5 max-w-2xl text-body-lg leading-relaxed text-ink-70">{rightName.lead}</p>
        </div>

        {/* ─── EVENTS ─── */}
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:mt-14 md:grid-cols-2">
          {events.map((ev, i) => {
            const t = tone(ev.tone);
            return (
              <motion.article
                key={ev.title}
                {...reveal(i * 0.08)}
                className={cn('relative flex flex-col overflow-hidden rounded-[1.5rem] p-6 shadow-[0_25px_55px_-28px_rgba(10,37,64,0.6)] sm:p-8', t.card)}
              >
                <div className={cn('inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]', t.muted)}>
                  <HiOutlineCalendar size={15} aria-hidden />
                  {ev.when}
                </div>
                <h3 className="mt-3 font-display text-2xl font-light leading-tight sm:text-3xl">{ev.title}</h3>
                <p className={cn('mt-3 text-[15px] leading-relaxed sm:text-base', t.muted)}>{ev.text}</p>
                {ev.cta && (
                  <a
                    href={ev.cta.href}
                    className="mt-auto inline-flex min-h-[44px] items-center gap-2 self-start pt-5 text-sm font-semibold underline decoration-white/40 underline-offset-4 transition hover:decoration-white"
                  >
                    {ev.cta.label}
                    <HiArrowRight size={15} aria-hidden />
                  </a>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* ─── A NAME RECLAIMED ─── */}
        <div className="mx-auto mt-6 grid max-w-6xl gap-5 lg:grid-cols-[1.45fr_1fr]">
          <motion.article
            {...reveal()}
            className="rounded-[1.5rem] bg-deep p-6 text-paper shadow-[0_30px_70px_-35px_rgba(10,37,64,0.8)] sm:p-9"
          >
            <div className="flex items-center gap-4 sm:gap-5">
              <img
                src={reclaimed.seal}
                alt="Seal of Diaspora Affairs, Office of the President of Ghana"
                width={360}
                height={360}
                loading="lazy"
                decoding="async"
                className="h-16 w-16 shrink-0 rounded-full bg-white/5 sm:h-20 sm:w-20"
              />
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-volta-gold sm:text-[11px]">
                  {reclaimed.eyebrow}
                </div>
                <h3 className="mt-1 font-display text-2xl font-semibold leading-tight sm:text-3xl">{reclaimed.name}</h3>
                <p className="mt-1 text-xs text-paper/70 sm:text-sm">{reclaimed.role}</p>
              </div>
            </div>
            <p className="mt-6 font-display text-xl font-light leading-snug sm:text-2xl">{reclaimed.headline}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-paper/80 sm:text-base">{reclaimed.story}</p>
            <blockquote className="mt-6 border-l-2 border-volta-gold pl-4 font-display text-lg italic leading-relaxed text-paper/90">
              &ldquo;{reclaimed.quote}&rdquo;
            </blockquote>
          </motion.article>

          <motion.aside
            {...reveal(0.08)}
            className="flex flex-col justify-between rounded-[1.5rem] bg-white p-6 ring-1 ring-line shadow-[0_25px_60px_-30px_rgba(10,37,64,0.35)] sm:p-8"
          >
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-volta-red sm:text-[11px]">
                Follow his example
              </div>
              <h3 className="mt-2 font-display text-2xl font-light leading-tight text-ink-90 sm:text-3xl">{invite.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-ink-70">{invite.text}</p>
            </div>
            <a
              href={invite.cta.href}
              className="mt-6 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-volta-gold px-6 font-semibold text-deep shadow-gold transition hover:bg-[#FFD43A]"
            >
              {invite.cta.label}
              <HiArrowRight size={16} aria-hidden />
            </a>
          </motion.aside>
        </div>

        {/* ─── PETITION ─── */}
        <motion.div
          {...reveal()}
          id="petition"
          className="mx-auto mt-6 grid max-w-6xl gap-8 rounded-[1.5rem] bg-volta-gold p-6 text-deep shadow-[0_30px_70px_-35px_rgba(138,101,0,0.8)] sm:p-9 lg:grid-cols-[1fr_1.15fr] lg:gap-12"
        >
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-deep/75 sm:text-[11px]">
              {petition.eyebrow}
            </div>
            <h3 className="mt-2 font-display text-2xl font-light leading-tight sm:text-3xl">
              Add your name to the petition.
            </h3>
            <p className="mt-4 text-base leading-relaxed text-deep/85 sm:text-lg">{petition.statement}</p>
          </div>
          <PetitionForm />
        </motion.div>
      </div>
    </section>
  );
}
