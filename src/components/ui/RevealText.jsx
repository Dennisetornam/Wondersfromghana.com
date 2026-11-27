import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../lib/utils';

/**
 * Reveals text on scroll-into-view.
 * - Short text (<= 14 words): dramatic per-word stagger, orchestrated by a single
 *   parent `whileInView` so every word reliably animates (no missed triggers).
 * - Long text (> 14 words): smooth whole-element fade — body paragraphs read as
 *   a unit instead of scattered fragments.
 *
 * `as` controls the element ('h1', 'h2', 'p', 'span', ...).
 */
export function RevealText({
  as: Tag = 'span',
  children,
  className,
  stagger = 0.06,
  duration = 0.7,
  delay = 0,
  yFrom = 24,
  rotateFrom = 3,
  once = true,
  ...rest
}) {
  const reduced = useReducedMotion();

  if (typeof children !== 'string' || reduced) {
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motion[Tag] || motion.span;
  const wordCount = children.trim().split(/\s+/).filter(Boolean).length;
  const isLongText = wordCount > 14;

  if (isLongText) {
    return (
      <MotionTag
        className={className}
        initial={{ y: 18, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once, margin: '-60px' }}
        transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
        {...rest}
      >
        {children}
      </MotionTag>
    );
  }

  const words = children.split(/(\s+)/);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: stagger,
      },
    },
  };

  const wordVariants = {
    hidden: { y: yFrom, rotate: rotateFrom, opacity: 0 },
    visible: {
      y: 0,
      rotate: 0,
      opacity: 1,
      transition: { duration, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <MotionTag
      className={cn('inline-block', className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-60px' }}
      variants={containerVariants}
      {...rest}
    >
      {words.map((w, i) =>
        /^\s+$/.test(w) ? (
          <span key={i}>{w}</span>
        ) : (
          <motion.span
            key={i}
            variants={wordVariants}
            className="inline-block align-baseline"
          >
            {w}
          </motion.span>
        )
      )}
    </MotionTag>
  );
}
