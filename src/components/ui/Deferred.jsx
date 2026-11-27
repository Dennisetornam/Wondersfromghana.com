import { startTransition, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Deferred — builds a below-the-fold section only when it's needed, so the
 * first paint only has to build the top of the page.
 *
 * A section mounts when the visitor scrolls within ~1.5 screens of it, or
 * when the browser is idle after load (top-down, one section at a time).
 * Until then a placeholder of roughly the section's height holds its place.
 * These builds run as React transitions — rendered in small slices, so a tap
 * or scroll is never kept waiting.
 *
 * In-page links (#anchor), shared links with a hash, reloads and search
 * crawlers get every section straight away, so jumps and restored scroll
 * positions always land on the real content.
 *
 *   <Deferred h={[mobilePx, desktopPx]}><Section /></Deferred>
 */

const entries = []; // { order, mounted, mount } in page order
let order = 0;
let all = shouldMountAllAtStart();
let wired = false;
let refreshTimer = 0;
let resumeIdle = null; // next background step, run once the last build has committed

function shouldMountAllAtStart() {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return true;
  if (window.location.hash.length > 1) return true;
  if (/bot|crawler|spider|crawling|slurp|facebookexternalhit/i.test(navigator.userAgent)) return true;
  const nav = performance.getEntriesByType?.('navigation')?.[0];
  return nav?.type === 'reload' || nav?.type === 'back_forward';
}

const idle = (cb) =>
  window.requestIdleCallback
    ? window.requestIdleCallback(cb, { timeout: 2000 })
    : window.setTimeout(cb, 150);

/** Mount every waiting section now (synchronously), e.g. before a jump. */
export function mountAllSections() {
  if (all) return;
  all = true;
  if (!entries.length) return;
  // Urgent for every entry — also finishes any background build still in flight
  flushSync(() => entries.forEach((e) => e.mount(true)));
  ScrollTrigger.refresh();
}

/** Mount everything, then smooth-scroll to a section by id. */
export function scrollToSection(id) {
  mountAllSections();
  settleAbove(id);
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/*
 * Sections marked .section-contain (index.css) skip drawing while far off
 * screen and stand in at an estimated height. Before a jump, draw the ones
 * above the target once so the jump uses their real heights — the browser
 * then remembers those heights (contain-intrinsic-size: auto), so nothing
 * shifts when they go back to skipping two frames later.
 */
function settleAbove(id) {
  const target = id && document.getElementById(id);
  if (!target) return;
  const above = [...document.querySelectorAll('.section-contain')].filter(
    (el) => !el.contains(target) && el.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING
  );
  if (!above.length) return;
  above.forEach((el) => (el.style.contentVisibility = 'visible'));
  void target.offsetTop; // lay them out now
  requestAnimationFrame(() =>
    requestAnimationFrame(() => above.forEach((el) => (el.style.contentVisibility = '')))
  );
}

// Sections above already-built ones shift their scroll positions — re-measure once things settle.
function scheduleRefresh() {
  window.clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
}

// A section coming into range also builds every section above it, so a fast
// fling (or a busy phone skipping frames) never leaves a gap behind the visitor.
let observer = null;
const byElement = new Map();
function getObserver() {
  observer ??= new IntersectionObserver(
    (list) =>
      list.forEach((e) => {
        const hit = e.isIntersecting && byElement.get(e.target);
        if (hit) entries.forEach((x) => x.order <= hit.order && x.mount());
      }),
    { rootMargin: '150% 0px' }
  );
  return observer;
}

function wireOnce() {
  if (wired) return;
  wired = true;

  // Capture phase runs before React's own click handlers, so a link's
  // target exists by the time the browser (or the handler) scrolls to it.
  document.addEventListener(
    'click',
    (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href^="#"]');
      const id = a && decodeURIComponent(a.getAttribute('href').slice(1));
      if (!id) return;
      if (!document.getElementById(id)) mountAllSections();
      settleAbove(id);
    },
    true
  );
  window.addEventListener('hashchange', () => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!all && id && !document.getElementById(id)) scrollToSection(id);
  });

  // Shared links like /#wonder-week: everything is built from the start —
  // land on the real position once the page has loaded.
  const hash = decodeURIComponent(window.location.hash.slice(1));
  if (hash) {
    const land = () => {
      settleAbove(hash);
      document.getElementById(hash)?.scrollIntoView({ block: 'start' });
    };
    if (document.readyState === 'complete') land();
    else window.addEventListener('load', land, { once: true });
  }

  // Fill the rest of the page in while the visitor reads the top — one
  // section per idle slot, each waiting for the previous one to commit.
  const step = () => {
    const next = entries.find((e) => !e.mounted);
    if (all || !next) return;
    resumeIdle = step;
    next.mount();
  };
  const begin = () => window.setTimeout(() => idle(step), 1500);
  if (document.readyState === 'complete') begin();
  else window.addEventListener('load', begin, { once: true });
}

export function Deferred({ h = [1600, 1400], children }) {
  const ref = useRef(null);
  const [show, setShow] = useState(all);
  const needsRefresh = useRef(false);

  useEffect(() => {
    wireOnce();
    if (show) return undefined;
    const el = ref.current;
    const entry = {
      order: order++,
      mounted: false,
      mount(urgent = false) {
        if (entry.mounted && !urgent) return;
        if (!entry.mounted) {
          entry.mounted = true;
          needsRefresh.current = entries.some((e) => e.mounted && e.order > entry.order);
        }
        if (urgent) setShow(true);
        else startTransition(() => setShow(true));
      },
    };
    entries.push(entry);
    entries.sort((a, b) => a.order - b.order);
    byElement.set(el, entry);
    getObserver().observe(el);
    return () => {
      getObserver().unobserve(el);
      byElement.delete(el);
      // Built sections stay listed so later mounts can tell what's below them
      const i = entries.indexOf(entry);
      if (!entry.mounted && i >= 0) entries.splice(i, 1);
    };
  }, [show]);

  // Built: re-measure scroll positions if needed, then let the background
  // builder move on to the next section.
  useEffect(() => {
    if (!show) return;
    if (needsRefresh.current) scheduleRefresh();
    if (resumeIdle) {
      const next = resumeIdle;
      resumeIdle = null;
      idle(next);
    }
  }, [show]);

  if (show) return children;
  return (
    <div
      ref={ref}
      aria-hidden
      className="min-h-[var(--ph)] md:min-h-[var(--ph-md)]"
      style={{ '--ph': `${h[0]}px`, '--ph-md': `${h[1]}px` }}
    />
  );
}
