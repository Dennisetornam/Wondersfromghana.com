import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineSparkles } from 'react-icons/hi';

export function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      // Show after passing hero (~1 viewport), hide near footer
      setVisible(y > window.innerHeight * 0.9 && y < h - 600);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          className="fixed inset-x-3 bottom-3 z-40 lg:hidden"
        >
          <a
            href="#trilogy-bundle"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-volta-gold px-6 py-4 font-semibold text-deep shadow-glow ring-2 ring-volta-gold/40"
          >
            <HiOutlineSparkles size={20} />
            <span>Get the Wonder Trilogy</span>
            <span aria-hidden>→</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
