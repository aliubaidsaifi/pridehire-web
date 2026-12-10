'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import Icon from '@/components/Icons';

// Insights: SectionHeader on one side, prev / next round buttons and an "All articles" pill on the other; below, a horizontal card carousel.
// Native scroll-snap, so touch swipe works; the scroller is a focusable region and ArrowLeft / ArrowRight scroll it; the buttons work in RTL too.
// posts: [{ slug, title, category, date, readTime, image }] prepared by the server page (getAllPosts).
export default function HomeInsights({ posts }) {
  const scroller = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = () => {
    const el = scroller.current; if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const pos = Math.abs(el.scrollLeft);
    setEdge({ start: pos < 4, end: pos > max - 4 });
  };
  useEffect(() => { measure(); const el = scroller.current; const ro = new ResizeObserver(measure); if (el) ro.observe(el); return () => ro.disconnect(); }, []);

  const go = (dir) => {
    const el = scroller.current; if (!el) return;
    const rtl = getComputedStyle(el).direction === 'rtl';
    const card = el.querySelector('.carousel-card');
    const step = (card ? card.getBoundingClientRect().width : el.clientWidth * 0.8) + 24;
    el.scrollBy({ left: dir * (rtl ? -1 : 1) * step, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const onKey = (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } };

  const round = 'grid h-12 w-12 place-items-center rounded-pill border border-line bg-white text-ink transition-colors hover:border-ink/30 disabled:cursor-not-allowed disabled:opacity-40';
  return (
    <section className="section bg-white" aria-labelledby="insights-title">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-12">
          <SectionHeader id="insights-title" eyebrow="Insights" title="Latest" accent="articles." lead="Practical guides on websites, SEO and ads, written for business owners, not marketers." className="!mb-0" />
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => go(-1)} disabled={edge.start} className={round} aria-label="Previous articles"><Icon name="chevronLeft" className="h-5 w-5 rtl:-scale-x-100" /></button>
            <button type="button" onClick={() => go(1)} disabled={edge.end} className={round} aria-label="Next articles"><Icon name="chevronRight" className="h-5 w-5 rtl:-scale-x-100" /></button>
            <Link href="/blog" className="btn-ghost">All articles</Link>
          </div>
        </div>

        <div ref={scroller} onScroll={measure} onKeyDown={onKey} tabIndex={0} role="region" aria-label="Latest articles carousel. Use the left and right arrow keys to scroll."
          className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-6 overflow-x-auto px-1 pb-6">
          {posts.map((p) => (
            <article key={p.slug} className="carousel-card">
              <Link href={`/blog/${p.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-accent/20 to-paper">
                  {p.image && <img src={p.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-slow ease-brand group-hover:scale-105" />}
                  {p.category && <span className="absolute start-4 top-4 rounded-pill bg-white px-3 py-1 text-xs font-semibold text-accent-ink shadow-soft">{p.category}</span>}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="h3 text-ink transition-colors duration-base group-hover:text-accent-ink">{p.title}</h3>
                  <p className="mt-3 text-xs font-semibold text-muted">{[p.date, p.readTime].filter(Boolean).join(' · ')}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-ink">Read more <Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
