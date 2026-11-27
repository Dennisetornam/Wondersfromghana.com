import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { HiVolumeUp, HiVolumeOff, HiPlay, HiPause } from 'react-icons/hi';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { BubbleField } from '../animations/BubbleField';
import { Sparkles } from '../animations/Sparkles';
import { testimonials } from '../../data/testimonials';
import { cn } from '../../lib/utils';

const aspectClass = {
  portrait: 'aspect-[9/16]',
  square: 'aspect-square',
  landscape: 'aspect-video',
};

/**
 * Per-testimonial card. Each owns its own <video> + play/mute state so
 * users can interact with cards independently. Visibility-based autoplay
 * uses IntersectionObserver — pauses when off-screen (saves battery).
 */
function TestimonialCard({ t, index }) {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  // Each video only loads metadata once it nears the viewport — saves bandwidth + CPU
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // Pre-loader: bump preload from "none" → "metadata" when getting close
    const preloader = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShouldLoad(true);
          preloader.disconnect();
        }
      },
      { rootMargin: '300px' } // start loading 300px before it enters view
    );
    preloader.observe(v);

    // Play / pause based on actual visibility
    const visibility = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            v.play().catch(() => {});
            setPlaying(true);
          } else {
            v.pause();
            setPlaying(false);
          }
        }
      },
      { threshold: 0.25 }
    );
    visibility.observe(v);

    return () => {
      preloader.disconnect();
      visibility.disconnect();
    };
  }, []);

  function toggleMute() {
    const v = videoRef.current;
    if (!v) return;

    // Only one card should have sound at a time — mute all others first.
    if (v.muted) {
      document.querySelectorAll('video[data-testimonial]').forEach((el) => {
        if (el !== v) el.muted = true;
      });
    }
    v.muted = !v.muted;
    setMuted(v.muted);
  }

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }

  return (
    <motion.figure
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-[300px] sm:max-w-md"
    >
      {/* Video — phone-frame styling around portrait aspect */}
      <div className="relative">
        <div className="relative rounded-[2rem] bg-gradient-to-br from-volta-gold/40 via-volta-red/20 to-volta-gold/40 p-1.5 shadow-[0_30px_60px_-20px_rgba(10,37,64,0.4)] sm:rounded-[2.5rem] sm:shadow-[0_40px_80px_-20px_rgba(10,37,64,0.4)]">
          <div className="relative overflow-hidden rounded-[1.65rem] bg-deep ring-1 ring-white/10 sm:rounded-[2.1rem]">
            <video
              ref={videoRef}
              data-testimonial
              src={shouldLoad ? t.video : undefined}
              poster={t.poster}
              className={cn('block h-auto w-full', aspectClass[t.aspect] || aspectClass.portrait)}
              muted={muted}
              loop
              playsInline
              preload={shouldLoad ? 'metadata' : 'none'}
              onClick={togglePlay}
              aria-label={`Testimonial video — ${t.author}`}
            />

            {/* Bottom mask for control contrast */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent"
            />

            {/* Controls */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? 'Pause video' : 'Play video'}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-paper ring-1 ring-white/30 backdrop-blur-md transition hover:bg-white/25 sm:h-10 sm:w-10"
              >
                {playing ? <HiPause size={16} /> : <HiPlay size={16} />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Unmute video' : 'Mute video'}
                className="inline-flex items-center gap-1.5 rounded-full bg-volta-gold/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-deep shadow-soft transition hover:bg-volta-gold sm:gap-2 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.2em]"
              >
                {muted ? <HiVolumeOff size={14} /> : <HiVolumeUp size={14} />}
                <span>{muted ? 'Tap for sound' : 'Sound on'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Floating accent orbs */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-5 -top-3 h-12 w-12 rounded-full bg-volta-gold/40 blur-2xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-5 -right-3 h-16 w-16 rounded-full bg-volta-red/30 blur-2xl"
        />
      </div>

      {/* Caption — sits under the phone frame */}
      <figcaption className="relative mt-8 text-center">
        {/* Stars */}
        <div className="flex items-center justify-center gap-1 text-volta-gold">
          {Array.from({ length: t.rating }, (_, i) => (
            <span key={i} aria-hidden className="text-lg">★</span>
          ))}
          <span className="sr-only">{t.rating} out of 5 stars</span>
        </div>

        <blockquote className="relative mx-auto mt-4 max-w-md font-display text-lg font-light italic leading-relaxed text-ink-90 sm:text-xl">
          <span aria-hidden className="absolute -left-3 -top-4 select-none font-display text-5xl leading-none text-volta-gold/30">&ldquo;</span>
          {t.quote}
          <span aria-hidden className="select-none font-display text-3xl leading-none text-volta-gold/30">&rdquo;</span>
        </blockquote>

        <div className="mx-auto mt-5 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-volta-gold/50" />
          <div>
            <div className="font-display text-base font-semibold text-ink-90">{t.author}</div>
            <div className="text-[10px] uppercase tracking-[0.28em] text-ink-50">{t.location}</div>
          </div>
          <span className="h-px w-8 bg-volta-gold/50" />
        </div>
      </figcaption>
    </motion.figure>
  );
}

export function Testimonial() {
  if (!testimonials.length) return null;
  const multi = testimonials.length > 1;

  return (
    <section
      id="testimonial"
      className="section-contain relative isolate overflow-hidden bg-gradient-to-b from-paper via-[#F8E6E0]/40 to-paper py-24 lg:py-32"
      aria-label="A family's testimonial"
    >
      <BubbleField count={14} seed={71} tint="rgba(255,255,255,0.6)" />
      <Sparkles count={18} seed={203} color="#F4B400" className="opacity-50" />

      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Wonder in the Wild</Eyebrow>
          <RevealText
            as="h2"
            className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight text-ink-90"
          >
            {multi ? 'Real families. Real Wonders.' : 'Watch a Wonder Family in action.'}
          </RevealText>
          <p className="mt-5 text-body-lg leading-relaxed text-ink-70">
            Real families. Real reactions. The series is for everyone the river touches.
          </p>
        </div>

        <div
          className={cn(
            'mx-auto mt-16 grid max-w-6xl gap-x-10 gap-y-16',
            multi ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
          )}
        >
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
