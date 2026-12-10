'use client';

import { useEffect, useRef } from 'react';

// Reveal-on-scroll: opacity .001 -> 1 + 12px rise, once, token easing (CSS in globals.css `.reveal`). Content is visible in the server HTML; only elements that start BELOW the fold
// are hidden after hydration and revealed when they scroll into view, so there is no flash for what is already on screen and nothing is hidden without JavaScript.
// Content is never held back by the animation: an element that was scrolled PAST (fast scroll, anchor jump) is revealed at once, everything is revealed for print, and a safety
// timer reveals whatever is left a few seconds after load (screenshots, tests that do not scroll). No motion at all for visitors who prefer reduced motion.
// `delay` (ms) staggers siblings. Renders a plain div; pass `as` for another tag.
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92) return undefined; // already on screen (or above it): leave as is
    el.classList.add('reveal');
    if (delay) el.style.transitionDelay = `${delay}ms`;
    const show = () => { el.classList.add('is-in'); };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting || e.boundingClientRect.top < 0) { show(); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    window.addEventListener('beforeprint', show);
    const safety = window.setTimeout(show, 6000);
    return () => { io.disconnect(); window.removeEventListener('beforeprint', show); window.clearTimeout(safety); };
  }, [delay]);
  return <Tag ref={ref} className={className} {...rest}>{children}</Tag>;
}
