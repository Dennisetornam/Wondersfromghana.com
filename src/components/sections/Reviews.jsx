import { motion } from 'framer-motion';
import { HiStar } from 'react-icons/hi';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { Counter } from '../ui/Counter';
import { reviews, stats } from '../../data/reviews';

function StarRow({ count = 5 }) {
  return (
    <div className="flex gap-1 text-volta-gold" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <HiStar key={i} size={18} aria-hidden />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section
      id="reviews"
      className="relative isolate overflow-hidden bg-paper py-28 lg:py-40"
      aria-label="Reader reviews"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(244,180,0,0.15), transparent 70%)',
        }}
      />

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Read by Families</Eyebrow>
          <RevealText
            as="h2"
            className="mt-6 block font-display text-display-2 font-light leading-display tracking-display-tight text-ink-90"
          >
            Loved across the diaspora.
          </RevealText>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <div className="flex items-center gap-2">
              <StarRow />
              <span className="font-display text-2xl font-semibold text-ink-90">{stats.rating}</span>
              <span className="text-sm text-ink-50">/ 5</span>
            </div>
            <span className="hidden h-1 w-1 rounded-full bg-ink-50/30 sm:block" />
            <span className="text-sm text-ink-50">
              <Counter to={stats.reviewsCount} suffix="" /> reviews
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-ink-50/30 sm:block" />
            <span className="text-sm text-ink-50">{stats.familiesReached} families reached</span>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.figure
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="group relative rounded-3xl border border-line bg-white p-7 shadow-sm transition hover:shadow-soft"
            >
              <StarRow count={r.rating} />
              <blockquote className="mt-5 font-display text-lg italic leading-relaxed text-ink-90">
                <span className="absolute -left-1 top-3 font-display text-6xl text-volta-gold/30">
                  &ldquo;
                </span>
                {r.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-4">
                <div className="font-semibold text-ink-90">{r.name}</div>
                <div className="mt-1 text-sm text-ink-50">{r.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
