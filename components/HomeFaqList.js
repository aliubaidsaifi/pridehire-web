'use client';

import { useState } from 'react';

// Client-side accordion for the home FAQs (the schema and heading are rendered by the server component HomeFaq).
export default function HomeFaqList({ faqs }) {
  const [open, setOpen] = useState(0);
  return (
    <div>
      {faqs.map((f, i) => (
        <div key={f.q} className="border-b border-line first:border-t">
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} aria-controls={`hfaq-${i}`} className="flex w-full items-center justify-between gap-4 py-5 text-start">
            <span className="font-display text-lg font-semibold text-ink">{f.q}</span>
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line transition-transform duration-300 ${open === i ? 'rotate-45 bg-ink text-white' : 'text-ink'}`} aria-hidden>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
            </span>
          </button>
          <div id={`hfaq-${i}`} role="region" className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]'}`}>
            <div className="overflow-hidden"><p className="max-w-2xl text-pretty leading-relaxed text-muted">{f.a}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}
