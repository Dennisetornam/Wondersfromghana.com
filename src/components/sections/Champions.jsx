import { motion } from 'framer-motion';
import { HiOutlineMail, HiOutlineStar, HiOutlineDeviceMobile, HiOutlineFlag } from 'react-icons/hi';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { Sparkles } from '../animations/Sparkles';
import { cn } from '../../lib/utils';
import { champions } from '../../data/champions';

const EASE = [0.16, 1, 0.3, 1];
const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: EASE },
});

/**
 * Children's Champions — the Wonders Global Fund: the 150M → 0 by 2030 goal,
 * giving tiers, the Champion President invitation, the TelcosTent, and how
 * to join. Dark navy to echo the brochure's fund pages.
 */
export function Champions() {
  const { tiers, president, telcos, join } = champions;
  const mailto = `mailto:${join.email}?subject=${encodeURIComponent('Become a Children\'s Champion — Wonders Global Fund')}`;

  return (
    <section
      id="champions"
      className="section-contain relative isolate overflow-hidden bg-gradient-to-b from-deep via-[#0E2F52] to-deep py-24 text-paper lg:py-32"
      aria-label="Children's Champions — Wonders Global Fund"
    >
      <Sparkles count={30} seed={131} color="#F5C842" className="opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 opacity-60"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(244,180,0,0.2), transparent 70%)' }}
      />

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow light>{champions.eyebrow}</Eyebrow>
          <RevealText
            as="h2"
            className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight"
          >
            {champions.title}
          </RevealText>
          <p className="mx-auto mt-5 max-w-2xl text-body-lg leading-relaxed text-paper/80">{champions.lead}</p>
        </div>

        {/* ─── 150M → 0 ─── */}
        <motion.div {...reveal()} className="mx-auto mt-10 flex max-w-3xl flex-col items-center sm:mt-12">
          <p
            className="flex items-baseline gap-3 font-display font-light leading-none text-volta-gold sm:gap-5"
            aria-label="From 150 million unregistered children to zero by 2030"
          >
            <span className="text-6xl sm:text-7xl lg:text-8xl">150M</span>
            <span aria-hidden className="text-3xl text-paper/60 sm:text-4xl">→</span>
            <span className="text-6xl sm:text-7xl lg:text-8xl">0</span>
          </p>
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.3em] text-paper/70 sm:text-sm">by 2030</p>
          <p className="mt-5 max-w-xl text-center text-sm leading-relaxed text-paper/70 sm:text-base">
            {champions.commissioned}
          </p>
        </motion.div>

        {/* ─── TIERS ─── */}
        <ul className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-3">
          {tiers.map((t, i) => (
            <motion.li
              key={t.name}
              {...reveal(i * 0.06)}
              className={cn(
                'relative flex flex-col rounded-[1.5rem] p-6 sm:p-7',
                t.featured
                  ? 'bg-gradient-to-br from-volta-gold to-[#FFD66B] text-deep shadow-[0_30px_70px_-30px_rgba(244,180,0,0.65)]'
                  : 'bg-white/[0.06] ring-1 ring-white/15 backdrop-blur-xl'
              )}
            >
              <div className={cn('text-[10px] font-bold uppercase tracking-[0.24em] sm:text-[11px]', t.featured ? 'text-deep/75' : 'text-volta-gold')}>
                {t.name}
              </div>
              <div className="mt-3 font-display text-4xl font-semibold leading-none sm:text-[2.75rem]">{t.amount}</div>
              <p className={cn('mt-4 text-[15px] leading-relaxed', t.featured ? 'text-deep/85' : 'text-paper/80')}>{t.text}</p>
              {t.featured && (
                <span className="mt-5 inline-flex items-center gap-1.5 self-start rounded-full bg-deep px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-volta-gold">
                  <HiOutlineStar size={13} aria-hidden />
                  10 founding seats
                </span>
              )}
            </motion.li>
          ))}
        </ul>

        {/* ─── CHAMPION PRESIDENT · TELCOSTENT ─── */}
        <div className="mx-auto mt-5 grid max-w-6xl gap-5 lg:grid-cols-[1fr_1.3fr]">
          <motion.article {...reveal()} className="rounded-[1.5rem] bg-white/[0.06] p-6 ring-1 ring-white/15 backdrop-blur-xl sm:p-8">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-volta-gold text-deep">
              <HiOutlineFlag size={20} aria-hidden />
            </span>
            <h3 className="mt-4 font-display text-2xl font-light leading-tight sm:text-3xl">{president.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-paper/80 sm:text-base">{president.text}</p>
          </motion.article>

          <motion.article {...reveal(0.08)} className="rounded-[1.5rem] bg-white/[0.06] p-6 ring-1 ring-white/15 backdrop-blur-xl sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-shallow text-deep">
                <HiOutlineDeviceMobile size={20} aria-hidden />
              </span>
              <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-shallow sm:text-[11px]">
                Calling telecom companies worldwide
              </div>
            </div>
            <h3 className="mt-4 font-display text-2xl font-light leading-tight sm:text-3xl">{telcos.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-paper/80 sm:text-base">{telcos.text}</p>
            <dl className="mt-5 grid gap-3 sm:grid-cols-3">
              {telcos.team.map((m) => (
                <div key={m.name} className="rounded-xl bg-white/[0.05] p-3 ring-1 ring-white/10">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-volta-gold">{m.role}</dt>
                  <dd className="mt-1 text-sm font-semibold leading-snug">{m.name}</dd>
                  {m.note && <dd className="mt-1 text-xs leading-snug text-paper/65">{m.note}</dd>}
                </div>
              ))}
            </dl>
          </motion.article>
        </div>

        {/* ─── HOW TO JOIN ─── */}
        <motion.div
          {...reveal()}
          className="mx-auto mt-5 flex max-w-6xl flex-col gap-6 rounded-[1.5rem] bg-white p-6 text-ink-90 shadow-[0_30px_70px_-35px_rgba(0,0,0,0.6)] sm:p-8 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-light leading-tight sm:text-3xl">Become a Children&apos;s Champion</h3>
            <p className="mt-2 text-base leading-relaxed text-ink-70">{join.text}</p>
            <p className="mt-3 text-xs leading-relaxed text-ink-50 sm:text-sm">{join.fiscal}</p>
          </div>
          <a
            href={mailto}
            className="inline-flex min-h-[56px] shrink-0 items-center justify-center gap-2 rounded-full bg-deep px-7 font-semibold text-paper shadow-[0_14px_30px_-14px_rgba(10,37,64,0.8)] transition hover:bg-[#123459] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep focus-visible:ring-offset-2"
          >
            <HiOutlineMail size={18} aria-hidden />
            Write to the Forum
          </a>
        </motion.div>
      </div>
    </section>
  );
}
