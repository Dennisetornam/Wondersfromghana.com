import { FaInstagram, FaTwitter, FaYoutube, FaSpotify, FaWhatsapp } from 'react-icons/fa';
import { BubbleField } from '../animations/BubbleField';
import { Seaweed } from '../animations/Seaweed';
import { community } from '../../data/community';
import { logo } from '../../lib/images';

const cols = [
  {
    title: 'The Books',
    links: [
      { label: 'Just One Wish', href: '#book-wish' },
      { label: 'One Little Prayer', href: '#book-prayer' },
      { label: 'One Big Miracle', href: '#book-miracle' },
      { label: 'One Happy Family: Play Day!', href: '#book-family' },
      { label: 'The Complete Series', href: '#trilogy-bundle' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Up Next', href: '#up-next' },
      { label: 'The Road Map to Zero', href: '#roadmap' },
      { label: 'Wonders Gallery', href: '#gallery' },
      { label: 'The 7 Wonders of Every Child', href: '#seven-wonders' },
      { label: '7 Weeks of Wonder Tour', href: '#tour' },
      { label: 'The Right to the Right Name', href: '#right-name' },
      { label: 'Children\'s Champions', href: '#champions' },
      { label: 'Find Your Soul Name', href: '#soul-name' },
      { label: 'The Authors', href: '#authors' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'WhatsApp Community', href: community.whatsappUrl, external: true },
      { label: 'FAQ', href: '#faq' },
      { label: 'Email us', href: 'mailto:info@nekotechcenter.org' },
      { label: 'Nekotech Center', href: 'https://www.nekotechcenter.org', external: true },
      { label: 'Africa-US Presidential Forum', href: 'https://africa-uspresidentialforum.org', external: true },
    ],
  },
];

const socials = [
  { icon: FaWhatsapp, href: community.whatsappUrl, label: 'Wonders Community on WhatsApp' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaTwitter, href: '#', label: 'Twitter' },
  { icon: FaYoutube, href: '#', label: 'YouTube' },
  { icon: FaSpotify, href: '#', label: 'Spotify (Ara Ẹni)' },
];

export function Footer() {
  return (
    <footer
      className="relative isolate overflow-hidden pt-24 text-paper"
      aria-label="Footer"
      style={{
        background:
          'linear-gradient(180deg, #0A2540 0%, #0E3556 25%, #1F4E6E 55%, #3A6280 78%, #8FA4B4 92%, #C9A878 100%)',
      }}
    >
      {/* Ghana flag ribbon along top */}
      <div className="absolute inset-x-0 top-0 h-1 bg-flag-stripes z-30" aria-hidden />

      {/* Rising bubbles */}
      <BubbleField count={22} seed={777} tint="rgba(232, 244, 248, 0.5)" />

      {/* Distant light shafts from above */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[60%] opacity-50"
        style={{
          background:
            'radial-gradient(ellipse 70% 90% at 50% -10%, rgba(255, 240, 200, 0.45), rgba(255, 240, 200, 0) 60%)',
        }}
      />

      {/* Tiny fish drifting through — CSS keyframes, no per-frame JavaScript */}
      <img
        src="/images/characters/fefeo-singing-480.webp"
        alt=""
        aria-hidden
        loading="lazy"
        className="pointer-events-none absolute right-[8%] top-[18%] z-10 w-16 select-none opacity-70 animate-fish-drift-a motion-reduce:animate-none sm:w-20"
        draggable="false"
        style={{ filter: 'drop-shadow(0 12px 24px rgba(10,37,64,0.4))' }}
      />
      <img
        src="/images/characters/fefeo-singing-480.webp"
        alt=""
        aria-hidden
        loading="lazy"
        className="pointer-events-none absolute left-[6%] top-[40%] z-10 w-12 -scale-x-100 select-none opacity-55 animate-fish-drift-b motion-reduce:animate-none sm:w-14"
        draggable="false"
        style={{ filter: 'drop-shadow(0 10px 18px rgba(10,37,64,0.4))' }}
      />

      <div className="container-x relative z-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="group inline-flex items-center transition-transform hover:scale-[1.02]">
              <span className="inline-grid place-items-center rounded-2xl bg-paper/95 px-3 py-1.5 shadow-[0_6px_18px_-6px_rgba(0,0,0,0.5)]">
                <img
                  src={logo.src}
                  srcSet={logo.srcSet}
                  sizes="(min-width: 768px) 95px, 81px"
                  alt="Wonders from Ghana's Volta River"
                  width={320}
                  height={190}
                  loading="lazy"
                  draggable="false"
                  className="block h-12 w-auto md:h-14"
                />
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/70">
              A series of four children&apos;s storybooks born in Ada, Ghana — where the Volta River kisses the
              Atlantic Ocean. Written for every child who longs to be named, known, and called home.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-paper/80 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-volta-gold hover:bg-volta-gold/15 hover:text-volta-gold"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.28em] text-volta-gold">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={l.external ? '_blank' : undefined}
                      rel={l.external ? 'noopener noreferrer' : undefined}
                      className="group inline-flex items-center gap-2 text-sm text-paper/75 transition hover:text-paper"
                    >
                      <span className="transition group-hover:translate-x-1">{l.label}</span>
                      {l.external && <span aria-hidden className="text-paper/40">↗</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Closing line */}
        <div className="mt-20 border-t border-white/10 py-8">
          <div className="flex flex-col items-start justify-between gap-4 text-xs text-paper/65 sm:flex-row sm:items-center">
            <p>
              © 2026 Nekotech Center of Excellence · ISBN 978-9988-3-9851-4 · All rights reserved.
            </p>
            <p>
              Made in Ghana and the USA · <span className="text-volta-gold">Osey yie!</span>
            </p>
          </div>

          {/* Designer credit */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <span aria-hidden className="h-px w-10 bg-gradient-to-r from-transparent to-volta-gold/60" />
            <p className="text-[11px] uppercase tracking-[0.34em] text-paper/65">
              Designed by{' '}
              <a
                href="#"
                className="font-semibold text-volta-gold transition-colors hover:text-paper"
              >
                INSPIRE ME GRAPHIX
              </a>
            </p>
            <span aria-hidden className="h-px w-10 bg-gradient-to-l from-transparent to-volta-gold/60" />
          </div>
        </div>
      </div>

      {/* SEAFLOOR — bottom strip with sand, rocks, seagrass, coral */}
      <div className="relative z-20 mt-12">
        {/* Sand layer (decorative SVG curve + texture) */}
        <div className="relative h-44 sm:h-56">
          {/* Sandy floor base */}
          <svg
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-full w-full"
          >
            <defs>
              <linearGradient id="sand-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#C9A878" />
                <stop offset="40%" stopColor="#D8B488" />
                <stop offset="100%" stopColor="#E8C896" />
              </linearGradient>
              <radialGradient id="sand-spot" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#B8946A" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#B8946A" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Sand silhouette — undulating dune */}
            <path
              d="M0 100 Q 120 60 240 90 T 480 95 T 720 85 T 960 100 T 1200 90 T 1440 95 L 1440 200 L 0 200 Z"
              fill="url(#sand-grad)"
            />
            {/* Subtle sand specks */}
            <g fill="#9C7846" opacity="0.35">
              <circle cx="160" cy="160" r="1.2" />
              <circle cx="240" cy="180" r="0.9" />
              <circle cx="340" cy="155" r="1.4" />
              <circle cx="480" cy="172" r="1.1" />
              <circle cx="620" cy="158" r="1.3" />
              <circle cx="760" cy="178" r="1" />
              <circle cx="900" cy="162" r="1.5" />
              <circle cx="1080" cy="170" r="1.1" />
              <circle cx="1220" cy="160" r="1.3" />
              <circle cx="1360" cy="180" r="1" />
            </g>
            {/* Rock blobs nestled in the sand */}
            <g fill="#6B5436">
              <ellipse cx="180" cy="135" rx="42" ry="14" opacity="0.55" />
              <ellipse cx="195" cy="128" rx="22" ry="9" opacity="0.7" />
              <ellipse cx="780" cy="142" rx="55" ry="16" opacity="0.5" />
              <ellipse cx="800" cy="135" rx="30" ry="11" opacity="0.7" />
              <ellipse cx="1240" cy="138" rx="48" ry="13" opacity="0.55" />
              <ellipse cx="1255" cy="132" rx="26" ry="9" opacity="0.7" />
            </g>
            {/* Spot lighting on sand */}
            <ellipse cx="720" cy="120" rx="500" ry="40" fill="url(#sand-spot)" />
          </svg>

          {/* Seagrass — swaying */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
            <Seaweed src="/images/textures/seaweed-1.webp" side="left" height="180px" delay={0} opacity={0.92} />
            <Seaweed src="/images/textures/seaweed-2.webp" side="left" height="140px" delay={1.4} opacity={0.78} />
            <Seaweed src="/images/textures/seaweed-2.webp" side="right" height="170px" delay={0.6} opacity={0.9} />
            <Seaweed src="/images/textures/seaweed-1.webp" side="right" height="120px" delay={2.1} opacity={0.75} />
          </div>

          {/* A center seaweed cluster */}
          <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 z-10 hidden sm:block">
            <img
              src="/images/textures/seaweed-1.webp"
              alt=""
              aria-hidden
              className="h-32 w-auto opacity-80 animate-sway"
              style={{ animationDelay: '0.8s', filter: 'drop-shadow(0 6px 12px rgba(10,37,64,0.3))' }}
              draggable="false"
              loading="lazy"/>
          </div>

          {/* Coral on the left */}
          <img
            src="/images/textures/coral.webp"
            alt=""
            aria-hidden
            className="pointer-events-none absolute bottom-3 left-[10%] z-10 hidden h-24 w-auto select-none opacity-90 sm:block"
            draggable="false"
            style={{ filter: 'drop-shadow(0 8px 16px rgba(10,37,64,0.35))' }}
              loading="lazy"/>
          {/* Coral on the right */}
          <img
            src="/images/textures/coral.webp"
            alt=""
            aria-hidden
            className="pointer-events-none absolute bottom-3 right-[12%] z-10 hidden h-20 w-auto select-none opacity-85 sm:block"
            draggable="false"
            style={{ filter: 'drop-shadow(0 8px 16px rgba(10,37,64,0.35)) hue-rotate(-20deg)', transform: 'scaleX(-1)' }}
              loading="lazy"/>

          {/* Bottom-most copyright pill (sits in the sand) */}
          <div className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 text-center">
            <p className="text-[10px] uppercase tracking-[0.32em] text-ink-90/55">
              Osey yie · Volta River · 2026
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
