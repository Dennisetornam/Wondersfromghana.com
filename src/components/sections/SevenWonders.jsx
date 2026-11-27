import { motion } from 'framer-motion';
import { HiOutlineBookOpen, HiOutlineMail, HiOutlineAcademicCap } from 'react-icons/hi';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { Sparkles } from '../animations/Sparkles';
import { cn } from '../../lib/utils';
import { tone } from '../../lib/tones';
import { sevenWonders, declaration, schoolsCall } from '../../data/sevenWonders';

const EASE = [0.16, 1, 0.3, 1];

/**
 * The 7 Wonders of Every Child — eight rights cards (7 + Sharing), the
 * Wonders Declaration, and the call for one story in every primary school.
 * Sits right after the four book scenes: the books → the rights they teach.
 */
export function SevenWonders() {
  return (
    <section
      id="seven-wonders"
      className="section-contain relative isolate overflow-hidden bg-[#FFF4DE] py-24 lg:py-32"
      aria-label="The 7 Wonders of Every Child"
    >
      <Sparkles count={16} seed={71} color="#F4B400" className="opacity-50" />

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Unveiled November 20, 2026 · World Children&apos;s Day</Eyebrow>
          <RevealText
            as="h2"
            className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight text-ink-90"
          >
            The 7 Wonders of Every Child
          </RevealText>
          <p className="mx-auto mt-5 max-w-2xl text-body-lg leading-relaxed text-ink-70">
            Drawn from 9 Articles of the UN Convention on the Rights of the Child, for every child,
            everywhere. Children journey through them with the 4 Wonders books and their families.
          </p>
        </div>

        {/* ─── RIGHTS CARDS ─── */}
        <ul className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {sevenWonders.map((w, i) => {
            const t = tone(w.tone);
            return (
              <motion.li
                key={w.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.05, ease: EASE }}
                className={cn(
                  'group relative flex flex-col overflow-hidden rounded-2xl p-5 shadow-[0_18px_40px_-24px_rgba(10,37,64,0.55)] transition-transform duration-300 hover:-translate-y-1 sm:p-6',
                  t.card
                )}
              >
                <div aria-hidden className="pointer-events-none absolute -right-6 -top-8 font-display text-[7rem] font-semibold leading-none opacity-[0.12]">
                  {w.n}
                </div>
                <div className="relative flex items-center justify-between gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/20 font-display text-lg font-semibold ring-1 ring-white/30">
                    {w.n}
                  </span>
                  <span className={cn('text-[10px] font-bold uppercase tracking-[0.2em]', t.muted)}>{w.article}</span>
                </div>
                <h3 className="relative mt-4 font-display text-xl font-semibold leading-snug sm:text-[1.35rem]">{w.title}</h3>
                <p className="relative mt-2 font-display text-[15px] italic leading-relaxed">&ldquo;{w.quote}&rdquo;</p>
                <div className={cn('relative mt-auto flex items-center gap-1.5 pt-5 text-xs font-semibold', t.muted)}>
                  <HiOutlineBookOpen size={14} aria-hidden className="shrink-0" />
                  {w.book}
                </div>
              </motion.li>
            );
          })}
        </ul>

        {/* ─── THE WONDERS DECLARATION ─── */}
        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative mx-auto mt-10 max-w-6xl overflow-hidden rounded-[1.75rem] bg-deep px-6 py-10 text-center text-paper shadow-[0_35px_80px_-35px_rgba(10,37,64,0.8)] ring-1 ring-volta-gold/30 sm:mt-12 sm:px-12 sm:py-14"
        >
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-flag-stripes" />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 0%, rgba(244,180,0,0.18), transparent 70%)' }}
          />
          <div className="relative">
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-volta-gold sm:text-xs">{declaration.title}</div>
            <p className="mx-auto mt-4 max-w-3xl font-display text-xl font-light leading-snug sm:text-2xl lg:text-3xl">
              {declaration.lead}
            </p>
            <blockquote className="mx-auto mt-5 max-w-2xl font-display text-lg italic leading-relaxed text-paper/85 sm:text-xl">
              &ldquo;{declaration.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 inline-block rounded-full bg-volta-gold px-5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-deep sm:text-sm">
              {declaration.chant}
            </figcaption>
          </div>
        </motion.figure>

        {/* ─── ONE STORY IN EVERY PRIMARY SCHOOL ─── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mx-auto mt-10 grid max-w-6xl gap-8 rounded-[1.75rem] bg-white p-6 ring-1 ring-line shadow-[0_25px_60px_-30px_rgba(10,37,64,0.35)] sm:mt-12 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-volta-red sm:text-[11px]">
              <HiOutlineAcademicCap size={15} aria-hidden />
              A call to every government
            </div>
            <h3 className="mt-3 font-display text-2xl font-light leading-tight text-ink-90 sm:text-3xl">{schoolsCall.title}</h3>
            <p className="mt-4 text-base leading-relaxed text-ink-70">{schoolsCall.lead}</p>
            <p className="mt-5 inline-flex rounded-full bg-volta-gold/15 px-3.5 py-1.5 text-xs font-semibold text-ink-90 ring-1 ring-volta-gold/40 sm:text-sm">
              {schoolsCall.editions}
            </p>
          </div>
          <div>
            <ol className="space-y-3">
              {schoolsCall.steps.map((s, i) => (
                <li key={s} className="flex gap-4 rounded-2xl bg-paper/70 p-4 ring-1 ring-line">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-deep font-display text-lg font-semibold text-volta-gold">
                    {i + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-ink-70 sm:text-[15px]">{s}</p>
                </li>
              ))}
            </ol>
            <a
              href={`mailto:${schoolsCall.email}?subject=${encodeURIComponent('Ministry of Education — Wonders in primary schools')}`}
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-ink-90 underline decoration-volta-gold/70 underline-offset-4 transition hover:text-volta-red"
            >
              <HiOutlineMail size={16} aria-hidden />
              Ministries of Education: {schoolsCall.email}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
