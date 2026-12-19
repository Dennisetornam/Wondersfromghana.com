import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { HiPlay, HiOutlineExternalLink, HiArrowDown } from 'react-icons/hi';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { StepVideo } from '../ui/StepVideo';
import { cn } from '../../lib/utils';
import { roadmap, roadmapWithStatus } from '../../data/roadmap';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Roadmap — "Arise for 150 million faceless children": the official trailer
 * and the road map from the UNGA81 launch to zero unregistered children by
 * 2030. Done / Next up update themselves from today's date.
 *
 * Desktop: trailer + intro in a sticky left column, timeline on the right.
 * Phones/tablets: intro, trailer, then the timeline.
 */
export function Roadmap() {
  const steps = useMemo(() => roadmapWithStatus(), []);

  return (
    <section
      id={roadmap.id}
      // z-10 keeps the timeline above the decorative SwimmingLayer (z-5)
      className="section-contain relative isolate z-10 overflow-hidden bg-gradient-to-b from-paper via-[#FFF6E6] to-paper py-20 sm:py-24 lg:py-28"
      aria-labelledby="roadmap-title"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(244,180,0,0.28), transparent 70%)' }}
      />

      <div className="container-x relative">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* ─── INTRO + TRAILER ─── */}
          <div className="text-center lg:sticky lg:top-28 lg:self-start lg:text-left">
            <Eyebrow>{roadmap.eyebrow}</Eyebrow>
            <RevealText
              as="h2"
              id="roadmap-title"
              className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight text-ink-90"
            >
              {roadmap.title}
            </RevealText>
            <p className="mx-auto mt-5 max-w-xl text-body-lg leading-relaxed text-ink-70 lg:mx-0">{roadmap.intro}</p>

            <div className="mx-auto mt-6 flex max-w-md items-stretch gap-3 text-left lg:mx-0" aria-label="From 150 million to zero by 2030">
              <Stat value="150M" label="children unregistered today" className="text-volta-red" />
              <span aria-hidden className="grid place-items-center text-volta-gold">
                <HiArrowDown className="-rotate-90" size={22} />
              </span>
              <Stat value="0" label="by 2030, every child counted" className="text-volta-green" />
            </div>

            <Trailer />
          </div>

          {/* ─── TIMELINE ─── */}
          <ol className="relative" aria-label="Road map">
            {steps.map((s, i) => (
              <Step key={s.title} step={s} last={i === steps.length - 1} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label, className }) {
  return (
    <div className="min-w-0 flex-1 rounded-2xl bg-white px-4 py-3 ring-1 ring-line shadow-soft">
      <div className={cn('font-display text-3xl font-semibold leading-none sm:text-4xl', className)}>{value}</div>
      <div className="mt-1.5 text-xs leading-snug text-ink-50 sm:text-sm">{label}</div>
    </div>
  );
}

/** Portrait trailer in a phone-style frame; nothing downloads until Play. */
function Trailer() {
  const { trailer } = roadmap;
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);

  function play() {
    const v = videoRef.current;
    if (!v) return;
    // One video at a time on the page
    document.querySelectorAll('video').forEach((el) => el !== v && el.pause());
    setStarted(true);
    v.play().catch(() => {});
  }

  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: EASE }}
      className="mx-auto mt-8 w-full max-w-[300px] lg:mx-0"
    >
      <div className="relative overflow-hidden rounded-[2rem] bg-deep p-2 shadow-[0_30px_70px_-25px_rgba(10,37,64,0.55)] ring-1 ring-ink-90/10">
        <div className="relative overflow-hidden rounded-[1.6rem] bg-deep" style={{ aspectRatio: `${trailer.width} / ${trailer.height}` }}>
          <video
            ref={videoRef}
            src={trailer.src}
            poster={trailer.poster}
            width={trailer.width}
            height={trailer.height}
            preload="none"
            playsInline
            controls={started}
            className="absolute inset-0 h-full w-full object-cover"
            aria-label={trailer.title}
          />
          {!started && (
            <button
              type="button"
              onClick={play}
              className="group absolute inset-0 grid place-items-center bg-gradient-to-t from-deep/70 via-deep/10 to-transparent focus-visible:outline-none"
              aria-label={`Play ${trailer.title}`}
            >
              <span className="grid h-16 w-16 place-items-center rounded-full bg-volta-gold text-deep shadow-[0_10px_30px_-6px_rgba(244,180,0,0.8)] ring-4 ring-white/30 transition-transform duration-300 group-hover:scale-110 group-focus-visible:ring-white">
                <HiPlay size={30} className="translate-x-0.5" aria-hidden />
              </span>
              <span className="absolute inset-x-0 bottom-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-paper">
                Watch the trailer · 2:47
              </span>
            </button>
          )}
        </div>
      </div>
      <figcaption className="mt-3 text-center text-sm font-semibold text-ink-70 lg:text-left">{trailer.title}</figcaption>
    </motion.figure>
  );
}

