import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { HiCheck } from 'react-icons/hi';
import { Eyebrow } from '../ui/Eyebrow';
import { WhatsAppButton } from '../ui/WhatsAppButton';
import { Sparkles } from '../animations/Sparkles';
import { community } from '../../data/community';

/**
 * "Become part of the Wonder Family" — invites visitors into the Wonders
 * community on WhatsApp. (Replaces an email form that wasn't connected to
 * any mailing service, so sign-ups were never actually received.)
 */
export function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="relative isolate overflow-hidden bg-gradient-to-b from-river via-[#0E3556] to-deep py-28 text-paper lg:py-36"
      aria-label="Join the Wonder Family"
    >
      <Sparkles count={50} seed={222} color="#F5C842" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(245,200,66,0.3), transparent 70%)',
        }}
      />
      <div className="grain" />

      <div className="container-x relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <Eyebrow light>Become Part of the Wonder Family</Eyebrow>
          <h2 className="mt-6 font-display text-display-2 font-light leading-display tracking-display-tight">
            <span className="italic text-paper/80">Four books.</span>{' '}
            <span className="text-gradient-gold font-semibold">One unforgettable</span>{' '}
            <span className="italic">little fish.</span>
          </h2>
          <p className="mt-6 text-body-lg leading-relaxed text-paper/80">
            Four storybooks, the 7 Wonders of Every Child, and a family that stretches from the Volta
            River to the world. Join the community and be part of every chapter.
          </p>
        </motion.div>

        {/* ─── COMMUNITY CARD ─── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-[1.75rem] bg-white/[0.07] p-6 ring-1 ring-white/15 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:mt-16 sm:rounded-[2rem] sm:p-9"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#25D366]/20 blur-3xl"
          />

          <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto] md:gap-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#25D366]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-[#5BEA92] ring-1 ring-[#25D366]/40 sm:text-[11px]">
                <FaWhatsapp aria-hidden size={13} />
                Community on WhatsApp
              </div>
              <h3 className="mt-4 font-display text-2xl font-light leading-tight sm:text-3xl">
                Join {community.name}
              </h3>
              <ul className="mt-5 space-y-3">
                {community.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm leading-relaxed text-paper/85 sm:text-base">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#25D366] text-deep">
                      <HiCheck size={12} strokeWidth={3} aria-hidden />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
                <WhatsAppButton size="lg" className="w-full sm:w-auto">
                  Join the Community
                </WhatsAppButton>
                <span className="text-xs text-paper/60 sm:text-sm">Free to join · opens WhatsApp</span>
              </div>
            </div>

            {/* QR — for visitors on a computer */}
            <div className="hidden flex-col items-center md:flex">
              <div className="rounded-2xl bg-white p-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/30">
                <img
                  src={community.qr}
                  alt="QR code to join the Wonders community on WhatsApp"
                  width={164}
                  height={164}
                  loading="lazy"
                  decoding="async"
                  className="block h-[164px] w-[164px]"
                />
              </div>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-paper/65">
                Scan with your phone
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
