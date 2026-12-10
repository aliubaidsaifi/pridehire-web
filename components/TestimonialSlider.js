'use client';

import { useEffect, useRef, useState } from 'react';

// Simple scroll-snap slider with dots, used by the testimonials when there are three or more (two sit side by side without it). Keyboard: the dots are buttons; the track scrolls
// with the arrow keys when focused. Motion respects prefers-reduced-motion.
export default function TestimonialSlider({ children, label = 'Client words', dotLabel = 'Show testimonial' }) {
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const items = Array.isArray(children) ? children : [children];

  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    const onScroll = () => {
      const first = el.children[0];
      if (!first) return;
      const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || 0);
      setActive(Math.min(items.length - 1, Math.round(Math.abs(el.scrollLeft) / (step || 1))));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [items.length]);

  const go = (i) => {
    const el = track.current;
    const child = el && el.children[i];
    if (!child) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: child.offsetLeft - el.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <ul ref={track} tabIndex={0} className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((c, i) => <li key={i} className="w-full flex-none snap-start md:w-[calc(50%-12px)]">{c}</li>)}
      </ul>
      <div className="mt-4 flex justify-center gap-2">
        {items.map((_, i) => (
          <button key={i} type="button" onClick={() => go(i)} aria-label={`${dotLabel} ${i + 1}`} aria-current={active === i ? 'true' : undefined}
            className={`h-2.5 rounded-pill transition-all duration-base ${active === i ? 'w-8 bg-accent' : 'w-2.5 bg-ink-200 hover:bg-ink-300'}`} />
        ))}
      </div>
    </div>
  );
}
