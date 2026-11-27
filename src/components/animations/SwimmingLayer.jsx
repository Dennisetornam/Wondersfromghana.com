import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { charSmallSrcSet, charVariant } from '../../lib/images';

/**
 * Global swimming layer — painterly characters swim across the page on scroll.
 * Each fish has a "stage" defined as a y-range (in viewport multiples).
 * Outside its stage it fades out. Inside, it travels horizontally + bobs vertically.
 *
 * All character PNGs here are transparent painterly cutouts from the books.
 */

const CAST = [
  // HERO ACT — singing The Most Beautiful Fish ushers you in (small, top corner)
  {
    src: '/images/characters/fefeo-singing.webp',
    size: 95,
    y: '12vh',
    range: [0.05, 1.6],
    fromX: '-22vw',
    toX: '118vw',
    flip: false,
    opacity: 0.75,
    wave: 28,
    rotate: 6,
  },
  // WORLD INTRO — frog appears, hops along
  {
    src: '/images/characters/frog-questions.webp',
    size: 110,
    y: '60vh',
    range: [0.8, 2.4],
    fromX: '118vw',
    toX: '-22vw',
    flip: true,
    opacity: 0.65,
    wave: 18,
    rotate: -4,
  },
  // SERIES PROMISE — small singing fish returns
  {
    src: '/images/characters/fefeo-singing.webp',
    size: 80,
    y: '32vh',
    range: [2.0, 3.6],
    fromX: '-22vw',
    toX: '118vw',
    flip: true,
    opacity: 0.6,
    wave: 35,
    rotate: 8,
  },
  // BOOK I (wish) — crying The Most Beautiful Fish, the longing
  {
    src: '/images/characters/fefeo-crying.webp',
    size: 130,
    y: '34vh',
    range: [3.4, 5.4],
    fromX: '118vw',
    toX: '-22vw',
    flip: false,
    opacity: 0.7,
    wave: 22,
    rotate: -3,
  },
  // BOOK II (prayer) — King & Queen drift through
  {
    src: '/images/characters/king-queen.webp',
    size: 150,
    y: '20vh',
    range: [5.2, 7.4],
    fromX: '-26vw',
    toX: '118vw',
    flip: false,
    opacity: 0.55,
    wave: 26,
    rotate: 0,
  },
  // BOOK III (miracle) — Yawa, the calm, lonely whale, drifting slowly
  {
    src: '/images/characters/yawa.webp',
    size: 240,
    y: '38vh',
    range: [7.2, 9.8],
    fromX: '-32vw',
    toX: '120vw',
    flip: false,
    opacity: 0.7,
    wave: 18,
    rotate: 0,
  },
  // BUNDLE / SOUL NAME — singing The Most Beautiful Fish celebrates
  {
    src: '/images/characters/fefeo-singing.webp',
    size: 110,
    y: '24vh',
    range: [9.5, 12.5],
    fromX: '118vw',
    toX: '-22vw',
    flip: true,
    opacity: 0.8,
    wave: 30,
    rotate: 10,
  },
];

export function SwimmingLayer() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      const vh = window.innerHeight;

      gsap.utils.toArray('[data-swim-fish]').forEach((el) => {
        const r0 = parseFloat(el.dataset.r0);
        const r1 = parseFloat(el.dataset.r1);
        const wave = parseFloat(el.dataset.wave) || 30;
        const maxOpacity = parseFloat(el.dataset.maxOpacity || 0.7);

        const startY = r0 * vh;
        const endY = r1 * vh;

        gsap.set(el, { x: el.dataset.fromx, opacity: 0 });

        // Horizontal traversal tied to scroll
        gsap.to(el, {
          x: el.dataset.tox,
          ease: 'none',
          scrollTrigger: {
            start: startY,
            end: endY,
            scrub: 1.4,
          },
        });

        // Vertical sine wobble + gentle rotation breathing — endless loops, so
        // they're created paused and only play while this fish is on stage.
        const wobble = [
          gsap.to(el, {
            y: `+=${wave}`,
            duration: 3 + Math.random() * 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            paused: true,
          }),
          gsap.to(el, {
            rotate: `+=4`,
            duration: 4 + Math.random() * 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            paused: true,
          }),
        ];
        ScrollTrigger.create({
          start: Math.max(0, startY - vh * 0.25),
          end: endY + vh * 0.15,
          onToggle: (self) => wobble.forEach((t) => (self.isActive ? t.play() : t.pause())),
        });

        // Fade in
        gsap.fromTo(
          el,
          { opacity: 0 },
          {
            opacity: maxOpacity,
            ease: 'none',
            scrollTrigger: {
              start: Math.max(0, startY - vh * 0.25),
              end: startY + vh * 0.25,
              scrub: true,
            },
          }
        );
        // Fade out
        gsap.to(el, {
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            start: endY - vh * 0.25,
            end: endY + vh * 0.15,
            scrub: true,
          },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      // Swimmers render at 60% size on phones so they don't cover content
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden [--swim-scale:0.6] md:[--swim-scale:1]"
    >
      {CAST.map((c, i) => (
        <div
          key={i}
          data-swim-fish
          data-fromx={c.fromX}
          data-tox={c.toX}
          data-r0={c.range[0]}
          data-r1={c.range[1]}
          data-wave={c.wave}
          data-max-opacity={c.opacity}
          className="absolute will-change-transform"
          style={{
            top: c.y,
            left: 0,
            transform: `rotate(${c.rotate}deg)`,
          }}
        >
          {/* Swimmers are drawn at most 240px wide (60% of that on phones) */}
          <img
            src={charVariant(c.src, 480)}
            srcSet={charSmallSrcSet(c.src)}
            sizes={`(max-width: 767px) ${Math.round(c.size * 0.6)}px, ${c.size}px`}
            alt=""
            width={c.size}
            height={c.size}
            loading="lazy"
            decoding="async"
            draggable="false"
            style={{
              width: `calc(${c.size}px * var(--swim-scale, 1))`,
              height: 'auto',
              transform: c.flip ? 'scaleX(-1)' : undefined,
              filter: 'drop-shadow(0 10px 20px rgba(10,37,64,0.3))',
            }}
          />
        </div>
      ))}
    </div>
  );
}
