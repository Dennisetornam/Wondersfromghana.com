import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';
import { BubbleField } from '../animations/BubbleField';
import { SunRays } from '../animations/SunRays';
import { Sparkles } from '../animations/Sparkles';
import { Seaweed } from '../animations/Seaweed';
import { ScrollCue } from '../ui/ScrollCue';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { charSrcSet } from '../../lib/images';

export function Hero() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.to('[data-parallax="far"]', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('[data-parallax="near"]', {
        yPercent: 60,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('[data-hero-title]', {
        yPercent: -18,
        opacity: 0.55,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-b from-deep via-[#0E3556] to-river pt-20 md:pt-24"
      aria-label="Hero"
    >
      <div data-parallax="far" className="absolute inset-0">
        <SunRays opacity={0.6} />
      </div>

      <BubbleField count={28} className="z-0" />

      <div data-parallax="near" className="absolute inset-0 z-10">
        <Seaweed src="/images/textures/seaweed-1.webp" side="left" height="55%" delay={0} opacity={0.4} loading="eager" />
        <Seaweed src="/images/textures/seaweed-2.webp" side="right" height="62%" delay={0.7} opacity={0.45} loading="eager" />
      </div>

      {/* Content */}
      <div className="container-x relative z-20 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div data-hero-title className="text-paper">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-7 inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.32em] text-paper/85 backdrop-blur-md ring-1 ring-white/15"
          >
            <span className="h-2 w-2 rounded-full bg-volta-gold shadow-[0_0_12px_rgba(244,180,0,0.9)]" />
            Four Books &middot; Seven Wonders &middot; From the Volta River, Ghana
          </motion.div>

          {/* HERO HEADLINE — Fraunces italic light + Caprasimo (playful chunky display) in WHITE */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.22 }}
            className="leading-[0.92] tracking-[-0.015em]"
          >
            <span
              className="block font-display text-[clamp(1.25rem,2.6vw,1.875rem)] italic text-paper/65"
              style={{ fontWeight: 300, fontVariationSettings: '"opsz" 14' }}
            >
              A series of
            </span>

            <span
              className="mt-3 block font-fancy text-[clamp(3.75rem,10.5vw,8rem)] leading-[0.92] text-paper"
              style={{ textShadow: '0 6px 28px rgba(10,37,64,0.45), 0 2px 0 rgba(255,255,255,0.08)' }}
            >
              <span className="inline-block">wonder</span>
              <span
                className="font-display italic text-paper/80"
                style={{ fontWeight: 400, fontVariationSettings: '"opsz" 60' }}
              >
                ,
              </span>{' '}
              <span className="inline-block">prayer</span>
            </span>

            <span className="mt-0 flex items-baseline gap-2 sm:gap-3">
              <span
                className="font-display italic text-[clamp(2.5rem,5.5vw,4rem)] text-paper/80"
                style={{ fontWeight: 400, fontVariationSettings: '"opsz" 96' }}
              >
                &amp;
              </span>
              <span
                className="font-fancy text-[clamp(3.75rem,10.5vw,8rem)] leading-[0.92] text-paper"
                style={{ textShadow: '0 6px 28px rgba(10,37,64,0.45), 0 2px 0 rgba(255,255,255,0.08)' }}
              >
                <span className="inline-block">miracle</span>
                <span className="text-volta-gold">.</span>
              </span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-8 max-w-prose text-body-lg leading-relaxed text-paper/85"
            style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 300 }}
          >
            One unforgettable little fish. Four luminous storybooks from Ghana — where the Volta River
            kisses the Atlantic ocean. A children&apos;s tale of longing, praying and belonging, that ends in a
            royal naming ceremony and a joyful Play Day.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.78 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button as="a" href="#book-wish" variant="primary" size="lg" iconRight={<span>→</span>}>
              Read the Story
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.05 }}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-paper/70"
          >
            <div className="flex items-center gap-2">
              <span className="text-volta-gold">★★★★★</span>
              <span>4.9 · 600+ families</span>
            </div>
            <span className="hidden h-1 w-1 rounded-full bg-paper/30 sm:block" />
            <span>Ages 4–9 · read-aloud picture books</span>
            <span className="hidden h-1 w-1 rounded-full bg-paper/30 sm:block" />
            <span>Ghana • America • Diaspora • Worldwide</span>
          </motion.div>
        </div>

        {/* PAINTERLY FƐƐFƐƆ — the actual book illustration on transparent bg */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto flex w-full max-w-lg items-center justify-center lg:max-w-none"
        >
          <Sparkles count={22} seed={4} className="z-10" color="#F5C842" />

          {/* Glow halo */}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(245,200,66,0.55) 0%, rgba(255,143,163,0.3) 35%, transparent 65%)',
            }}
          />

          {/* Breathing float — pure CSS so it costs no JavaScript per frame */}
          <div className={reduced ? 'relative' : 'relative animate-hero-float'}>
            <img
              src="/images/characters/fefeo-singing.webp"
              srcSet={charSrcSet('/images/characters/fefeo-singing.webp')}
              sizes="(min-width: 1024px) 520px, (min-width: 640px) 512px, 90vw"
              width={1000}
              height={1000}
              alt="The most beautiful fish of the Volta River, singing with joy — her scales glittering in gold, red, purple, blue and silver"
              className="relative z-10 mx-auto h-auto w-full max-w-[520px] select-none"
              draggable="false"
              fetchpriority="high"
              style={{
                filter:
                  'drop-shadow(0 30px 50px rgba(10,37,64,0.45)) drop-shadow(0 0 60px rgba(245,200,66,0.25))',
              }}/>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2">
        <ScrollCue label="Dive in" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-river/40"
      />
    </section>
  );
}
