'use client';

import { useMemo, useState } from 'react';
import ProjectCard from '@/components/page/ProjectCard';

// /portfolio grid with category filter chips. The chips list only categories that have projects, and are hidden when there is just one. All cards are in the server HTML.
// Saudi pages pass `t` = { all, filterAria, categories: { English category: label }, ...card labels } (the filter keeps the English category as its key; only the visible words change).
export default function PortfolioFilter({ projects, t = null }) {
  const cats = useMemo(() => [...new Set(projects.map((p) => p.category).filter(Boolean))], [projects]);
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? projects : projects.filter((p) => p.category === active);
  return (
    <>
      {cats.length > 1 && (
        <div role="group" aria-label={(t && t.filterAria) || 'Filter projects by category'} className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {['All', ...cats].map((c) => (
            <button key={c} type="button" onClick={() => setActive(c)} aria-pressed={active === c}
              className={`rounded-pill border px-4 py-2 text-sm font-semibold transition-colors ${active === c ? 'border-transparent bg-ink text-white' : 'border-line-warm bg-white text-ink hover:border-ink/30'}`}>{c === 'All' ? (t && t.all) || c : (t && t.categories && t.categories[c]) || c}</button>
          ))}
        </div>
      )}
      <ul data-projects className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} t={t} />)}
      </ul>
    </>
  );
}
