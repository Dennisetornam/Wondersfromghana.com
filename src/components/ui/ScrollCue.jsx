import { motion } from 'framer-motion';

export function ScrollCue({ label = 'Dive in', className = '' }) {
  return (
    <motion.a
      href="#world"
      className={`flex flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-paper/70 hover:text-paper transition-colors ${className}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.6 }}
      aria-label="Scroll to next section"
    >
      <span>{label}</span>
      <motion.span
        className="h-10 w-px bg-gradient-to-b from-paper/70 to-transparent"
        animate={{ scaleY: [0.3, 1, 0.3], originY: 0 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.a>
  );
}
