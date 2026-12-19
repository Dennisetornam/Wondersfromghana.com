import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiSparkles } from 'react-icons/hi';
import { Eyebrow } from '../ui/Eyebrow';
import { Button } from '../ui/Button';
import { RevealText } from '../ui/RevealText';
import { CertificateCelebration } from '../ui/CertificateCelebration';
import { Sparkles } from '../animations/Sparkles';
import { getKradin, kradinLanguages } from '../../data/kradin';
import { dignitaries } from '../../data/dignitaries';
import { certificates } from '../../data/certificates';
import { cn } from '../../lib/utils';

export function SoulName() {
  const [date, setDate] = useState('');
  const [sex, setSex] = useState('female');
  const [lang, setLang] = useState('akan');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  // The certificate just bought (child or adult) — opens the celebration
  const [boughtCert, setBoughtCert] = useState(null);
  const kradinCerts = [certificates.kradin, certificates.kradinAdult];

  function buyKradinCertificate(cert) {
    window.open(cert.paystack, '_blank', 'noopener,noreferrer');
    setBoughtCert(cert);
  }

  function reveal(e) {
    e.preventDefault();
    setError('');
    const r = getKradin(date, sex, lang);
    if (!r) {
      setError('Please enter a valid date.');
      setResult(null);
      return;
    }
    setResult(r);
  }

  // Switch the revealed name to another language without re-entering the date
  function showLanguage(id) {
    setLang(id);
    setResult(getKradin(date, sex, id));
  }

  function reset() {
    setResult(null);
    setDate('');
  }

  return (
    <section
      id="soul-name"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#2E1F4E] via-[#4A2F66] to-[#1F8A8A] py-28 text-paper lg:py-40"
      aria-label="Find your Ghanaian soul name"
    >
      <Sparkles count={36} seed={101} color={result?.color || '#F5C842'} />

      <div className="container-x relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Eyebrow light>Akan · Ga · Ewe · Dangme · Kradin</Eyebrow>
          <RevealText
            as="h2"
            className="mt-5 block font-display text-display-2 font-light leading-display tracking-display-tight"
          >
            What is your Ghanaian soul name?
          </RevealText>
          <p className="mt-6 max-w-prose text-body-lg leading-relaxed text-paper/80">
            In Ghana, every child is named by the day of the week they were born — a <em>kradin</em>, a soul name.
            It is believed to carry the character, spirit and destiny of the one who holds it.
          </p>
          <p className="mt-4 max-w-prose text-body-lg leading-relaxed text-paper/80">
            Enter any birthday — yours, your child&apos;s, your grandparent&apos;s — and discover their kradin (soul name)
            that the day gave them, in Akan, Ga, Ewe or Dangme.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative"
        >
          <div
            aria-hidden
            className="absolute -inset-6 rounded-[2rem] blur-2xl opacity-70"
            style={{ background: 'radial-gradient(circle, rgba(245,200,66,0.35), transparent 70%)' }}
          />

          <div className="relative rounded-[2rem] bg-white/8 p-8 ring-1 ring-white/20 backdrop-blur-2xl shadow-soft sm:p-10">
            <AnimatePresence mode="wait">
              {!result ? (
                <motion.form
                  key="form"
                  onSubmit={reveal}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <label htmlFor="dob" className="block text-xs font-semibold uppercase tracking-[0.28em] text-paper/70">
                      Date of Birth
                    </label>
                    <input
                      id="dob"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="mt-3 w-full rounded-xl border-0 bg-white/10 px-4 py-4 font-display text-lg text-paper backdrop-blur-md ring-1 ring-white/30 transition focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-volta-gold"
                    />
                  </div>

                  <div>
                    <span id="soul-language" className="block text-xs font-semibold uppercase tracking-[0.28em] text-paper/70">
                      Language
                    </span>
                    <div
                      role="group"
                      aria-labelledby="soul-language"
                      className="mt-3 grid grid-cols-4 gap-1 rounded-xl bg-white/10 p-1 ring-1 ring-white/20"
                    >
                      {kradinLanguages.map((l) => (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => setLang(l.id)}
                          aria-pressed={lang === l.id}
                          className={cn(
                            'min-h-[44px] rounded-lg px-1 py-2.5 text-sm font-medium transition-all',
                            lang === l.id
                              ? 'bg-volta-gold text-deep shadow-soft'
                              : 'text-paper/80 hover:bg-white/10'
                          )}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-paper/55">Akan includes Twi and Fante names.</p>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-paper/70">
                      Soul name style
                    </span>
                    <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-white/10 p-1 ring-1 ring-white/20">
                      {['female', 'male'].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSex(s)}
                          aria-pressed={sex === s}
                          className={cn(
                            'rounded-lg px-4 py-2.5 text-sm font-medium capitalize transition-all',
                            sex === s
                              ? 'bg-volta-gold text-deep shadow-soft'
                              : 'text-paper/80 hover:bg-white/10'
                          )}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {error && <p className="text-sm text-volta-red">{error}</p>}

                  <div className="flex flex-col gap-3">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      icon={<HiSparkles />}
                      iconRight={<span>→</span>}
                      className="w-full"
                      magnetic={false}
                    >
                      Reveal My Soul Name
                    </Button>
                    <div
                      role="group"
                      aria-labelledby="kradin-cert-label"
                      className="rounded-3xl border border-volta-gold/40 bg-volta-gold/[0.06] p-3 backdrop-blur-md"
                    >
                      <p
                        id="kradin-cert-label"
                        className="mb-2.5 px-1 text-center text-[11px] font-semibold uppercase leading-relaxed tracking-[0.18em] text-volta-gold [text-wrap:balance] sm:text-xs"
                      >
                        <span aria-hidden className="mr-1.5 align-[-1px] text-sm">🪪</span>
                        Get Your Ghanaian Name (Kradin) Certificate
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {kradinCerts.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => buyKradinCertificate(c)}
                            aria-label={`${c.name}, ${c.price} — opens Paystack in a new tab`}
                            className="group relative flex min-h-[3.25rem] flex-col items-center justify-center overflow-hidden rounded-2xl border border-volta-gold/60 bg-volta-gold/10 px-3 py-2.5 text-volta-gold transition-all duration-300 hover:border-volta-gold hover:bg-volta-gold/20"
                          >
                            <span aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-volta-gold/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                            <span className="relative inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.16em]">
                              {c.audience}
                              <span aria-hidden className="shrink-0 transition-transform group-hover:translate-x-0.5">↗</span>
                            </span>
                            <span className="relative mt-0.5 text-xs text-paper/75">{c.price}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="text-center text-xs text-paper/50">
                    No email required · Just for fun · Share with your family
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6 text-center"
                >
                  <div className="text-xs font-semibold uppercase tracking-[0.28em] text-paper/70">
                    Born on {result.day}
                    {result.language.id === 'akan' && ` · ${result.dayName}`} · {result.language.label}
                  </div>

                  <div className="space-y-2">
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="font-display text-sm italic text-paper/70"
                    >
                      You are…
                    </motion.p>

                    {/* Letter cascade reveal — replays when the language changes */}
                    <h3
                      key={`${result.language.id}-${result.names[0]}`}
                      className={cn(
                        'whitespace-nowrap font-playful',
                        // Long Ga names (Hɔgbaanuu) step down so they fit a phone card
                        result.names[0].length > 7 ? 'text-4xl sm:text-6xl' : 'text-6xl sm:text-7xl'
                      )}
                      style={{ color: result.color, textShadow: `0 0 60px ${result.color}66` }}
                    >
                      {result.names[0].split('').map((char, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, y: 40, rotate: -15, scale: 0.5 }}
                          animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                          transition={{
                            delay: 0.4 + i * 0.08,
                            duration: 0.6,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="inline-block"
                        >
                          {char}
                        </motion.span>
                      ))}
                    </h3>

                    {result.names[1] && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 + result.names[0].length * 0.08 + 0.2 }}
                        className="font-display italic text-paper/60"
                      >
                        or <span className="font-sans font-semibold not-italic text-paper/90">{result.names[1]}</span>
                      </motion.p>
                    )}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + result.names[0].length * 0.08 + 0.3 }}
                    className="flex flex-wrap justify-center gap-2"
                  >
                    {result.attributes.map((attr, i) => (
                      <motion.span
                        key={attr}
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + result.names[0].length * 0.08 + i * 0.08 }}
                        className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-paper ring-1 ring-white/20"
                      >
                        {attr}
                      </motion.span>
                    ))}
                  </motion.div>

                  {result.note && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="mx-auto max-w-md text-sm italic text-paper/70"
                    >
                      {result.note}
                    </motion.p>
                  )}

                  {/* The same day's name in every language — tap to switch */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.85 }}
                    className="rounded-2xl bg-white/[0.06] p-3 text-left ring-1 ring-white/15"
                  >
                    <div className="px-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-paper/60">
                      Your soul name across Ghana
                    </div>
                    <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {result.allNames.map((l) => {
                        const active = l.id === result.language.id;
                        return (
                          <li key={l.id}>
                            <button
                              type="button"
                              onClick={() => showLanguage(l.id)}
                              aria-pressed={active}
                              className={cn(
                                'flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition',
                                active ? 'bg-volta-gold/15 ring-1 ring-volta-gold/60' : 'hover:bg-white/10'
                              )}
                            >
                              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-paper/60">
                                {l.label}
                              </span>
                              {/* Inter carries ɔ and ŋ (Fraunces has no ɔ) */}
                              <span className={cn('text-right text-[15px] font-semibold', active ? 'text-volta-gold' : 'text-paper')}>
                                {l.names.join(' / ')}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    className="flex flex-col gap-3 pt-4 sm:flex-row sm:justify-center"
                  >
                    <Button variant="ghost" size="md" onClick={reset} magnetic={false}>
                      Try Another Date
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Carried by giants — figures who walk with their kradin */}
      <div className="container-x relative mt-24 lg:mt-32">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/8 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.32em] text-volta-gold ring-1 ring-white/15 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-volta-gold" />
            Carried by Giants
          </div>
          <h3 className="mt-5 font-display text-h2 font-light leading-display tracking-display-tight">
            Names that have shaped the world.
          </h3>
          <p className="mt-4 text-body-lg leading-relaxed text-paper/80">
            From presidents to peace laureates to a new generation of activists — a Ghanaian day-name carries a legacy.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dignitaries.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-3xl bg-white/[0.06] p-7 ring-1 ring-white/15 backdrop-blur-xl transition-all hover:bg-white/[0.09] hover:ring-white/25"
            >
              {/* Color accent glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-50 blur-2xl"
                style={{ background: `radial-gradient(circle at top left, ${d.color}40, transparent 65%)` }}
              />

              <div className="relative">
                {/* Portrait */}
                {d.image && (
                  <div
                    className="mb-5 h-28 w-28 overflow-hidden rounded-2xl ring-2 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)]"
                    style={{ boxShadow: `0 18px 40px -12px ${d.color}55`, borderColor: d.color }}
                  >
                    <img
                      src={d.image}
                      alt={`Portrait of ${d.name}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      draggable="false"
                      onError={(e) => {
                        // graceful fallback — hide the broken image, the rest of the card still renders
                        e.currentTarget.parentElement.style.display = 'none';
                      }}
                    />
                  </div>
                )}

                <div
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] ring-1"
                  style={{ color: d.color, borderColor: `${d.color}60`, background: `${d.color}15` }}
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: d.color }} />
                  {d.kradin} · {d.day}
                </div>

                <h4 className="mt-4 font-display text-2xl font-semibold leading-tight">
                  {d.name}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-paper/75">{d.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs uppercase tracking-[0.28em] text-paper/45">
          Your name. Your day. Your legacy.
        </p>
      </div>

      <CertificateCelebration
        open={!!boughtCert}
        onClose={() => setBoughtCert(null)}
        cert={boughtCert ?? certificates.kradin}
      />
    </section>
  );
}
