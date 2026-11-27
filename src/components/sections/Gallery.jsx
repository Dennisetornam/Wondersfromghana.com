import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  HiOutlinePhotograph,
  HiOutlineSparkles,
  HiOutlinePencilAlt,
  HiOutlineCalendar,
  HiOutlineLocationMarker,
} from 'react-icons/hi';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { Button } from '../ui/Button';
import { GallerySubmitModal } from '../ui/GallerySubmitModal';
import { PhotoLightbox } from '../ui/PhotoLightbox';
import { BubbleField } from '../animations/BubbleField';
import { cn } from '../../lib/utils';
import { galleryItems } from '../../data/gallery';
import { galleryAlbums } from '../../data/galleryAlbums';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Wonders Gallery — event albums from the Week of Wonders closing in Accra
 * (one tab per venue, 15 photos each), then community photos and the
 * "send yours in" invitation.
 *
 * Only the open album's grid is rendered, so a visit loads one album's
 * small images at a time; the full-size photo loads in the viewer.
 */
export function Gallery() {
  const [submitOpen, setSubmitOpen] = useState(false);
  const [albumId, setAlbumId] = useState(galleryAlbums[0]?.id);
  const [viewing, setViewing] = useState(null);
  const hasAlbums = galleryAlbums.length > 0;
  const hasItems = galleryItems.length > 0;

  const album = galleryAlbums.find((a) => a.id === albumId) ?? galleryAlbums[0];
  const viewerPhotos = useMemo(
    () => album?.photos.map((p) => ({ src: p.src, alt: p.alt, caption: p.alt })) ?? [],
    [album]
  );

  function openAlbum(id) {
    setViewing(null);
    setAlbumId(id);
  }

  return (
    <section
      id="gallery"
      className="section-contain relative isolate overflow-hidden bg-gradient-to-b from-paper via-[#FFF6E6] to-paper py-20 sm:py-24 lg:py-32"
      aria-label="Wonders Gallery"
    >
      <BubbleField count={10} seed={88} tint="rgba(255,212,58,0.45)" />

      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Wonders Gallery</Eyebrow>
          <RevealText
            as="h2"
            className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight text-ink-90"
          >
            {hasAlbums ? 'Wonders in Accra.' : 'The families behind the Wonders.'}
          </RevealText>
          <p className="mt-5 text-body-lg leading-relaxed text-ink-70">
            {hasAlbums
              ? 'The Week of Wonders closed in Accra with Founder\'s Day at Kabed Academy, the first Wonders Peace Hub, storytime at LAFA and a live session on Oman FM.'
              : 'Photos & moments from Wonder Families around the world — holding their certificates, framing them, signing them with elders. Send yours in.'}
          </p>
        </div>

        {/* ─── EVENT ALBUMS ─── */}
        {hasAlbums && (
          <div className="mx-auto mt-12 max-w-6xl sm:mt-14">
            {/* Album switcher — scrolls sideways on phones, wraps from sm up */}
            <div
              role="tablist"
              aria-label="Albums"
              className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {galleryAlbums.map((a) => {
                const active = a.id === album.id;
                return (
                  <button
                    key={a.id}
                    type="button"
                    role="tab"
                    id={`album-tab-${a.id}`}
                    aria-selected={active}
                    aria-controls="album-panel"
                    onClick={() => openAlbum(a.id)}
                    className={cn(
                      'inline-flex min-h-[44px] shrink-0 snap-start items-center gap-2 rounded-full px-4 text-sm font-semibold ring-1 transition',
                      active
                        ? 'bg-deep text-paper ring-deep shadow-[0_10px_24px_-12px_rgba(10,37,64,0.7)]'
                        : 'bg-white text-ink-70 ring-line hover:text-ink-90 hover:ring-ink-90/20'
                    )}
                  >
                    {a.label}
                    <span className={cn('text-xs tabular-nums', active ? 'text-volta-gold' : 'text-ink-50')}>
                      {a.photos.length}
                    </span>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={album.id}
              id="album-panel"
              role="tabpanel"
              aria-labelledby={`album-tab-${album.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="mt-7"
            >
              <AlbumHeader album={album} />

              <div className="mt-6 columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
                {album.photos.map((p, i) => (
                  <button
                    key={p.thumb}
                    type="button"
                    onClick={() => setViewing(i)}
                    aria-label={`Open photo: ${p.alt}`}
                    className="group relative mb-3 block w-full overflow-hidden rounded-2xl bg-sand/40 ring-1 ring-line [break-inside:avoid] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volta-gold sm:mb-4"
                  >
                    <img
                      src={p.thumb}
                      width={p.w}
                      height={p.h}
                      sizes="(min-width: 1152px) 280px, (min-width: 1024px) 24vw, (min-width: 640px) 31vw, 47vw"
                      alt={p.alt}
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                      className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </button>
                ))}
              </div>
            </motion.div>

            <PhotoLightbox
              photos={viewerPhotos}
              index={viewing}
              onClose={() => setViewing(null)}
              onChange={setViewing}
            />
          </div>
        )}

        {/* ─── COMMUNITY PHOTOS ─── */}
        {hasItems && (
          <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((g, i) => (
              <motion.figure
                key={g.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
                className="group relative overflow-hidden rounded-2xl bg-white ring-1 ring-line shadow-soft transition-shadow hover:shadow-[0_25px_60px_-20px_rgba(10,37,64,0.35)]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-paper">
                  <img
                    src={g.src}
                    alt={g.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
                <figcaption className="p-4">
                  <p className="font-display text-sm font-semibold text-ink-90 sm:text-base">{g.caption}</p>
                  {g.credit && (
                    <p className="mt-1 text-xs text-ink-50">{g.credit}</p>
                  )}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        )}

        {hasAlbums || hasItems ? (
          /* Invitation — always visible once the gallery has photos */
          <div className="mx-auto mt-16 max-w-3xl text-center">
            <h3 className="font-display text-2xl font-semibold leading-tight text-ink-90 sm:text-3xl">
              Share your Wonders moment.
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-body-lg leading-relaxed text-ink-70">
              Wonder Families around the world holding their certificates, framing them, signing them with
              elders. Send yours in.
            </p>
          </div>
        ) : (
          /* Empty state — invites the first submission */
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mx-auto mt-14 max-w-3xl"
          >
            <div className="relative overflow-hidden rounded-3xl bg-white p-8 ring-1 ring-line shadow-soft sm:p-12">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full blur-3xl"
                style={{ background: 'radial-gradient(circle, rgba(244,180,0,0.35), transparent 70%)' }}
              />
              <div className="relative grid items-center gap-8 sm:grid-cols-[1fr_1.4fr]">
                <div className="mx-auto grid h-32 w-32 place-items-center rounded-3xl bg-volta-gold/15 text-volta-gold ring-2 ring-volta-gold/40 sm:h-40 sm:w-40">
                  <HiOutlinePhotograph size={56} />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold leading-tight text-ink-90 sm:text-3xl">
                    Be the first to share.
                  </h3>
                  <p className="mt-3 text-body-lg leading-relaxed text-ink-70">
                    The gallery is brand new — submit your photo and become part of the founding wall of
                    Wonder Families.
                  </p>
                  <Button
                    type="button"
                    onClick={() => setSubmitOpen(true)}
                    variant="primary"
                    size="lg"
                    iconRight={<span>→</span>}
                    className="mt-6"
                    magnetic={false}
                  >
                    Submit a Photo
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Inspiration cards — what makes a great submission */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
          <InspoCard
            icon={<HiOutlinePhotograph size={22} />}
            title="A printed certificate"
            body="A clear shot of the printed certificate held by you, your family, or your child."
          />
          <InspoCard
            icon={<HiOutlinePencilAlt size={22} />}
            title="A signing moment"
            body="An elder, dignitary, or community leader signing or witnessing the certificate."
          />
          <InspoCard
            icon={<HiOutlineSparkles size={22} />}
            title="A celebration"
            body="The framed certificate hanging on the wall, on the mantelpiece, in the nursery."
          />
        </div>

        {/* Persistent CTA — always visible once the gallery has photos */}
        {(hasAlbums || hasItems) && (
          <div className="mt-10 flex flex-col items-center gap-3">
            <Button
              type="button"
              onClick={() => setSubmitOpen(true)}
              variant="primary"
              size="lg"
              iconRight={<span>→</span>}
              magnetic={false}
            >
              Submit Your Photo
            </Button>
            <p className="text-xs uppercase tracking-[0.28em] text-ink-50">
              Reviewed within 1–2 days
            </p>
          </div>
        )}
      </div>

      <GallerySubmitModal open={submitOpen} onClose={() => setSubmitOpen(false)} />
    </section>
  );
}

function AlbumHeader({ album }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-white/80 p-4 ring-1 ring-line backdrop-blur-sm sm:flex-row sm:items-end sm:justify-between sm:p-5">
      <div className="min-w-0">
        <h3 className="font-display text-xl font-semibold leading-tight text-ink-90 sm:text-2xl">{album.title}</h3>
        {album.subtitle && (
          <p className="mt-1 font-display text-base italic text-[#8A6500] sm:text-lg">{album.subtitle}</p>
        )}
        {album.note && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-70">{album.note}</p>}
      </div>
      <ul className="flex shrink-0 flex-wrap gap-2 text-xs font-semibold text-ink-70 sm:justify-end">
        {album.date && (
          <li className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1.5 ring-1 ring-line">
            <HiOutlineCalendar size={14} className="text-volta-red" aria-hidden />
            {album.date}
          </li>
        )}
        {album.place && (
          <li className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1.5 ring-1 ring-line">
            <HiOutlineLocationMarker size={14} className="text-river" aria-hidden />
            {album.place}
          </li>
        )}
      </ul>
    </div>
  );
}

function InspoCard({ icon, title, body }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-white/70 p-5 ring-1 ring-line backdrop-blur-sm">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-volta-gold/15 text-volta-gold">
        {icon}
      </div>
      <div className="min-w-0">
        <h4 className="font-display text-base font-semibold leading-tight text-ink-90">{title}</h4>
        <p className="mt-1 text-sm leading-relaxed text-ink-70">{body}</p>
      </div>
    </div>
  );
}
