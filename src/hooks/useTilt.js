import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from './useReducedMotion';

/**
 * 3D mouse-tilt — rotates the element with depth, and exposes a CSS variable
 * --mx/--my (0..1) the child can use to track a glow with the cursor.
 *
 * Usage:
 *   const ref = useTilt({ max: 12 });
 *   <div ref={ref} style={{ '--mx': 0, '--my': 0 }}>...</div>
 */
export function useTilt({ max = 10, scale = 1.02, perspective = 900, glare = true } = {}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;

    el.style.transformStyle = 'preserve-3d';
    el.style.willChange = 'transform';

    const rxTo = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3.out' });
    const ryTo = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3.out' });
    const sTo = gsap.quickTo(el, 'scale', { duration: 0.5, ease: 'power3.out' });

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width; // 0..1
      const py = (e.clientY - rect.top) / rect.height; // 0..1
      const rx = (0.5 - py) * max * 2;
      const ry = (px - 0.5) * max * 2;
      rxTo(rx);
      ryTo(ry);
      sTo(scale);
      if (glare) {
        el.style.setProperty('--mx', px);
        el.style.setProperty('--my', py);
      }
    };
    const onLeave = () => {
      rxTo(0);
      ryTo(0);
      sTo(1);
      if (glare) {
        el.style.setProperty('--mx', 0.5);
        el.style.setProperty('--my', 0.5);
      }
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    if (perspective) el.style.perspective = `${perspective}px`;
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [max, scale, perspective, glare, reduced]);

  return ref;
}
