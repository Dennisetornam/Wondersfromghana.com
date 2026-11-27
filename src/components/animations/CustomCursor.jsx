import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * A soft underwater cursor companion.
 * - A blurred gold blob follows the cursor.
 * - A crisper ring marks the exact hotspot.
 * - On interactive elements, the blob grows + ring contracts (target lock).
 * - Bubbles spawn occasionally and drift up.
 *
 * Native cursor is kept (we don't override `cursor: none`) so text-selection
 * and accessibility tools still work. We just augment.
 */
export function CustomCursor() {
  const blobRef = useRef(null);
  const ringRef = useRef(null);
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [bubbles, setBubbles] = useState([]);
  const bubbleId = useRef(0);
  const lastBubble = useRef(0);

  useEffect(() => {
    // Only enable on fine-pointer (mouse) devices
    const mq = window.matchMedia('(pointer: fine)');
    setEnabled(mq.matches && !reduced);
    const handler = (e) => setEnabled(e.matches && !reduced);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) return;

    const blob = blobRef.current;
    const ring = ringRef.current;
    if (!blob || !ring) return;

    // Position with rAF lerp for smoothness
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let blobX = mouseX;
    let blobY = mouseY;
    let ringX = mouseX;
    let ringY = mouseY;
    let blobScale = 1;
    let targetBlobScale = 1;
    let ringScale = 1;
    let targetRingScale = 1;

    // The lerp loop only runs while the cursor is still catching up — it
    // stops once settled and restarts on the next mouse event.
    let raf = 0;
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      wake();

      // Spawn bubble at intervals
      const now = performance.now();
      if (now - lastBubble.current > 90) {
        lastBubble.current = now;
        const id = ++bubbleId.current;
        const size = 6 + Math.random() * 10;
        const driftX = -16 + Math.random() * 32;
        setBubbles((prev) => [
          ...prev.slice(-12),
          { id, x: mouseX, y: mouseY, size, driftX },
        ]);
        setTimeout(() => {
          setBubbles((prev) => prev.filter((b) => b.id !== id));
        }, 1400);
      }
    };

    const onOver = (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      const interactive = t.closest('a, button, [role="button"], input, label, textarea, select, [data-cursor="zoom"]');
      const isZoom = t.closest('[data-cursor="zoom"]');
      const isText = t.closest('input, textarea, [contenteditable="true"]');

      if (isZoom) {
        targetBlobScale = 3.2;
        targetRingScale = 2.6;
      } else if (interactive && !isText) {
        targetBlobScale = 2;
        targetRingScale = 1.6;
      } else {
        targetBlobScale = 1;
        targetRingScale = 1;
      }
      wake();
    };

    const onDown = () => {
      targetBlobScale *= 0.7;
      targetRingScale *= 0.8;
      wake();
    };
    const onUp = () => {
      // restored on next onOver
    };

    const onLeave = () => {
      blob.style.opacity = '0';
      ring.style.opacity = '0';
    };
    const onEnter = () => {
      blob.style.opacity = '1';
      ring.style.opacity = '1';
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);

    function tick() {
      // Smooth lerp
      blobX += (mouseX - blobX) * 0.18;
      blobY += (mouseY - blobY) * 0.18;
      ringX += (mouseX - ringX) * 0.32;
      ringY += (mouseY - ringY) * 0.32;
      blobScale += (targetBlobScale - blobScale) * 0.12;
      ringScale += (targetRingScale - ringScale) * 0.18;

      blob.style.transform = `translate3d(${blobX - 40}px, ${blobY - 40}px, 0) scale(${blobScale})`;
      ring.style.transform = `translate3d(${ringX - 12}px, ${ringY - 12}px, 0) scale(${ringScale})`;

      const settled =
        Math.abs(mouseX - blobX) < 0.1 &&
        Math.abs(mouseY - blobY) < 0.1 &&
        Math.abs(targetBlobScale - blobScale) < 0.002 &&
        Math.abs(targetRingScale - ringScale) < 0.002;
      raf = settled ? 0 : requestAnimationFrame(tick);
    }
    wake();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={blobRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-20 w-20 rounded-full opacity-0 mix-blend-screen transition-opacity duration-300 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(245,200,66,0.6) 0%, rgba(255,143,163,0.25) 45%, transparent 70%)',
          filter: 'blur(14px)',
        }}
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-6 w-6 rounded-full opacity-0 transition-opacity duration-300 will-change-transform"
        style={{
          border: '1.5px solid rgba(245,200,66,0.65)',
          boxShadow: '0 0 16px rgba(245,200,66,0.45)',
        }}
      />
      {bubbles.map((b) => (
        <span
          key={b.id}
          aria-hidden
          className="pointer-events-none fixed z-[99] rounded-full"
          style={{
            left: b.x - b.size / 2,
            top: b.y - b.size / 2,
            width: b.size,
            height: b.size,
            background:
              'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.9), rgba(232,244,248,0.4) 60%, transparent 100%)',
            animation: `cursorBubble 1.4s ease-out forwards`,
            ['--drift']: `${b.driftX}px`,
          }}
        />
      ))}
      <style>{`
        @keyframes cursorBubble {
          0%   { transform: translate(0, 0) scale(0.6); opacity: 0; }
          15%  { opacity: 0.9; }
          100% { transform: translate(var(--drift), -90px) scale(1.1); opacity: 0; }
        }
      `}</style>
    </>
  );
}
