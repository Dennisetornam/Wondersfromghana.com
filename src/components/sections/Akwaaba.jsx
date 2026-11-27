import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPlay, HiPause, HiVolumeUp, HiVolumeOff, HiArrowsExpand } from 'react-icons/hi';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';

/**
 * Akwaaba — cinematic full-bleed homecoming section.
 *
 * Mobile (< lg):
 *   · Video covers the entire section background.
 *   · Heavy darkening at the bottom — copy lives at the bottom (items-end)
 *     because that's where the gradient is darkest.
 *   · Video controls float at TOP-RIGHT so they never collide with the copy,
 *     pagination dots, or CTAs that all live in the bottom third.
 *   · Mute control collapses to an icon (no "Tap for sound" label) so the
 *     three control buttons fit comfortably even on a 320 px phone.
 *
 * Desktop (lg+):
 *   · Same video background, but darkening flips to a left-to-right gradient
 *     so the kente / drummers / royals show clearly on the right while the
 *     copy reads cleanly on the left.
 *   · Controls move to BOTTOM-RIGHT with the full "Tap for sound" pill.
 *
 * Text slots use min-heights so the rotating MOMENTS don't cause layout jitter
 * between transitions.
 */
const MOMENTS = [
  {
    eyebrow: '01 · Arrival',
    title: 'Your homecoming begins at the airport.',
    body: 'The drums sound the moment you land. Royal-family ushers walk you straight out of arrivals at Kotoka, and the whole community already knows your name.',
  },
  {
    eyebrow: '02 · The kente blessing',
    title: 'Kente scarves drape your shoulders.',
    body: 'Elders wrap you in the colours of the Volta River — the same threads that have crossed oceans with the diaspora for generations.',
  },
  {
    eyebrow: '03 · The royal welcome',
    title: 'A Queenmother receives your family.',
    body: 'You are walked into the Volta Palace by ceremonial drummers and dancers — the same ritual the Wonders series was born from.',
  },
  {
    eyebrow: '04 · A weeklong immersion',
    title: 'Ada becomes home for the week.',
    body: 'Ceremonies, feasts, river expeditions, and a community that will know your name and your kradin by the time you fly out.',
  },
];

const ROTATE_MS = 5500;

