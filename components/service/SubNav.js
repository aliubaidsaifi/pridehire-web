'use client';

import { useEffect, useState } from 'react';

// Sticky in-page sub-nav (desktop): Overview · What we build · Process · Pricing · FAQ. Scroll-spy: the active item is the last section whose top has passed the line under the
// sticky header. Plain anchor links, so it works without JavaScript (the active underline is the only enhancement).
export default function SubNav({ items, label = 'On this page' }) {
  const [active, setActive] = useState(items[0] && items[0].id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    const onScroll = () => {
      let cur = items[0].id;
      for (const el of els) if (el.getBoundingClientRect().top <= 170) cur = el.id;
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [items]);
  return (
    <nav aria-label={label} className="svc-subnav sticky top-[var(--nav-h)] z-30 hidden border-b border-line-warm bg-white lg:block">
      <ul className="container-site flex items-center gap-8">
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={active === i.id ? 'true' : undefined} className="inline-block py-4 text-sm font-semibold text-muted transition-colors hover:text-ink">{i.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
