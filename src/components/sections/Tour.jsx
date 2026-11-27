import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiLocationMarker, HiOutlineBookOpen, HiOutlineMail, HiOutlineMusicNote } from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';
import { Eyebrow } from '../ui/Eyebrow';
import { Button } from '../ui/Button';
import { RevealText } from '../ui/RevealText';
import { RegisterFamilyModal } from '../ui/RegisterFamilyModal';
import { cn } from '../../lib/utils';
import { tone } from '../../lib/tones';
import { community } from '../../data/community';
import { tourCities, tourWeeks, finalWeek, tourSong, tourPartners } from '../../data/tour';

const EASE = [0.16, 1, 0.3, 1];
const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: EASE },
});

/**
 * 7 Weeks of Wonder · Roll Out Tour (Jan 3 – Feb 14, 2027) — 7 cities, one
 * Wonder of Every Child each week, ending with the Final Week of Wonder and
 * the Mass Naming Ceremony in New York. Section id stays `tour`.
 */
export function Tour() {
  const [registerOpen, setRegisterOpen] = useState(false);
  const hostMail = `mailto:info@wondersfromghana.com?subject=${encodeURIComponent('Host a Day of Wonder in our city')}`;

  return (
    <section
      id="tour"
      className="section-contain relative isolate overflow-hidden bg-deep py-24 text-paper lg:py-32"
      aria-label="7 Weeks of Wonder Roll Out Tour"
    >
      <div className="grain" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-50"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(244,180,0,0.25), transparent 70%)',
        }}
      />

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow light>The first 7 Sundays of 2027 · January 3 – February 14</Eyebrow>
          <RevealText
            as="h2"
            className="mt-6 block font-display text-display-2 font-light leading-display tracking-display-tight"
          >
            7 Weeks of Wonder · Roll Out Tour
          </RevealText>
          <p className="mt-6 text-body-lg leading-relaxed text-paper/80">
            Each week, families, schools and churches read the 4 Wonders books and study one of the 7 Wonders of
            Every Child. Weeks 1–6 are the Roll Out Tour; week 7 is the Final Week of Wonder in New York.
          </p>
        </div>

        {/* ─── 7 CITIES ─── */}
        <ul className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 lg:gap-4">
          {tourCities.map((c, i) => (
            <motion.li
              key={c.city}
              {...reveal(i * 0.04)}
              className={cn(
                'relative rounded-2xl border bg-white/5 p-4 backdrop-blur-md transition hover:bg-white/10',
                c.featured
                  ? 'col-span-2 border-volta-gold/60 shadow-[0_0_40px_-12px_rgba(244,180,0,0.55)] sm:col-span-2 lg:col-span-1'
                  : 'border-white/10'
              )}
            >
              <HiLocationMarker className="text-volta-gold" size={18} aria-hidden />
              <div className="mt-2 font-display text-lg font-semibold leading-tight sm:text-xl">{c.city}</div>
              <div className="mt-0.5 text-xs text-paper/65">{c.region}</div>
              {c.note && (
                <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-volta-gold">{c.note}</div>
              )}
            </motion.li>
          ))}
        </ul>

        {/* ─── 7 WEEKS ─── */}
        <motion.ol {...reveal()} className="mx-auto mt-10 max-w-6xl space-y-2.5">
          {tourWeeks.map((w) => {
            const t = tone(w.tone);
            return (
              <li
                key={w.week}
                className={cn(
                  'grid grid-cols-[5.5rem_1fr] items-center gap-x-4 gap-y-1 rounded-xl px-4 py-3 sm:grid-cols-[7.5rem_1fr_auto] sm:px-5',
                  t.card
                )}
              >
                <span className="row-span-2 text-[11px] font-bold uppercase tracking-[0.14em] sm:row-span-1 sm:text-xs">
                  Week {w.week}
                  <span className={cn('block font-semibold normal-case tracking-normal', t.muted)}>{w.date}</span>
                </span>
                <span className="font-display text-base font-semibold leading-snug sm:text-lg">
                  {w.wonder} <span className={cn('font-body text-sm font-medium', t.muted)}>· {w.article}</span>
                </span>
                <span className={cn('inline-flex items-center gap-1.5 text-xs font-semibold sm:justify-end sm:text-sm', t.muted)}>
                  <HiOutlineBookOpen size={14} aria-hidden className="shrink-0" />
                  {w.book}
                </span>
              </li>
            );
          })}
        </motion.ol>

        {/* ─── FINAL WEEK · SONG ─── */}
        <div className="mx-auto mt-6 grid max-w-6xl gap-5 lg:grid-cols-[1.25fr_1fr]">
          <motion.article {...reveal()} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl font-light leading-tight sm:text-3xl">{finalWeek.title}</h3>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-volta-gold">{finalWeek.place}</span>
            </div>
            <ul className="mt-5 divide-y divide-white/10">
              {finalWeek.days.map((d) => (
                <li
                  key={d.day}
                  className={cn(
                    'grid grid-cols-[6.5rem_1fr] gap-4 py-3 text-sm leading-snug sm:text-[15px]',
                    d.highlight && '-mx-3 rounded-xl bg-volta-gold px-3 text-deep'
                  )}
                >
                  <span className={cn('font-bold uppercase tracking-[0.1em]', d.highlight ? 'text-deep' : 'text-paper/70')}>{d.day}</span>
                  <span className={d.highlight ? 'font-semibold' : 'text-paper/85'}>{d.what}</span>
                </li>
              ))}
            </ul>
            <Button
              type="button"
              onClick={() => setRegisterOpen(true)}
              variant="primary"
              size="lg"
              magnetic={false}
              iconRight={<span aria-hidden>↗</span>}
              className="mt-6 w-full sm:w-auto"
            >
              Register Your Family
            </Button>
          </motion.article>

          <motion.article
            {...reveal(0.08)}
            className="flex flex-col rounded-[1.5rem] bg-gradient-to-br from-prayer-aubergine to-[#3A1F5A] p-6 shadow-[0_30px_70px_-35px_rgba(0,0,0,0.7)] sm:p-8"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 text-volta-gold">
              <HiOutlineMusicNote size={20} aria-hidden />
            </span>
            <h3 className="mt-4 font-display text-2xl font-light leading-tight sm:text-3xl">{tourSong.title}</h3>
            <blockquote className="mt-3 font-display text-lg italic leading-relaxed text-paper/90">
              &ldquo;{tourSong.quote}&rdquo;
            </blockquote>
            <p className="mt-3 text-sm font-semibold">{tourSong.by}</p>
            <p className="text-xs text-paper/70">{tourSong.role}</p>
            <div className="mt-auto flex flex-col gap-2 pt-6 sm:flex-row sm:flex-wrap sm:gap-x-6">
              <a
                href={hostMail}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold underline decoration-volta-gold/60 underline-offset-4 transition hover:text-volta-gold"
              >
                <HiOutlineMail size={16} aria-hidden />
                Host a Day of Wonder in your city
              </a>
              <a
                href={community.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#5BEA92] underline decoration-[#25D366]/50 underline-offset-4 transition hover:text-[#8BF3B4]"
              >
                <FaWhatsapp size={16} aria-hidden />
                Follow the tour on WhatsApp
              </a>
            </div>
          </motion.article>
        </div>

        {/* ─── PARTNERS ─── */}
        <div className="mx-auto mt-6 max-w-6xl rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:p-8">
          <div className="text-xs font-semibold uppercase tracking-[0.28em] text-volta-gold">In Partnership With</div>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {tourPartners.map((p) => (
              <li key={p.name}>
                <div className="font-display text-lg font-semibold">{p.name}</div>
                <div className="text-sm text-paper/65">{p.title}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <RegisterFamilyModal open={registerOpen} onClose={() => setRegisterOpen(false)} />
    </section>
  );
}
