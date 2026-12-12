'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icons';
import BlogCover from '@/components/BlogCover';

// Blog index: category chips, the newest post as a wide featured card, then a three-column grid. Every post gets the branded CSS cover (components/BlogCover.js).

const Meta = ({ p }) => (
  <p className="flex flex-wrap items-center gap-x-3 text-xs font-semibold uppercase tracking-wider">
    <span className="text-accent-ink-dark">{p.category}</span><span className="text-muted">{p.dateLabel || p.date}</span><span className="text-muted">{p.readTime}</span>
  </p>
);

// Saudi pages pass posts with an `href`, and `t` = { all, filterAria, empty, read } (Arabic, DRAFT). The India blog passes neither and is unchanged.
function Featured({ p, t }) {
  return (
    <Link href={p.href || `/blog/${p.slug}`} className="svc-card svc-card-hover group grid overflow-hidden lg:grid-cols-2">
      <BlogCover category={p.category} cover={p.cover || p.slug} large className="aspect-[16/10] lg:aspect-auto lg:min-h-[20rem]" />
      <div className="flex flex-col justify-center p-6 sm:p-10">
        <Meta p={p} />
        <h2 className="h2 mt-4 text-balance text-ink group-hover:text-accent-ink-dark">{p.title}</h2>
        {p.excerpt && <p className="mt-4 text-pretty text-muted">{p.excerpt}</p>}
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-ink-dark">{(t && t.read) || 'Read the article'}<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></span>
      </div>
    </Link>
  );
}

function Card({ p }) {
  return (
    <Link href={p.href || `/blog/${p.slug}`} className="group block">
      <BlogCover category={p.category} cover={p.cover || p.slug} className="aspect-[16/10] rounded-lg" />
      <div className="mt-5">
        <Meta p={p} />
        <h2 className="h3 mt-3 text-balance text-ink group-hover:text-accent-ink-dark">{p.title}</h2>
        {p.excerpt && <p className="mt-2 text-sm text-muted">{p.excerpt}</p>}
      </div>
    </Link>
  );
}

export default function BlogGrid({ posts = [], t = null }) {
  const ALL = 'All posts';
  const [active, setActive] = useState(ALL);
  const categories = useMemo(() => [ALL, ...new Set(posts.map((p) => p.category).filter(Boolean))], [posts]);
  const items = useMemo(() => (active === ALL ? posts : posts.filter((p) => p.category === active)), [active, posts]);
  const [first, ...rest] = items;

  return (
    <>
      {categories.length > 2 && (
        <div role="group" aria-label={(t && t.filterAria) || 'Filter by category'} className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((c) => (
            <button key={c} type="button" onClick={() => setActive(c)} aria-pressed={active === c}
              className={`rounded-pill border px-4 py-2 text-sm font-semibold transition-colors ${active === c ? 'border-transparent bg-ink text-white' : 'border-line-warm bg-white text-ink hover:border-ink/30'}`}>{c === ALL && t && t.all ? t.all : c}</button>
          ))}
        </div>
      )}
      {first && <Featured p={first} t={t} />}
      {rest.length > 0 && <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{rest.map((p) => <Card key={p.slug} p={p} />)}</div>}
      {items.length === 0 && <p className="py-16 text-center text-muted">{(t && t.empty) || 'No articles in this category yet.'}</p>}
    </>
  );
}
