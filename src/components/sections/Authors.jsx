import { motion } from 'framer-motion';
import { Eyebrow } from '../ui/Eyebrow';
import { RevealText } from '../ui/RevealText';
import { Sparkles } from '../animations/Sparkles';

const authors = [
  {
    name: 'H.E. Rev. Dr. Princess Asie Kabuki Ocansey',
    title: 'Theologian · Engineer · AI Thought Engineer · Author · Consultant / Speaker · Ghanaian Royal Family',
    roles: 'Hostess, Week of Wonders @ One UN Plaza · Executive Chair, Africa-US Presidential Forum · Queenmother for Development of Ada, Ghana',
    photo: '/images/authors/princess-asie.webp',
    initials: 'PA',
    detail:
      'World-renowned author, US President Lifetime Achievement Award recipient, and a member of the Ocansey Royal Family of Ghana. When her American-born daughter could hardly find African children\'s storybooks, she decided to make her own.',
    gradient: 'from-volta-red via-volta-gold to-volta-green',
  },
  {
    name: 'Olufunmilola (Funmi) Serwa Babalola',
    title: 'Senior Software Engineer · Recording Artist as Ara Ẹni · Author',
    roles: 'Goodwill Ambassador · gospel and soul artist · Head, Wonders TelcosTent',
    photo: '/images/authors/funmi-serwa.webp',
    initials: 'FS',
    detail:
      'Funmi believes in the power of narrative to build bridges. From a line of writers of both Ghanaian and Nigerian heritage, she co-creates these stories with her mother — pen, pixels, and music — for every diaspora child.',
    gradient: 'from-prayer-aubergine via-miracle-coral to-volta-gold',
  },
];

export function Authors() {
  return (
    <section
      id="authors"
      className="section-contain relative isolate overflow-hidden bg-gradient-to-b from-paper via-[#F8E6E0]/40 to-paper py-28 lg:py-40"
      aria-label="Meet the authors"
    >
      <Sparkles count={14} seed={88} color="#F4B400" className="opacity-50" />

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>The Authors</Eyebrow>
          <RevealText
            as="h2"
            className="mt-6 block font-display text-display-2 font-light leading-display tracking-display-tight text-ink-90"
          >
            A mother. A daughter. A dynamic duo. A story passed down.
          </RevealText>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {authors.map((a, i) => (
            <motion.article
              key={a.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
              className="group relative overflow-hidden rounded-[2rem] border border-line bg-white p-10 shadow-sm transition-all duration-500 hover:shadow-soft"
            >
              <div className="flex items-start gap-6">
                {/* Photo circle with gradient ring */}
                <div className="relative shrink-0">
                  {/* Gradient ring */}
                  <div
                    aria-hidden
                    className={`absolute -inset-1 rounded-full bg-gradient-to-br ${a.gradient} opacity-90`}
                  />
                  {/* Photo */}
                  <div className="relative h-20 w-20 overflow-hidden rounded-full ring-4 ring-white shadow-soft">
                    <img
                      src={a.photo}
                      alt={`Portrait of ${a.name}`}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      loading="lazy"
                      draggable="false"
                      onError={(e) => {
                        // graceful fallback to initials if photo fails to load
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.parentElement.querySelector('[data-fallback]').style.display = 'flex';
                      }}
                    />
                    {/* Initials fallback */}
                    <span
                      data-fallback
                      className={`absolute inset-0 hidden items-center justify-center bg-gradient-to-br ${a.gradient} font-display text-2xl font-bold text-paper`}
                      aria-hidden
                    >
                      {a.initials}
                    </span>
                  </div>
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold leading-tight text-ink-90 sm:text-2xl">
                    {a.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium uppercase tracking-wider text-volta-red">
                    {a.title}
                  </p>
                  {a.roles && <p className="mt-2 text-sm leading-snug text-ink-70">{a.roles}</p>}
                </div>
              </div>

              <p className="mt-7 text-body-lg leading-relaxed text-ink-70">{a.detail}</p>

              <div
                aria-hidden
                className={`pointer-events-none absolute -bottom-px left-0 right-0 h-px bg-gradient-to-r ${a.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-60`}
              />
            </motion.article>
          ))}
        </div>

        {/* A message from the co-authors (Week of Wonders brochure, p. 3) */}
        <motion.figure
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid overflow-hidden rounded-[2rem] bg-deep text-paper shadow-[0_35px_80px_-35px_rgba(10,37,64,0.7)] md:grid-cols-[0.9fr_1.1fr]"
        >
          <img
            src="/images/authors/mother-daughter.webp"
            alt="The co-authors, a mother and her daughter, cheek to cheek and smiling"
            width={800}
            height={646}
            loading="lazy"
            decoding="async"
            className="h-full max-h-[420px] w-full object-cover object-[50%_35%] md:max-h-none"
          />
          <figcaption className="flex flex-col justify-center p-7 sm:p-10">
            <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-volta-gold sm:text-xs">
              A message from the co-authors
            </div>
            <h3 className="mt-3 font-display text-2xl font-light leading-tight sm:text-3xl">
              A mother, a daughter and one bedtime story
            </h3>
            <p className="mt-4 text-base leading-relaxed text-paper/85">
              <em>Just One Wish</em> began as a bedtime story when Funmi was about eight years old. Years later, the
              two of us sat down together and gave it to the world.
            </p>
            <p className="mt-3 text-base leading-relaxed text-paper/85">
              We wrote Wonders from Ghana&apos;s Volta River so that every child can see themselves in a story that
              says: you are beautiful, you are a wonder, and you deserve the right name. Read it together, sing it
              together, and share it with a child who needs to be seen.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-paper/60">Just One Wish · illustrated by Nils Kwasi Britwum</p>
          </figcaption>
        </motion.figure>

        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-16 max-w-3xl text-center"
        >
          <p className="font-display text-h2 italic leading-tight text-ink-90">
            &ldquo;When Funmi was born in the USA, I could hardly find African children&apos;s storybooks.{' '}
            <span className="text-gradient-trilogy font-semibold not-italic">So I made one up.</span>{' '}
            She grew up — then she picked up the pen too.&rdquo;
          </p>
          <footer className="mt-6 text-sm uppercase tracking-[0.28em] text-ink-50">
            — Princess Asie Ocansey
          </footer>
        </motion.blockquote>
      </div>
    </section>
  );
}
