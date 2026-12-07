'use client';

import { useEffect, useRef } from 'react';

// Reveal-on-scroll: fade + 12px rise, once, token easing (CSS in globals.css `.reveal`). Content is visible in the server HTML; only elements that start BELOW the fold are
// hidden after hydration and revealed when they scroll into view, so there is no flash for what is already on screen and nothing is hidden without JavaScript.
// Nothing happens for visitors who prefer reduced motion. `delay` (ms) staggers siblings. Renders a plain div; pass `as` for another tag.
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92) return; // already on screen: leave as is
    el.classList.add('reveal');
    if (delay) el.style.transitionDelay = `${delay}ms`;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return <Tag ref={ref} className={className} {...rest}>{children}</Tag>;
}
