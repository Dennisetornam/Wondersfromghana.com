import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Eyebrow } from '../ui/Eyebrow';
import { BookMockup } from '../ui/BookMockup';
import { RevealText } from '../ui/RevealText';
import { Sparkles } from '../animations/Sparkles';
import { books } from '../../data/books';
import { useReducedMotion } from '../../hooks/useReducedMotion';

// Final fan positions for the four books (xPercent of a book's own width).
const FAN = [
  { xPercent: -135, yPercent: 14, rotate: -9 },
  { xPercent: -45, yPercent: 2, rotate: -3 },
  { xPercent: 45, yPercent: 2, rotate: 3 },
  { xPercent: 135, yPercent: 14, rotate: 9 },
];

/**
 * Stack → Fan transition.
 * Books start centered & stacked. As you scroll into the section,
 * they fan out into their final four-book positions.
 * Phones get a calm 2×2 grid instead.
 */
export function SeriesPromise() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Tablet & desktop (>= sm): cinematic stack → fan transition
      mm.add('(min-width: 640px)', () => {
        const books = gsap.utils.toArray('[data-promise-book]');
        gsap.set(books, { xPercent: 0, yPercent: 0, rotate: 0, scale: 0.96, opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 70%',
            end: 'top 25%',
            scrub: 1,
          },
        });

        tl.to(books, { opacity: 1, scale: 1, duration: 0.4, stagger: 0.08 });
        books.forEach((book, i) => {
          if (FAN[i]) tl.to(book, { ...FAN[i], ease: 'power2.out', duration: 0.6 }, '<');
        });
      });

      // Mobile (< sm): simple vertical fade-up — no transforms, no overflow
      mm.add('(max-width: 639px)', () => {
        const books = gsap.utils.toArray('[data-promise-book]');
        gsap.set(books, { opacity: 0, y: 30 });
        gsap.to(books, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.18,
          ease: 'power2.out',
          scrollTrigger: { trigger: ref.current, start: 'top 80%' },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={ref}
      id="trilogy"
      className="relative isolate overflow-hidden bg-gradient-paper py-28 lg:py-40"
      aria-label="The Series Promise"
    >
      <Sparkles count={20} seed={11} color="#F4B400" className="opacity-50" />

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Four Books · Seven Wonders</Eyebrow>
          <RevealText
            as="h2"
            className="mt-6 block font-display text-display-2 font-light leading-display tracking-display-tight text-ink-90"
          >
            One Wish. One Prayer. One Miracle. One Family.
          </RevealText>
          <RevealText
            as="p"
            className="mt-6 block text-body-lg leading-relaxed text-ink-70"
            stagger={0.025}
            duration={0.6}
          >
            A read-aloud picture-book series that brings a child&apos;s rights from the UN Convention on the Rights of the Child to life. Read each on its own — or journey through all four, the way it was meant to be told.
          </RevealText>

          {/* Editions available — the range of language + format the series ships in */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-volta-gold/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-90 ring-1 ring-volta-gold/40 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-volta-gold" />
              Bilingual · 4 Ghanaian languages
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-volta-red/12 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-90 ring-1 ring-volta-red/40 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-volta-red" />
              10 Colouring books · 10 global languages
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-volta-green/12 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-90 ring-1 ring-volta-green/40 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-volta-green" />
              Story books · 4 Ghanaian languages
            </span>
          </div>
          <p className="mt-3 text-xs italic text-ink-50 sm:text-sm">
            Story books in 4 Ghanaian languages available under <span className="font-semibold text-ink-70">One Wish</span> and <span className="font-semibold text-ink-70">One Prayer</span>.
          </p>
        </div>

        {/* Books — 2×2 grid on phones, cinematic four-book fan on tablet+ */}
        <div className="relative mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:mt-20 sm:flex sm:h-[420px] sm:items-start sm:justify-center sm:gap-0 md:h-[480px] lg:h-[540px]">
          {books.map((b, i) => (
            <a
              key={b.id}
              href={`#book-${b.id}`}
              data-promise-book
              className={`block w-full sm:absolute sm:w-[27%] md:w-[23%] md:max-w-[260px] hover:z-30 ${i === 1 || i === 2 ? 'sm:z-10' : 'sm:z-[5]'}`}
            >
              <div className="transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:-translate-y-4 hover:scale-[1.04]">
                <BookMockup
                  cover={b.cover}
                  size={b.coverSize}
                  alt={`${b.title} — ${b.subtitle}`}
                  accentColor={b.accentColor}
                  tilt={i === 1 || i === 2}
                />
                <div className="mt-5 text-center sm:mt-6">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-volta-red">
                    Book {b.number}
                  </div>
                  <h3 className="mt-2 text-balance font-playful text-base leading-tight text-ink-90 sm:text-lg md:text-xl">
                    {b.title}
                  </h3>
                  <p className="mt-1 text-xs italic text-ink-50 sm:text-sm">{b.tagline}</p>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-4">
          <a
            href="#book-wish"
            className="group inline-flex items-center gap-3 font-display text-lg italic text-ink-70 transition-colors hover:text-volta-red"
          >
            <span>Begin the journey</span>
            <span className="inline-block transition-transform group-hover:translate-y-1">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
