import fs from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import Icon, { IconChip } from '@/components/Icons';
import Reveal from '@/components/Reveal';
import WhatsAppLink from '@/components/WhatsAppLink';
import { ARTS, HubThumb } from '@/components/service/arts';
import { HOME_INDUSTRIES } from '@/lib/site';
import TimelineList from '@/components/service/TimelineList';
import { toneBg } from '@/lib/tone';
import { LIGHTHOUSE } from '@/lib/lighthouse';
import { areaMapFor } from '@/lib/service-areas';
import { PORTFOLIO_PROJECTS, HOME_WORK_IMAGES } from '@/lib/site';

// The sections of the rich service page (docs/design/SERVICE-PAGE-BRIEF.md). Server components, data in, markup out; ServicePage.js composes them and gives each a `tone`
// (white / warm, alternating). Cards use .svc-card (warm cream border; white on warm sections, #FAF7F2 on white ones).

export function Sec({ tone, id, labelledby, children, className = '' }) {
  return (
    <section id={id} aria-labelledby={labelledby} data-tone={tone === 'warm' ? 'warm' : 'white'} className={`section scroll-mt-32 ${toneBg(tone)} ${className}`}>
      <div className="container-site">{children}</div>
    </section>
  );
}

// ---- S1 hero
export function RichHero({ page, L, crumbs, ctaHref, whatsappHref }) {
  const h = page.rich.hero;
  const Art = ARTS[page.rich.art] || ARTS.web;
  const long = Math.max(h.accent.length, ...h.lines.map((t) => t.length)) > 23;
  return (
    <section id="overview" className="svc-hero scroll-mt-32 pb-16 pt-32 lg:pb-24 lg:pt-44">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-12">
        <div>
          <nav aria-label={L.breadcrumb} className="mb-8 text-sm font-semibold text-muted">
            <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex items-center gap-2.5">
                  {i > 0 && <span aria-hidden className="text-muted/50 rtl:-scale-x-100">/</span>}
                  {i < crumbs.length - 1 ? <Link href={c.path} className="hover:text-ink hover:underline">{c.name}</Link> : <span aria-current="page" className="text-ink">{c.name}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <p className="eyebrow">{h.eyebrow}</p>
          <h1 className={`svc-h1 mt-5 text-ink${long ? ' svc-h1-sm' : ''}`}>
            {h.lines.map((t) => <span key={t} className="line">{t}{' '}</span>)}
            <span className="line accent">{h.accent}</span>
          </h1>
          <p className="lead mt-6 max-w-xl">{h.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href={ctaHref} className="btn-dark">{h.cta}<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
            <a href="#build" className="btn-ghost">{h.ghost}</a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-line-warm pt-6">
            {h.facts.map((f) => (
              <li key={f.label} className="flex items-center gap-3 text-sm font-semibold text-ink">
                <span className="icon-chip !h-9 !w-9 !rounded-pill"><Icon name={f.icon} className="h-4 w-4" /></span>{f.label}
              </li>
            ))}
          </ul>
        </div>
        <Art url={h.url} chips={h.chips} />
      </div>
      {page.answer && (
        <div className="container-site mt-12 lg:mt-16">
          <p className="max-w-3xl border-s-2 border-accent ps-5 text-base text-muted"><strong className="font-semibold text-ink">{L.inShort || 'In short'}: </strong>{page.answer}</p>
        </div>
      )}
    </section>
  );
}

// ---- S2 tech marquee: full-bleed band, words with small coral dots. The first set is read by assistive technology once; repeats are hidden from it.
export function Marquee({ words, label }) {
  const set = (dup) => (
    <ul className="svc-marquee-set" {...(dup ? { 'aria-hidden': 'true', 'data-dup': '' } : {})}>
      {[...words, ...words].map((w, i) => (
        <li key={`${w}-${i}`} {...(!dup && i >= words.length ? { 'aria-hidden': 'true' } : {})} className="flex items-center gap-3 whitespace-nowrap px-6 py-5 text-[15px] font-semibold text-muted">
          <span aria-hidden className="block h-1.5 w-1.5 rounded-pill bg-accent" />{w}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="svc-marquee" role="region" aria-label={label}>
      <div className="svc-marquee-track">{set(false)}{set(true)}</div>
    </div>
  );
}

// ---- S3 what we build: 3x2 grid; the featured card is tinted and lifted. The 40-60 word direct answer is the lead of this section.
export function Build({ tone, page, L }) {
  const b = page.rich.build;
  const items = b.items || page.deliverables;
  const featured = b.featured == null ? 3 : b.featured;
  return (
    <Sec tone={tone} id="build" labelledby="get-title">
      <SectionHeader id="get-title" align="center" eyebrow={b.eyebrow} title={b.title} accent={b.accent} lead={b.lead} />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((d, i) => (
          <Reveal as="li" key={d.title} id={d.id} delay={(i % 3) * 80} className={`svc-card svc-card-hover scroll-mt-40 p-6 ${i === featured ? 'svc-featured' : ''}`}>
            <IconChip name={d.icon} />
            <h3 className="mt-5 text-lg font-semibold text-ink">{d.title}</h3>
            <p className="mt-2 text-sm text-muted">{d.body}</p>
            {d.href && <Link href={d.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink-dark hover:underline">{d.cta || (L && L.more) || 'Learn more'}<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>}
          </Reveal>
        ))}
      </ul>
    </Sec>
  );
}

// ---- S4 built to perform: mini-features + score rings (real Lighthouse data only) or the pre-launch checklist
function Ring({ label, value }) {
  const r = 42; const c = 2 * Math.PI * r;
  return (
    <figure className="flex flex-col items-center gap-3 text-center">
      <svg viewBox="0 0 100 100" className="h-28 w-28" role="img" aria-label={`${label}: ${value}`}>
        <circle cx="50" cy="50" r={r} fill="none" strokeWidth="8" className="stroke-ink-200" />
        <circle cx="50" cy="50" r={r} fill="none" strokeWidth="8" strokeLinecap="round" className="stroke-accent" strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)} transform="rotate(-90 50 50)" />
        <text x="50" y="58" textAnchor="middle" className="fill-ink" fontSize={26} fontWeight={700}>{value}</text>
      </svg>
      <figcaption className="text-sm font-semibold text-ink">{label}</figcaption>
    </figure>
  );
}

export function Perform({ tone, page, market }) {
  const p = page.rich.perform;
  const lh = LIGHTHOUSE;
  const rings = lh && market !== 'sa' ? [['Performance', lh.scores.performance], ['Accessibility', lh.scores.accessibility], ['Best practices', lh.scores.bestPractices], ['SEO', lh.scores.seo]] : null;
  return (
    <Sec tone={tone} id="perform" labelledby="perform-title">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeader id="perform-title" eyebrow={p.eyebrow} title={p.title} accent={p.accent} className="!mb-8" />
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {p.features.map((f) => (
              <li key={f.title} className="flex gap-4">
                <IconChip name={f.icon} />
                <div>
                  <h3 className="text-lg font-semibold text-ink">{f.title}</h3>
                  <p className="mt-1 text-sm text-muted">{f.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="svc-card p-6 sm:p-8">
          {rings ? (
            <>
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">{rings.map(([l, v]) => <Ring key={l} label={l} value={v} />)}</div>
              <p className="mt-6 border-t border-line-warm pt-4 text-xs text-muted">Lighthouse, {lh.site}, {lh.date}</p>
            </>
          ) : (
            <>
              <h3 className="text-lg font-semibold text-ink">{p.checkTitle}</h3>
              <p className="mt-2 text-sm text-muted">{p.checkLead}</p>
              <ul className="mt-5 divide-y divide-line-warm border-t border-line-warm">
                {p.checks.map((c) => (
                  <li key={c} className="flex items-center gap-3 py-3 text-sm font-semibold text-ink">
                    <span className="grid h-6 w-6 flex-none place-items-center rounded-pill bg-accent-soft text-accent-ink-dark"><Icon name="check" className="h-3.5 w-3.5" /></span>{c}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </Sec>
  );
}

// ---- S5 process: horizontal timeline (vertical on mobile)
const PROCESS_DEFAULT = { eyebrow: 'How we work', title: 'From first call', accent: 'to results.', lead: 'Four clear steps from the first conversation to results.' };
export function Timeline({ tone, page, L }) {
  const t = (page.rich && page.rich.process) || PROCESS_DEFAULT;
  return (
    <Sec tone={tone} id="process" labelledby="process-title">
      <SectionHeader id="process-title" align="center" eyebrow={t.eyebrow} title={t.title} accent={t.accent} lead={t.lead} />
      <TimelineList label={t.title} count={page.steps.length}>
        <li aria-hidden="true" className="svc-tl-line list-none" />
        {page.steps.map((s, i) => (
          <li key={s.step} className="svc-tl-item">
            <span className="svc-tl-dot" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3 className="text-lg font-semibold text-ink"><span className="sr-only">{L.stepWord} {i + 1}: </span>{s.step}</h3>
              <p className="mt-2 text-sm text-muted">{s.body}</p>
            </div>
          </li>
        ))}
      </TimelineList>
    </Sec>
  );
}

// ---- S6 / S7 tables (real <table>, caption, scope attributes, keyboard-scrollable region)
function Table({ caption, head, rows, label, hint = 'Swipe sideways to see every column' }) {
  return (
    <>
      <div className="svc-table-wrap" role="region" aria-label={label} tabIndex={0}>
        <table className="svc-table">
          <caption>{caption}</caption>
          <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]}>
                <th scope="row">{r[0]}</th>
                {r.slice(1).map((c, i) => <td key={i}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="svc-scroll-hint mt-3 text-xs font-semibold text-muted">{hint}</p>
    </>
  );
}

export function Compare({ tone, page, market, L = {} }) {
  const c = page.rich.compare;
  const rows = c.rows.map((r) => { const o = market === 'sa' && c.rowsSa && c.rowsSa[r.option]; const x = o || r; return Array.isArray(x) ? x : [x.option, x.best, x.watch, x.who]; });
  return (
    <Sec tone={tone} id="platforms" labelledby="compare-title">
      <SectionHeader id="compare-title" align="split" eyebrow={c.eyebrow} title={c.title} accent={c.accent} lead={c.lead} />
      <Table caption={c.caption} head={c.head} rows={rows} label={c.title} hint={L.swipe} />
    </Sec>
  );
}

export function Cost({ tone, page, ready = false, L = {} }) { // eyebrow reads COST while prices are hidden and PRICING once real prices exist
  const c = page.rich.cost;
  return (
    <Sec tone={tone} id="pricing" labelledby="cost-title">
      <SectionHeader id="cost-title" align="split" eyebrow={ready ? (L.pricingWord || 'Pricing') : (L.costWord || 'Cost')} title={c.title} accent={c.accent} lead={c.lead} />
      <Table caption={c.caption} head={c.head} rows={c.rows.map((r) => (Array.isArray(r) ? r : [r.factor, r.small, r.large]))} label={c.title} hint={L.swipe} />
    </Sec>
  );
}

// ---- S8 integrations: numbered cards
export function Integrations({ tone, page, market }) {
  const g = page.rich.integrations;
  const items = Array.isArray(g.items) ? g.items : g.items[market === 'sa' ? 'sa' : 'global'];
  return (
    <Sec tone={tone} id="integrations" labelledby="int-title">
      <SectionHeader id="int-title" align="split" eyebrow={g.eyebrow} title={g.title} accent={g.accent} lead={g.lead || 'Connect it to the tools your business already uses.'} />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((d, i) => (
          <Reveal as="li" key={d.title} delay={(i % 3) * 80} className="svc-card svc-card-hover p-6">
            <span className="svc-pill">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-5 text-lg font-semibold text-ink">{d.title}</h3>
            <p className="mt-2 text-sm text-muted">{d.body}</p>
          </Reveal>
        ))}
      </ul>
      <p className="mx-auto mt-8 max-w-xl text-center text-sm text-muted">{g.note}</p>
    </Sec>
  );
}

// ---- S9 proof: one real project (Modora Élan, our own brand). Only facts we can prove: its name and that it is ours. Screenshot, bullets, stack and link appear when supplied.
// The proof section exists only when a real screenshot file is present (no placeholder box): src of the screenshot, or null.
export function proofShot(page) {
  const p = page.rich && page.rich.proof;
  const src = p && HOME_WORK_IMAGES[p.project];
  if (!src) return null;
  try { return fs.existsSync(path.join(process.cwd(), 'public', src.replace(/^\//, ''))) ? src : null; } catch { return null; }
}

export function Proof({ tone, page }) {
  const p = page.rich.proof;
  const proj = PORTFOLIO_PROJECTS.find((x) => x.name === p.project) || { name: p.project };
  const shot = proofShot(page);
  const d = p.details || {};
  return (
    <Sec tone={tone} id="proof" labelledby="proof-title">
      <SectionHeader id="proof-title" align="center" eyebrow={p.eyebrow} title={p.title} accent={p.accent} />
      <div className="svc-card grid overflow-hidden lg:grid-cols-12">
        <div className="p-5 sm:p-8 lg:col-span-7 lg:p-10">
          <div className="overflow-hidden rounded-lg border border-line-warm bg-paper shadow-soft" >
            <div className="flex items-center gap-3 border-b border-line-warm bg-ink-100 px-4 py-3">
              <span className="flex gap-1.5"><i className="block h-2.5 w-2.5 rounded-pill bg-accent" /><i className="block h-2.5 w-2.5 rounded-pill bg-ink-300" /><i className="block h-2.5 w-2.5 rounded-pill bg-ink-200" /></span>
            </div>
            <div className="relative aspect-[16/10]" >
              <img src={shot} alt={`${proj.name} website`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:ps-2 lg:pe-10">
          {proj.label && <span className="svc-pill self-start">{proj.label}</span>}
          <h3 className="h3 mt-4 text-ink">{proj.name}</h3>
          {d.did && d.did.length > 0 && (
            <>
              <p className="mt-6 text-sm font-semibold text-ink">{d.didTitle || 'What we did'}</p>
              <ul className="mt-3 space-y-2">{d.did.map((x) => <li key={x} className="flex gap-3 text-sm text-muted"><Icon name="check" className="mt-0.5 h-4 w-4 flex-none text-accent-ink" />{x}</li>)}</ul>
            </>
          )}
          {d.stack && d.stack.length > 0 && <ul className="mt-5 flex flex-wrap gap-2">{d.stack.map((x) => <li key={x} className="rounded-pill border border-line-warm bg-white px-3 py-1 text-xs font-semibold text-ink">{x}</li>)}</ul>}
          <div className="mt-8"><Link href={d.href || '/portfolio'} className="btn-ghost self-start">{d.href ? 'View project' : 'See our portfolio'}<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link></div>
        </div>
      </div>
    </Sec>
  );
}

// ---- S10 questions to ask before you sign
export function Questions({ tone, page }) {
  const q = page.rich.questions;
  return (
    <Sec tone={tone} id="questions" labelledby="q-title">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-40 lg:self-start">
          <SectionHeader id="q-title" eyebrow={q.eyebrow} title={q.title} accent={q.accent} lead={q.lead} className="!mb-0" />
        </div>
        <div>
          <ul className="space-y-3">
            {q.items.map((it, i) => (
              <Reveal as="li" key={it.q} delay={(i % 3) * 60} className="svc-card flex gap-4 p-5">
                <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-pill bg-accent-soft text-accent-ink-dark"><Icon name="check" className="h-4 w-4" /></span>
                <div>
                  <p className="font-semibold text-ink">{it.q}</p>
                  <p className="mt-1 text-sm text-muted">{it.hint}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-3 text-lg font-semibold text-ink"><span aria-hidden className="block h-1.5 w-1.5 rounded-pill bg-accent" />{q.closing}</p>
        </div>
      </div>
    </Sec>
  );
}

// ---- S11 areas: stylised map (nodes placed by relative position) + a city index with large numerals
export function Areas({ tone, page, market, lang = 'en' }) {
  const a = page.rich.areas;
  if (market !== 'sa') {
    // India / global (owner decision 2026-12): no city names or map on the page. A compact "where we work" band; the cities stay in schema areaServed only.
    return (
      <Sec tone={tone} id="areas" labelledby="areas-title" className="!py-12 lg:!py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <SectionHeader id="areas-title" eyebrow={a.eyebrow} title={a.title} accent={a.accent} className="!mb-0" />
          <ul className="flex flex-wrap gap-3">
            {['India', 'Remote, worldwide'].map((c) => (
              <li key={c} className="svc-pill inline-flex items-center gap-2 !px-5 !py-2.5 text-base"><Icon name="pin" className="h-4 w-4 text-accent-ink" />{c}</li>
            ))}
          </ul>
        </div>
      </Sec>
    );
  }
  const m = areaMapFor(market);
  const lats = m.nodes.map((n) => n.lat); const lons = m.nodes.map((n) => n.lon);
  const [la0, la1, lo0, lo1] = [Math.min(...lats), Math.max(...lats), Math.min(...lons), Math.max(...lons)];
  const pos = (n) => ({ x: 12 + ((n.lon - lo0) / (lo1 - lo0 || 1)) * 56, y: 12 + ((la1 - n.lat) / (la1 - la0 || 1)) * 70 });
  const P = m.nodes.map(pos);
  return (
    <Sec tone={tone} id="areas" labelledby="areas-title">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
      <div className="svc-card relative aspect-[4/3] w-full overflow-hidden lg:aspect-[16/10]" role="img" aria-label={`${a.title} ${a.accent} ${m.nodes.map((n) => (lang === 'ar' ? n.local : n.name)).join(lang === 'ar' ? '، ' : ', ')}`}>
        <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs><pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.28" className="fill-ink-300" /></pattern></defs>
          <rect width="100" height="100" fill="url(#dots)" opacity="0.5" />
          {m.links.map(([i, j]) => <line key={`${i}-${j}`} x1={P[i].x} y1={P[i].y} x2={P[j].x} y2={P[j].y} strokeWidth="1" vectorEffect="non-scaling-stroke" strokeDasharray="4 5" className="stroke-ink-300" />)}
        </svg>
        {m.nodes.map((n, i) => (
          <div key={n.name} aria-hidden className="absolute" style={{ left: P[i].x + '%', top: P[i].y + '%' }}>
            <span className="svc-node-glow absolute -left-5 -top-5 block h-10 w-10 rounded-pill bg-accent/30" />
            <span className="absolute -left-2 -top-2 block h-4 w-4 rounded-pill border-2 border-white bg-accent shadow-soft" />
            <span className="absolute -top-3 whitespace-nowrap text-sm font-semibold text-ink" style={n.side === 'start' ? { right: 16, textAlign: 'right' } : { left: 16 }}>{lang === 'ar' ? n.local : n.name}</span>
          </div>
        ))}
        {m.remote && <span className="absolute bottom-4 end-4 inline-flex items-center gap-2 rounded-pill border border-dashed border-ink-300 bg-white/90 px-4 py-2 text-xs font-semibold text-ink"><Icon name="pin" className="h-4 w-4 text-accent-ink" />{m.remote}</span>}
      </div>
      <div className="order-first">
        <SectionHeader id="areas-title" eyebrow={a.eyebrow} title={a.title} accent={a.accent} className="!mb-8" />
        <ol className="grid grid-cols-2 gap-x-4 gap-y-5 border-t border-line-warm pt-6 sm:grid-cols-4">
          {m.nodes.map((n, i) => (
            <li key={n.name}>
              <span className="svc-numeral block text-lg" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
              <p lang={lang === 'ar' ? n.lang : undefined} className="mt-1 text-base font-semibold text-ink">{lang === 'ar' ? n.local : n.name}</p>
              <p lang={lang === 'ar' ? undefined : n.lang} className="text-sm text-muted">{lang === 'ar' ? n.name : n.local}</p>
            </li>
          ))}
        </ol>
      </div>
      </div>
    </Sec>
  );
}

// ---- S13 guides: related articles as a link list; the section is hidden with fewer than two
export function Guides({ tone, posts, L }) {
  if (!posts || posts.length < 2) return null;
  return (
    <Sec tone={tone} id="guides" labelledby="guides-title">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeader id="guides-title" eyebrow={L.guides} title={L.guidesTitle} accent={L.guidesAccent} lead={L.guidesLead} className="!mb-0" />
        <ul className="divide-y divide-line-warm border-y border-line-warm">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={p.href || `/blog/${p.slug}`} className="group flex items-center justify-between gap-4 py-5">
                <span><span className="block text-lg font-semibold text-ink group-hover:text-accent-ink-dark">{p.title}</span>{(p.description || p.excerpt) && <span className="mt-1 block text-sm text-muted">{p.description || p.excerpt}</span>}</span>
                <span className="grid h-10 w-10 flex-none place-items-center rounded-pill border border-line-warm text-ink transition-colors group-hover:border-accent-ink group-hover:text-accent-ink"><Icon name="arrowUp" className="h-4 w-4 rtl:-scale-x-100" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Sec>
  );
}

// ---- sub-service / related cards (hubs and the overview). Cards with fewer than three items are centred.
function Card({ href, icon, title, text, more }) {
  return (
    <Link href={href} className="svc-card svc-card-hover group flex h-full flex-col p-6">
      <IconChip name={icon} />
      <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-2 flex-1 text-sm text-muted">{text}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent-ink-dark">{more}<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></span>
    </Link>
  );
}
export function CardGrid({ tone, id, eyebrow, title, accent, lead, items, more, cols = 'md:grid-cols-3' }) {
  return (
    <Sec tone={tone} labelledby={id} id={id === 'subs-title' ? 'services' : undefined}>
      <SectionHeader id={id} eyebrow={eyebrow} title={title} accent={accent} lead={lead} align="split" />
      <ul className={items.length < 3 ? 'mx-auto grid max-w-md gap-5' : `grid gap-5 sm:grid-cols-2 ${cols}`}>
        {items.map((p, i) => (
          <Reveal as="li" key={p.path} delay={(i % 3) * 80}><Card href={p.path} icon={p.icon} title={p.menuTitle || p.title} text={p.outcome} more={more} /></Reveal>
        ))}
      </ul>
    </Sec>
  );
}

// ---- overview: centred hero (like the home page), four large hub cards, who it is for
export function OverviewHero({ page, L, crumbs, ctaHref, whatsappHref }) {
  return (
    <section id="overview" className="svc-hero scroll-mt-32 pb-16 pt-32 text-center lg:pb-24 lg:pt-44">
      <div className="container-site">
        <nav aria-label={L.breadcrumb} className="mb-8 text-sm font-semibold text-muted">
          <ol className="flex flex-wrap items-center justify-center gap-x-2.5">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2.5">
                {i > 0 && <span aria-hidden className="text-muted/50">/</span>}
                {i < crumbs.length - 1 ? <Link href={c.path} className="hover:text-ink hover:underline">{c.name}</Link> : <span aria-current="page" className="text-ink">{c.name}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <p className="eyebrow">{page.eyebrow}</p>
        <h1 className="svc-h1 mx-auto mt-5 max-w-3xl text-ink">
          <span className="line">Everything your business needs{' '}</span>
          <span className="line accent">to get customers online.</span>
        </h1>
        <p className="lead mx-auto mt-6 max-w-3xl">{page.answer}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href={ctaHref} className="btn-dark">{L.primary}<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
          <WhatsAppLink href={whatsappHref} location="service_hero" className="btn-ghost">{L.whatsapp}</WhatsAppLink>
        </div>
      </div>
    </section>
  );
}

const HUB_ID = { '/services/web-development': 'web', '/services/graphic-design': 'design', '/services/marketing': 'marketing', '/services/branding': 'branding' };
export function HubCards({ tone, hubs, subsOf, L }) {
  return (
    <Sec tone={tone} id="services" labelledby="subs-title">
      <SectionHeader id="subs-title" align="center" eyebrow={L.services} title="What we" accent="offer." lead={L.hubSubsLead} />
      <ul className="grid gap-5 lg:grid-cols-2">
        {hubs.map((h, i) => {
          const subs = subsOf(h);
          const labels = subs.length ? subs.map((p) => ({ label: p.menuTitle, href: p.path })) : (h.deliverables || []).slice(0, 3).map((d) => ({ label: d.title }));
          return (
            <Reveal as="li" key={h.path} delay={(i % 2) * 80} className="relative svc-card svc-card-hover group flex flex-col p-5 sm:p-6">
              <HubThumb id={HUB_ID[h.path]} icon={h.icon} />
              <h3 className="h3 mt-6 text-ink"><Link href={h.path} className="after:absolute after:inset-0 relative">{h.menuTitle}</Link></h3>
              <p className="mt-2 text-sm text-muted">{h.outcome}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {labels.map((x) => (
                  <li key={x.label}>{x.href
                    ? <Link href={x.href} className="relative z-10 inline-flex rounded-pill border border-line-warm bg-white px-3 py-1.5 text-xs font-semibold text-ink hover:border-accent-ink">{x.label}</Link>
                    : <span className="inline-flex rounded-pill border border-line-warm bg-white px-3 py-1.5 text-xs font-semibold text-muted">{x.label}</span>}</li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-ink-dark">{L.more}<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></span>
            </Reveal>
          );
        })}
      </ul>
    </Sec>
  );
}

export function Industries({ tone, L }) {
  return (
    <Sec tone={tone} id="who" labelledby="who-title">
      <SectionHeader id="who-title" align="center" eyebrow={L.who} title="Built for" accent="local businesses." lead={L.whoLead} />
      <ul className="flex flex-wrap items-center justify-center gap-3">
        {HOME_INDUSTRIES.map((x) => <li key={x.slug} className="svc-card inline-flex items-center gap-2 !rounded-pill px-5 py-3 text-sm font-semibold text-ink"><Icon name={x.icon} className="h-4 w-4 text-accent-ink" />{x.name}</li>)}
      </ul>
    </Sec>
  );
}
