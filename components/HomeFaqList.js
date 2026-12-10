'use client';

import { useState } from 'react';
import Link from 'next/link';

// An answer may carry `link: { text, href }`: that text inside the answer becomes a link (the schema keeps the plain text).
function Answer({ f }) {
  if (!f.link || !f.a.includes(f.link.text)) return f.a;
  const [a, b] = f.a.split(f.link.text);
  return <>{a}<Link href={f.link.href} className="font-semibold text-accent-ink-dark underline underline-offset-2">{f.link.text}</Link>{b}</>;
}

// Client-side accordion for the FAQs (the schema and heading are rendered by the server component HomeFaq). One item open at a time.
// `numbered` (service pages): a vertical rail with a dot per item, a 01-0N numeral, the question and a plus / minus icon at the end; warm cream hairlines.
export default function HomeFaqList({ faqs, numbered = false }) {
  const [open, setOpen] = useState(0);
  return (
    <div className={numbered ? 'svc-faq' : undefined}>
      {faqs.map((f, i) => (
        <div key={f.q} data-open={open === i ? 'true' : 'false'} className={numbered ? 'svc-faq-item' : 'border-b border-line first:border-t'}>
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} aria-controls={`hfaq-${i}`} className="flex w-full items-center justify-between gap-4 py-5 text-start">
            <span className="flex items-baseline gap-4">
              {numbered && <span className="svc-numeral w-7 flex-none text-sm" aria-hidden>{String(i + 1).padStart(2, '0')}</span>}
              <span className="font-display text-lg font-semibold text-ink">{f.q}</span>
            </span>
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-pill border transition-colors duration-300 ${numbered ? 'border-line-warm' : 'border-line'} ${open === i ? 'bg-ink text-white' : 'text-ink'}`} aria-hidden>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">{open === i ? <path d="M5 12h14" strokeLinecap="round" /> : <path d="M12 5v14M5 12h14" strokeLinecap="round" />}</svg>
            </span>
          </button>
          <div id={`hfaq-${i}`} role="region" className={`grid transition-all duration-300 ${open === i ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]'}`}>
            <div className="overflow-hidden"><p className={`max-w-2xl text-pretty leading-relaxed text-muted ${numbered ? 'ps-11' : ''}`}><Answer f={f} /></p></div>
          </div>
        </div>
      ))}
    </div>
  );
}
