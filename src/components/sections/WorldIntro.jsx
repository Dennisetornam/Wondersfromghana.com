import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineZoomIn } from 'react-icons/hi';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { Counter } from '../ui/Counter';
import { PhotoLightbox } from '../ui/PhotoLightbox';
import { BubbleField } from '../animations/BubbleField';

const stats = [
  { n: 2, suffix: '', l: 'Wonders Certificates' },
  { n: 2026, suffix: '', l: 'First edition of the series', separator: '' },
  { n: 7, suffix: '', l: 'Cities · Roll Out Tour', sub: 'Jan 3 – Feb 14, 2027' },
];

// Both maps are padded to 7:6 on their own light-blue ground (#F2FCFE), so
// the frames never crop the lettering. Pin positions sit on the stars
// drawn on each map (Ghana on the world map, Ada on the Ghana map).
const maps = [
  {
    src: '/images/world/world-map.webp?v=2026-09-28',
    srcSm: '/images/world/world-map-800.webp',
    alt: 'An illustrated children\'s world map titled "Our World of Wonders", with Ghana and the Volta River marked in West Africa. It asks: Can you point to the country where you live? Now, can you point to Ghana? Ghana is in West Africa. Wave hello!',
    caption: 'Our World of Wonders — Ghana, West Africa',
  },
  {
    src: '/images/world/ghana-map.webp?v=2026-09-28',
    srcSm: '/images/world/ghana-map-800.webp',
    alt: 'An illustrated map of Ghana, the Land of Gold and Smiles, showing Wa, Bolgatanga, Tamale, Kumasi, Cape Coast, Accra and Ada, with the Volta River running down to the Atlantic Ocean at the Volta River Estuary. It invites children to trace the Volta River to the sea and find Ada, where the story begins.',
    caption: 'Ghana — trace the Volta River to Ada, where our story begins',
  },
];

