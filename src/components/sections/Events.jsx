import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCalendar, HiOutlineLocationMarker } from 'react-icons/hi';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { Button } from '../ui/Button';
import { EventBookingModal } from '../ui/EventBookingModal';
import { events } from '../../data/events';

export function Events() {
  const [activeEvent, setActiveEvent] = useState(null);

  return (
    <section
      id="events"
      className="section-contain relative isolate overflow-hidden bg-deep py-24 text-paper lg:py-32"
      aria-label="Upcoming Wonders events you can book"
    >
      {/* Soft gold glow at the top */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 opacity-50"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(244,180,0,0.25), transparent 70%)',
        }}
      />
      <div className="grain" />

      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow light>Wonders Events</Eyebrow>
          <RevealText
            as="h2"
            className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight"
          >
            Events
          </RevealText>
          <p className="mt-5 text-body-lg leading-relaxed text-paper/80">
            Join us for carefully curated experiences that bring the Wonders series to life — between
            the Volta River in Ghana and the diaspora across the United States.
          </p>
        </div>
      </div>

      {/* Cards rail — breaks out of container-x so the carousel scrolls edge-to-edge.
          Inner flex uses mx-auto + w-max so cards center when the viewport is wide
          enough to hold them all, and scroll naturally when it isn't. */}
      <div className="relative mt-12">
        <div className="overflow-x-auto scroll-smooth snap-x snap-mandatory pb-3 [scrollbar-width:thin]">
          <div className="mx-auto flex w-max gap-6 px-5 sm:px-8 lg:px-12">
          {events.map((ev, i) => (
            <motion.article
              key={ev.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex shrink-0 snap-start flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-[#1F4E6E]/55 via-deep/55 to-[#0A2540]/75 p-3 ring-1 ring-white/20 shadow-[0_25px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:ring-white/35 hover:shadow-[0_35px_80px_-20px_rgba(0,0,0,0.75)] sm:p-4 w-[85vw] max-w-[400px] sm:w-[400px]"
            >
              {/* Image — inset, its own rounded corners (smaller than card radius) */}
              <div className="relative overflow-hidden rounded-2xl">
                <div className="relative aspect-[16/11]">
                  <img
                    src={ev.image}
                    srcSet={ev.imageSrcSet}
                    sizes="(min-width: 640px) 376px, 80vw"
                    alt={`${ev.title} — hero image`}
                    loading="lazy"
                    draggable="false"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"/>
                  {/* Top vignette so the location badge stays readable on any image */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-deep/45 to-transparent"
                  />

                  {/* Location badge — top-left over image */}
                  <div className="absolute left-3 top-3 z-10">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-paper backdrop-blur-md ring-1"
                      style={{
                        background: `${ev.color}40`,
                        borderColor: `${ev.color}CC`,
                      }}
                    >
                      <HiOutlineLocationMarker size={12} />
                      {ev.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* CONTENT — sits below the image, on the blue glass card surface */}
              <div className="flex flex-1 flex-col px-2 pb-1 pt-4 sm:px-3 sm:pt-5">
                {/* Date pill — deep navy glass with paper text, ringed for definition on glass */}
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-deep/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-paper ring-1 ring-white/20 backdrop-blur-md">
                  <HiOutlineCalendar size={11} className="text-volta-gold" />
                  {ev.shortDates}
                </span>

                {/* Title — bold serif on paper (light) */}
                <h3 className="mt-3 font-display text-xl font-bold leading-tight text-paper sm:text-2xl">
                  {ev.title}
                </h3>

                {/* Description — translucent paper, line-clamped to keep cards balanced */}
                <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-paper/80">
                  {ev.description}
                </p>

                {/* Book Now — bottom-aligned, full-width pill, brand gold */}
                <div className="mt-auto pt-5">
                  <Button
                    type="button"
                    onClick={() => setActiveEvent(ev)}
                    variant="primary"
                    size="md"
                    iconRight={<span>→</span>}
                    className="w-full"
                    magnetic={false}
                  >
                    Book Now
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
          </div>
        </div>
      </div>

      <EventBookingModal
        open={!!activeEvent}
        event={activeEvent}
        onClose={() => setActiveEvent(null)}
      />
    </section>
  );
}
