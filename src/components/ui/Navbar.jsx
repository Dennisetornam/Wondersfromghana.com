import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt4, HiX } from 'react-icons/hi';
import { cn } from '../../lib/utils';
import { logo } from '../../lib/images';
import { ReminderBadge } from './ReminderBadge';

const links = [
  { label: 'The Books', href: '#trilogy' },
  { label: 'The Story', href: '#book-wish' },
  { label: '7 Wonders', href: '#seven-wonders' },
  { label: 'Characters', href: '#characters' },
  { label: 'Soul Name', href: '#soul-name' },
  { label: 'Gallery', href: '#gallery' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed left-0 right-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-paper/80 backdrop-blur-xl shadow-[0_4px_30px_rgba(10,37,64,0.08)]'
            : 'bg-transparent'
        )}
      >
        <div className="container-x flex h-20 items-center justify-between md:h-24 lg:h-28">
          <a
            href="#top"
            className="group relative flex items-center transition-transform hover:scale-[1.02]"
            aria-label="Wonders from Ghana's Volta River — Home"
          >
            {/* The final Wonders wordmark comes with a white background baked
                in. On the dark hero (not scrolled) we wrap it in a soft
                cream/paper pill so it always sits on a light surface. Once
                scrolled the navbar itself is paper, so the pill dissolves and
                the mark blends in directly. */}
            <span
              className={cn(
                'grid place-items-center overflow-hidden transition-all duration-500',
                scrolled
                  ? 'rounded-none bg-transparent p-0 ring-0 shadow-none'
                  : 'rounded-2xl bg-paper/95 px-2.5 py-1 ring-1 ring-white/30 shadow-[0_6px_20px_-6px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:px-3 sm:py-1.5'
              )}
            >
              <img
                src={logo.src}
                srcSet={logo.srcSet}
                sizes="(min-width: 1024px) 108px, (min-width: 768px) 95px, 81px"
                alt="Wonders from Ghana's Volta River"
                width={320}
                height={190}
                draggable="false"
                className="block h-12 w-auto md:h-14 lg:h-16"
              />
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={cn(
                  'relative text-sm font-medium transition-colors',
                  'after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-volta-gold after:transition-all hover:after:w-full',
                  scrolled ? 'text-ink-70 hover:text-ink-90' : 'text-paper/85 hover:text-paper'
                )}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <ReminderBadge scrolled={scrolled} label="Upcoming" />
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ReminderBadge scrolled={scrolled} compact />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={cn(
                'rounded-full p-2 transition',
                scrolled ? 'text-ink-90 hover:bg-ink-90/5' : 'text-paper hover:bg-white/10'
              )}
              aria-label="Open menu"
            >
              <HiMenuAlt4 size={26} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-deep/70 backdrop-blur-md" onClick={() => setOpen(false)} />
            <motion.div
              className="absolute right-0 top-0 h-full w-[88%] max-w-sm bg-gradient-to-b from-deep to-river p-8 shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            >
              <div className="mb-12 flex items-center justify-between">
                <span className="grid place-items-center rounded-xl bg-paper/95 px-2 py-1 shadow-[0_4px_14px_-4px_rgba(0,0,0,0.4)]">
                  <img
                    src={logo.src}
                    srcSet={logo.srcSet}
                    sizes="61px"
                    alt="Wonders from Ghana's Volta River"
                    width={320}
                    height={190}
                    draggable="false"
                    className="block h-9 w-auto"
                  />
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full p-2 text-paper hover:bg-white/10"
                  aria-label="Close menu"
                >
                  <HiX size={26} />
                </button>
              </div>

              <nav className="space-y-2" aria-label="Mobile">
                {links.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl py-3 font-display text-2xl text-paper hover:bg-white/5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                  >
                    {l.label}
                  </motion.a>
                ))}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