export function Akwaaba() {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [moment, setMoment] = useState(0);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const io = new IntersectionObserver(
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
    io.observe(v);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setMoment((m) => (m + 1) % MOMENTS.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [playing]);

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

  function toggleMute() {
    const v = videoRef.current;
    if (!v) return;
    document.querySelectorAll('video[data-testimonial], video[data-akwaaba]').forEach((el) => {
      if (el !== v) el.muted = true;
    });
    v.muted = !v.muted;
    setMuted(v.muted);
  }

  function goFullscreen() {
    const v = videoRef.current;
    if (!v) return;
    if (v.requestFullscreen) v.requestFullscreen();
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  }

  function scrollToEvents(e) {
    e.preventDefault();
    const target = document.getElementById('events');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const m = MOMENTS[moment];

  return (
    <section
      id="akwaaba"
      className="relative isolate w-full overflow-hidden text-paper"
      aria-label="Akwaaba — your Wonders homecoming"
    >
      {/* Responsive section height
          - Mobile: svh-based (accounts for mobile browser chrome) with a 600 px floor
          - Tablet: slightly more breathing room
          - Desktop: vh-based, no upper cap */}
      <div className="relative h-[86svh] min-h-[600px] max-h-[860px] w-full sm:h-[80svh] sm:min-h-[680px] sm:max-h-[880px] lg:h-[80vh] lg:max-h-none lg:min-h-[660px]">
        <video
          ref={videoRef}
          data-akwaaba
          src="/videos/homecoming.mp4?v=2026-11-02"
          poster="/videos/homecoming-poster.webp"
          className="absolute inset-0 h-full w-full object-cover"
          muted={muted}
          loop
          playsInline
          preload="metadata"
          onClick={togglePlay}
          aria-label="Akwaaba — Wonders homecoming video"
        />

        {/* Darken layer
            - Mobile: top-to-bottom — heaviest at the bottom where copy lives
            - Desktop: left-to-right — heaviest on the left where copy lives */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-deep/45 via-deep/55 to-deep/95 lg:bg-gradient-to-r lg:from-deep/95 lg:via-deep/65 lg:to-transparent"
        />
        {/* Subtle vignette on desktop only — keeps lower edge weighty without darkening mobile bottom further */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-deep/55 to-transparent lg:block"
        />

        {/* Content overlay
            - Mobile: bottom-anchored with safe bottom padding so it floats above
              the bottom of the viewport
            - Desktop: vertically centered, anchored left */}
        <div className="absolute inset-0 z-10 flex items-end pb-10 sm:pb-14 lg:items-center lg:pb-0">
          <div className="container-x w-full">
            <div className="mx-auto max-w-xl lg:mx-0 lg:max-w-lg xl:max-w-xl">
              {/* Eyebrow */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`eyebrow-${moment}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-paper ring-1 ring-white/25 backdrop-blur-md sm:px-4 sm:text-[11px] sm:tracking-[0.3em]"
                >
                  <span className="h-2 w-2 rounded-full bg-volta-gold shadow-[0_0_10px_rgba(244,180,0,0.9)]" />
                  <span className="whitespace-nowrap">Akwaaba &middot; {m.eyebrow}</span>
                </motion.div>
              </AnimatePresence>

              {/* Title slot — min-h reserves space for up to 2-3 lines so rotation
                  between moments doesn't shift the layout */}
              <div className="mt-4 min-h-[4.5rem] sm:min-h-[5.5rem] lg:min-h-[7rem] xl:min-h-[8rem]">
                <AnimatePresence mode="wait">
                  <motion.h2
                    key={`title-${moment}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
                    className="font-display text-[clamp(1.75rem,5.5vw,3.5rem)] font-light leading-[1.08] tracking-display-tight"
                  >
                    {m.title}
                  </motion.h2>
                </AnimatePresence>
              </div>

              {/* Body slot — min-h reserves the longest body's height at each
                  breakpoint so rotation doesn't cause vertical jitter. M1 is the
                  longest at ~28 words → 5-6 lines on narrow phones. */}
              <div className="mt-4 min-h-[9rem] sm:mt-5 sm:min-h-[8rem] lg:min-h-[8rem]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`body-${moment}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                    className="max-w-prose text-[15px] leading-relaxed text-paper/90 sm:text-base lg:text-lg"
                  >
                    {m.body}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Pagination dots — wrapped in larger tap targets (32 × 32 px) */}
              <div className="mt-5 flex items-center gap-0.5 sm:mt-6 sm:gap-1">
                {MOMENTS.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setMoment(i)}
                    aria-label={`Show moment ${i + 1} of ${MOMENTS.length}`}
                    aria-current={i === moment}
                    className="grid h-8 w-8 place-items-center"
                  >
                    <span
                      className={cn(
                        'h-1.5 rounded-full transition-all duration-500',
                        i === moment
                          ? 'w-8 bg-volta-gold shadow-[0_0_10px_rgba(244,180,0,0.7)]'
                          : 'w-1.5 bg-paper/40'
                      )}
                    />
                  </button>
                ))}
              </div>

              {/* CTAs — stack on mobile, inline on small+ */}
              <div className="mt-5 flex w-full flex-col gap-3 sm:mt-7 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
                <Button
                  as="a"
                  href="#events"
                  onClick={scrollToEvents}
                  variant="primary"
                  size="lg"
                  iconRight={<span>→</span>}
                  className="w-full sm:w-auto"
                >
                  Book Your Homecoming
                </Button>
                <Button
                  as="a"
                  href="#world"
                  variant="ghost"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Video controls
            - Mobile: TOP-RIGHT corner, compact icon-only mute
            - Desktop: BOTTOM-RIGHT with the full "Tap for sound" pill
            Top spacing on mobile clears the fixed navbar (≈ 72 px) */}
        <div className="absolute right-3 top-20 z-20 flex items-center gap-2 sm:right-5 sm:top-24 lg:bottom-6 lg:right-6 lg:top-auto">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pause video' : 'Play video'}
            className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-paper ring-1 ring-white/30 backdrop-blur-md transition hover:bg-white/25 sm:h-11 sm:w-11"
          >
            {playing ? <HiPause size={16} /> : <HiPlay size={16} />}
          </button>

          {/* Mute — icon-only on mobile, pill with label on desktop */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute video' : 'Mute video'}
            className="grid h-10 w-10 place-items-center rounded-full bg-volta-gold/95 text-deep ring-1 ring-volta-gold/40 shadow-soft transition hover:bg-volta-gold sm:h-11 sm:w-11 lg:flex lg:h-auto lg:w-auto lg:items-center lg:gap-2 lg:rounded-full lg:px-4 lg:py-2.5 lg:text-xs lg:font-semibold lg:uppercase lg:tracking-[0.2em] lg:ring-0"
          >
            {muted ? <HiVolumeOff size={16} /> : <HiVolumeUp size={16} />}
            <span className="hidden lg:inline">{muted ? 'Tap for sound' : 'Sound on'}</span>
          </button>

          <button
            type="button"
            onClick={goFullscreen}
            aria-label="Watch fullscreen"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-paper ring-1 ring-white/30 backdrop-blur-md transition hover:bg-white/25 sm:h-11 sm:w-11"
          >
            <HiArrowsExpand size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