const DOT = {
  done: 'bg-[#1E5E3B] ring-4 ring-paper',
  next: 'bg-volta-gold ring-[6px] ring-volta-gold/25',
  upcoming: 'bg-paper ring-2 ring-[#D4A23A]',
};

function Step({ step, last, index }) {
  const { status, link } = step;
  const isNext = status === 'next';

  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: Math.min(index, 3) * 0.05, ease: EASE }}
      className={cn('relative pl-10 sm:pl-12', last ? 'pb-0' : 'pb-8 sm:pb-9')}
    >
      {/* Rail + marker */}
      {!last && <span aria-hidden className="absolute bottom-0 left-[11px] top-3 w-px bg-[#E6D3A8] sm:left-[13px]" />}
      <span aria-hidden className={cn('absolute left-0 top-1 h-[23px] w-[23px] rounded-full sm:h-[27px] sm:w-[27px]', DOT[status])} />

      <div
        className={cn(
          isNext && '-mx-1 rounded-2xl bg-white p-4 ring-1 ring-volta-gold/50 shadow-[0_20px_45px_-28px_rgba(10,37,64,0.5)] sm:p-5',
          step.goal && 'rounded-2xl bg-deep p-4 text-paper sm:p-5'
        )}
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className={cn('text-[11px] font-bold uppercase tracking-[0.16em] sm:text-xs', step.goal ? 'text-volta-gold' : 'text-[#8A6500]')}>
            {step.when}
            {step.place && ` · ${step.place}`}
          </span>
          {status === 'done' && (
            <span className="rounded-full bg-[#1E5E3B]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#1E5E3B]">
              Done
            </span>
          )}
          {isNext && (
            <span className="rounded-full bg-volta-gold px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-deep">
              Next up
            </span>
          )}
        </div>
        <h3
          className={cn(
            'mt-1.5 font-display font-semibold leading-snug',
            step.goal ? 'text-3xl text-paper' : 'text-lg text-ink-90 sm:text-xl'
          )}
        >
          {step.title}
        </h3>
        <p className={cn('mt-1.5 text-sm leading-relaxed sm:text-[15px]', step.goal ? 'text-paper/80' : 'text-ink-70')}>
          {step.text}
          {link && !isNext && (
            <>
              {' '}
              <a
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="font-semibold text-[#8A6500] underline decoration-volta-gold/60 underline-offset-4 transition hover:text-ink-90"
              >
                {link.label}
              </a>
            </>
          )}
        </p>
        {link && isNext && (
          <a
            href={link.href}
            {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="mt-3.5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-volta-gold px-5 text-sm font-semibold text-deep shadow-[0_10px_25px_-10px_rgba(244,180,0,0.9)] transition hover:-translate-y-0.5 hover:bg-[#FFC21A]"
          >
            {link.label}
            {link.external && <HiOutlineExternalLink size={16} aria-hidden />}
          </a>
        )}
        {/* The next step's video plays in Up Next; any other step plays it here */}
        {step.video &&
          (isNext ? (
            <a
              href="#up-next"
              className="mt-3.5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-volta-gold px-5 text-sm font-semibold text-deep shadow-[0_10px_25px_-10px_rgba(244,180,0,0.9)] transition hover:-translate-y-0.5 hover:bg-[#FFC21A]"
            >
              <HiPlay size={16} aria-hidden />
              {step.video.cta || step.video.label}
            </a>
          ) : (
            <StepVideo video={step.video} className="mt-4 max-w-xl" />
          ))}
      </div>
    </motion.li>
  );
}
