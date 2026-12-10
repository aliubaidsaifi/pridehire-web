'use client';

import { useEffect, useRef } from 'react';

// The process timeline list: the hairline fills coral as the list enters the viewport. Everything is visible without JavaScript; the fill is only reset (below the fold) after
// hydration and then transitions in. Reduced motion, print and elements already passed show the filled line at once.
export default function TimelineList({ children, label, count = 4 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.8) return undefined;
    el.classList.add('svc-tl-pending');
    const go = () => el.classList.remove('svc-tl-pending');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting || e.boundingClientRect.top < 0) { go(); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    window.addEventListener('beforeprint', go);
    const safety = window.setTimeout(go, 7000);
    return () => { io.disconnect(); window.removeEventListener('beforeprint', go); window.clearTimeout(safety); };
  }, []);
  return <ol ref={ref} className="svc-tl" aria-label={label} style={{ '--tl-n': count }}>{children}</ol>;
}