export function WorldIntro() {
  const [enlarged, setEnlarged] = useState(null);

  return (
    <section
      id="world"
      className="relative isolate overflow-hidden bg-gradient-to-b from-river via-shallow to-paper py-24 lg:py-32"
      aria-label="The Volta River world"
    >
      <BubbleField count={14} seed={9} tint="rgba(255,255,255,0.5)" />

      <div className="container-x relative">
        {/* ─── MAP PAIR — horizontal grid, zoom-in story (World → Ghana) ─── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-6 sm:grid-cols-2 sm:gap-5 lg:gap-8"
        >
          {/* WORLD MAP — backdrop scoped to map only so figcaption sits cleanly below */}
          <figure className="relative">
            <div className="relative">
              <div className="absolute -inset-3 rounded-[1.75rem] bg-paper/40 backdrop-blur-sm sm:-inset-4" aria-hidden />
              <MapFrame map={maps[0]} onOpen={() => setEnlarged(0)}>
                <MapPin left="46.9%" top="46.5%" delay={0.5} ring="ring-volta-gold" glow="rgba(244,180,0,0.9)" />
              </MapFrame>
            </div>
            <figcaption className="mt-8 text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-ink-90/70 sm:mt-9">
              Ghana &middot; West Africa
            </figcaption>
          </figure>

          {/* "Zoom in →" connector — desktop only (between maps) */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 sm:block"
          >
            <div className="flex flex-col items-center gap-0.5 rounded-full bg-paper px-3 py-2 shadow-soft ring-1 ring-line">
              <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-ink-50">
                Zoom in
              </span>
              <span className="text-base text-volta-gold">→</span>
            </div>
          </div>

          {/* GHANA MAP — same 7:6 frame as world map for visual parity */}
          <figure className="relative">
            <div className="relative">
              <div className="absolute -inset-3 rounded-[1.75rem] bg-paper/40 backdrop-blur-sm sm:-inset-4" aria-hidden />
              <MapFrame map={maps[1]} onOpen={() => setEnlarged(1)}>
                <MapPin left="75.3%" top="63.6%" delay={0.7} ring="ring-volta-red" glow="rgba(230,57,70,0.95)" />
              </MapFrame>
            </div>
            <figcaption className="mt-8 flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-ink-90/70 sm:mt-9">
              <span className="grid h-5 w-7 place-items-center overflow-hidden rounded-sm bg-flag-stripes">
                <span className="text-[10px] text-volta-star">★</span>
              </span>
              <span>Ada &middot; Volta Estuary</span>
            </figcaption>
          </figure>
        </motion.div>

        {/* ─── WRITE-UP & STATS — full width below the maps ─── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mx-auto mt-16 max-w-3xl text-center sm:mt-20"
        >
          <Eyebrow>Our World of Wonders</Eyebrow>
          <RevealText
            as="h2"
            className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight text-ink-90"
          >
            Where the river kisses the ocean.
          </RevealText>
        </motion.div>

        {/* Two-column paragraphs — magazine flow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mx-auto mt-10 grid max-w-5xl gap-x-12 gap-y-5 text-left lg:grid-cols-2"
        >
          <RevealText
            as="p"
            className="block text-body-lg leading-relaxed text-ink-70"
            stagger={0.02}
            duration={0.6}
          >
            Ghana — the land of gold and smiles — sits on the West African coast. She is rich with shea butter, baobabs, beaches, cocoa, kente, elephants and more. Her unique tradition, where every child receives a kradin (soul name) on the day they are born, is widely known around the globe.
          </RevealText>
          <p className="text-body-lg leading-relaxed text-ink-70">
            This series takes place in Ada, where the Volta River kisses the Atlantic Ocean. A love letter
            written by a Ghanaian princess and her American-born daughter, for every child in Ghana, America,
            the diaspora, and the whole wide world.
          </p>
        </motion.div>

        {/* Stats — centered grid below the copy */}
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-y-8 text-center sm:grid-cols-3 sm:gap-x-6 sm:gap-y-6"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.l}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * i, duration: 0.5 }}
            >
              <dt className="font-display text-4xl font-semibold text-volta-red sm:text-3xl">
                <Counter to={s.n} suffix={s.suffix} separator={s.separator ?? ','} />
              </dt>
              <dd className="mt-1 text-xs uppercase tracking-wider text-ink-50">
                {s.l}
                {s.sub && (
                  <>
                    <br />
                    {s.sub}
                  </>
                )}
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>

      <PhotoLightbox
        photos={maps}
        index={enlarged}
        onClose={() => setEnlarged(null)}
        onChange={setEnlarged}
        pannable
      />
    </section>
  );
}

/** Tappable 7:6 map frame — opens the map full size so the lettering is readable. */
function MapFrame({ map, onOpen, children }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Enlarge map: ${map.caption}`}
      className="group relative block aspect-[7/6] w-full cursor-zoom-in overflow-hidden rounded-[1.5rem] bg-[#F2FCFE] ring-1 ring-white/50 shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volta-gold sm:rounded-[2rem]"
    >
      {/* Framed map is at most ~560px wide; the 1400px file is kept for the lightbox */}
      <img
        src={map.src}
        srcSet={`${map.srcSm} 800w, ${map.src} 1400w`}
        sizes="(min-width: 1152px) 560px, (min-width: 640px) 48vw, 92vw"
        alt={map.alt}
        width={1400}
        height={1200}
        loading="lazy"
        decoding="async"
        draggable="false"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
      />
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-ink-90 shadow-md ring-1 ring-black/5 transition group-hover:bg-volta-gold sm:right-3 sm:top-3 sm:h-9 sm:w-9"
      >
        <HiOutlineZoomIn size={16} />
      </span>
    </button>
  );
}

/**
 * Pulsing ring centred on a point of the map. Ring-only so the star drawn on
 * the map stays visible inside it. Framer owns `transform` here, so the
 * centring offset goes through x/y rather than Tailwind translate classes.
 */
function MapPin({ left, top, delay, ring, glow }) {
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute"
      style={{ left, top, x: '-50%', y: '-50%' }}
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, type: 'spring' }}
    >
      <span className="relative block h-6 w-6 sm:h-7 sm:w-7">
        <span className={`absolute inset-0 animate-ping rounded-full ring-2 ${ring}`} />
        <span
          className={`absolute inset-0 rounded-full ring-2 ${ring}`}
          style={{ boxShadow: `0 0 16px ${glow}` }}
        />
      </span>
    </motion.span>
  );
}
