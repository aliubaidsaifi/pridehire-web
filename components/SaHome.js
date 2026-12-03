import Link from 'next/link';
import RichText from '@/components/RichText';
import SaReveal from '@/components/SaReveal';
import { WebPageSchema } from '@/components/Schema';
import { Arrow } from '@/components/SaParts';
import { waLink } from '@/lib/markets';

// Saudi homepage V2 (the hub, /sa/en). Pure presentation: EVERY visible string comes from the approved content file via homeView()
// (lib/market-pages.js + lib/home-fields.js); this file only adds structure, numbers (01-04), icons and link targets. Logical CSS
// properties throughout (ms/me/ps/pe/start/end, rtl: variants) so the Arabic version can reuse it unchanged.
//
// Sections: 1 hero  2 four category cards  3 four category blocks  4 trust  5 FAQ  6 closing CTA (the Saudi footer is rendered by the layout).
// The four categories share ONE card component and ONE block component, mapped over the same list, so they cannot differ in presentation.

const HERO_IMAGES = ['/services/website-development.webp', '/services/seo.webp', '/services/graphic-design.webp']; // tall + two landscape
const HERO_TINTS = ['to-brand-teal/15', 'to-brand-purple/15', 'to-brand-blue/20']; // subtle logo-palette treatment per photo

// Category icon tiles (inline SVG line icons, no image files). Each hue appears once, at the same strength.
const TILES = {
  1: { bg: 'from-brand-blue/20 to-brand-blue/5', ink: 'text-brand-blue-ink' },
  2: { bg: 'from-brand-teal/20 to-brand-teal/5', ink: 'text-brand-teal-ink' },
  3: { bg: 'from-brand-coral/20 to-brand-coral/5', ink: 'text-accent' },
  4: { bg: 'from-brand-purple/20 to-brand-purple/5', ink: 'text-brand-purple-ink' },
};
const CATEGORY_ICONS = {
  1: <><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 8.5h18" /><path d="M9.5 12.2L8 13.5l1.5 1.3M14.5 12.2l1.5 1.3-1.5 1.3" /></>,
  2: <><circle cx="10.5" cy="10.5" r="5.5" /><path d="M15 15l5 5" /><path d="M8 12l2-2.2 1.7 1.2L14 8.8" /></>,
  3: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><path d="M12 12l6-6M15 6h3v3" /></>,
  4: <><path d="M5 19l1.5-5L16 4.5a2.1 2.1 0 013 3L9.5 17 5 19z" /><path d="M14 6.5l3.5 3.5" /></>,
};
const TRUST_ICONS = [
  { box: 'bg-accent-soft text-accent', path: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></> },
  { box: 'bg-brand-teal/15 text-brand-teal-ink', path: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" /></> },
  { box: 'bg-brand-blue/15 text-brand-blue-ink', path: <><path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></> },
];
const WA_PATH = 'M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2s-.8.9-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5s-.7-1.6-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.2-.3-.2-.6-.4z M12 3.8a8.2 8.2 0 016.6 13l.2.3-.9 3.1-3.2-.8-.3.2A8.2 8.2 0 013.8 12 8.2 8.2 0 0112 3.8z';

const H2 = 'text-balance font-display text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.5rem] lg:text-[2.875rem]';
const SECTION = 'py-20 sm:py-24 lg:py-28';

function Icon({ children, className = 'h-6 w-6' }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>{children}</svg>;
}

function WhatsAppLink({ href, label, dark = false }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className={`relative inline-flex min-h-[52px] items-center gap-2.5 text-[0.9375rem] font-semibold after:absolute after:inset-x-0 after:bottom-3 after:h-px after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-expo hover:after:scale-x-100 ltr:after:origin-right ltr:hover:after:origin-left rtl:after:origin-left rtl:hover:after:origin-right ${dark ? 'text-white' : 'text-ink'}`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" className={`h-5 w-5 ${dark ? 'text-brand-teal' : 'text-brand-teal-ink'}`} aria-hidden><path d={WA_PATH} /></svg>
      {label}
    </a>
  );
}

// One card for every category: icon tile, number, title, positioning line, arrow. The card is a SUBGRID spanning four rows of the shared category grid,
// so the cards in a row automatically share one tile height, one title-block height (the tallest title in that row: no fixed minimum, so no empty
// space under one-line titles), one text height and one arrow row. The tile is a proportionate 160px band in the two-column range (sm to xl, with a
// smaller icon chip) and 4:3 on phones and in the four-column layout.
function CategoryCard({ c, nf, delay }) {
  const tile = TILES[c.n];
  return (
    <Link href={`#category-${c.n}`} data-sa-card data-sa-reveal data-sa-delay={delay}
      className="group mb-6 grid row-span-4 grid-rows-subgrid rounded-[1.75rem] border border-line bg-white p-3.5 pb-7 shadow-soft transition-all duration-500 ease-expo hover:-translate-y-1.5 hover:shadow-lift">
      <div className={`relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-gradient-to-br ${tile.bg} sm:aspect-auto sm:h-40 xl:aspect-[4/3] xl:h-auto`}>
        <div aria-hidden className="sa-tile-grid absolute inset-0" />
        <span className="absolute start-3 top-3 grid h-[30px] min-w-11 place-items-center rounded-full bg-white/90 px-3 text-[0.8125rem] font-bold tabular-nums tracking-[0.04em] text-ink">{nf.format(c.n)}</span>
        <div className="absolute inset-0 grid place-items-center">
          <span className={`grid h-24 w-24 place-items-center rounded-3xl bg-white/85 shadow-soft ring-1 ring-black/5 transition-transform duration-700 ease-expo group-hover:-translate-y-1.5 group-hover:scale-105 sm:h-20 sm:w-20 xl:h-24 xl:w-24 ${tile.ink}`}>
            <Icon className="h-11 w-11 sm:h-9 sm:w-9 xl:h-11 xl:w-11">{CATEGORY_ICONS[c.n]}</Icon>
          </span>
        </div>
      </div>
      <h3 className="px-3 pt-6 font-display text-[1.375rem] font-semibold leading-tight tracking-[-0.015em] text-ink transition-colors duration-300 group-hover:text-accent">{c.title}</h3>
      <p className="px-3 pt-2.5 !text-start text-[0.9375rem] leading-relaxed text-muted">{c.positioning}</p>
      <span className="flex px-3 pt-5">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-accent-soft text-accent transition-all duration-500 ease-expo group-hover:translate-x-1 group-hover:bg-accent group-hover:text-white rtl:group-hover:-translate-x-1"><Arrow className="h-[18px] w-[18px]" /></span>
      </span>
    </Link>
  );
}

// One block for every category: numeral + title + positioning + CTA on the start side, hairline item rows (and optional links) on the other.
function CategoryBlock({ c, nf, quote }) {
  return (
    <article id={`category-${c.n}`} data-sa-block
      className="grid scroll-mt-28 gap-8 py-14 first:pt-0 [&:not(:first-child)]:border-t [&:not(:first-child)]:border-line lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:py-[4.5rem]">
      <div data-sa-reveal className="lg:sticky lg:top-28 lg:self-start">
        <span aria-hidden className="block font-display text-[4.5rem] font-light leading-none tracking-[-0.04em] text-brand-coral tabular-nums">{nf.format(c.n)}</span>
        <h2 className="mt-3 text-balance font-display text-[1.875rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.25rem]">{c.title}</h2>
        <p className="mt-4 max-w-md !text-start text-[1.0625rem] leading-relaxed text-muted">{c.positioning}</p>
        <Link href={quote.href} className="btn-primary mt-7">{quote.text}</Link>
      </div>
      <div data-sa-reveal data-sa-delay="120">
        <ul className="border-t border-line">
          {c.items.map((it) => (
            <li key={it.name} className="group grid gap-1.5 border-b border-line py-5 transition-colors duration-300 hover:bg-paper sm:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] sm:gap-8 sm:px-2">
              <span className="text-base font-semibold leading-snug text-ink transition-colors duration-300 group-hover:text-accent">{it.name}</span>
              <span className="text-[0.9375rem] leading-relaxed text-muted">{it.desc}</span>
            </li>
          ))}
        </ul>
        {c.links.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {c.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group/l inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-accent transition-colors hover:text-accent-dark">
                  {l.label}<Arrow className="h-4 w-4 transition-transform duration-300 group-hover/l:translate-x-1 rtl:group-hover/l:-translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function SaHome({ view, locale = 'en-SA' }) {
  const ar = String(locale).startsWith('ar');
  const nf = new Intl.NumberFormat(ar ? 'ar-SA' : 'en', { minimumIntegerDigits: 2 });
  const enter = (ms) => ({ '--sa-delay': `${ms}ms` });
  const wa = waLink('sa');
  const { hero, cta, categories, trust, faq, closing } = view;
  return (
    <div className="sa-home">
      <WebPageSchema path={view.path} name={view.h1} description={view.description} locale={locale} />
      <SaReveal />

      {/* 1 HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-paper pt-28 sm:pt-36">
        <div aria-hidden className="bg-grid bg-grid-fade pointer-events-none absolute inset-x-0 top-0 h-[440px]" />
        <div aria-hidden className="pointer-events-none absolute -end-40 -top-32 h-[520px] w-[520px] rounded-full bg-brand-coral/15 blur-[120px]" />
        <div aria-hidden className="pointer-events-none absolute -start-40 bottom-0 h-[420px] w-[420px] rounded-full bg-brand-teal/10 blur-[120px]" />
        <div className="container-px relative grid items-center gap-12 pb-16 lg:grid-cols-2 lg:gap-12 lg:pb-24">
          <div>
            <h1 className={`sa-enter text-balance font-display text-[2.5rem] font-semibold text-ink sm:text-[3.25rem] lg:text-[3rem] xl:text-[3.6rem] ${ar ? 'leading-[1.3]' : 'leading-[1.05] tracking-[-0.035em]'}`}>{view.h1}</h1>
            <p className="sa-enter mt-6 max-w-xl text-pretty !text-start text-lg leading-[1.7] text-muted sm:!text-justify sm:text-[1.1875rem] lg:!text-start xl:!text-justify" style={enter(80)}><RichText text={hero.lead} /></p>
            <p className="sa-enter mt-4 max-w-xl border-s-2 border-brand-coral ps-4 !text-start text-[0.9375rem] font-medium leading-relaxed text-ink/90" style={enter(140)}>{hero.support}</p>
            <ul className="sa-enter mt-7 flex flex-wrap gap-2" style={enter(200)}>
              {hero.chips.map((chip) => (
                <li key={chip} className="inline-flex min-h-9 items-center gap-2 rounded-full border border-line bg-white/80 px-3.5 text-[0.8125rem] font-medium text-ink/85 backdrop-blur-sm">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-teal" />{chip}
                </li>
              ))}
            </ul>
            <div className="sa-enter mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4" style={enter(260)}>
              <Link href={cta.quote.href} className="btn-primary w-full sm:w-auto">{cta.quote.text}</Link>
              <Link href={cta.consult.href} className="btn-ghost w-full sm:w-auto">{cta.consult.text}</Link>
              <WhatsAppLink href={wa} label={cta.whatsapp.text} />
            </div>
          </div>
          <div className="sa-enter relative mx-auto grid w-full max-w-lg grid-cols-2 gap-4 lg:max-w-none" style={enter(180)}>
            {HERO_IMAGES.map((src, i) => (
              <div key={src} data-sa-hero-image className={`relative overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_40px_90px_-28px_rgba(23,23,27,0.3)] ${i === 0 ? 'row-span-2 aspect-[3/5]' : 'aspect-[4/3]'}`}>
                <img src={src} alt="" loading="eager" decoding="async" fetchPriority={i === 0 ? 'high' : 'auto'} className="absolute inset-0 h-full w-full object-cover object-center" />
                <div aria-hidden className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/0 ${HERO_TINTS[i]} mix-blend-multiply`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2 FOUR CATEGORY CARDS */}
      <section aria-labelledby="sa-categories-title" className={`border-y border-line bg-paper ${SECTION}`}>
        <div className="container-px">
          <div data-sa-reveal className="max-w-2xl">
            <h2 id="sa-categories-title" className={H2}>{categories.title}</h2>
            <p className="mt-4 !text-start text-[1.0625rem] leading-relaxed text-muted">{categories.intro}</p>
          </div>
          <div className="mt-14 -mb-6 grid gap-x-6 sm:grid-cols-2 xl:grid-cols-4">
            {categories.items.map((c, i) => <CategoryCard key={c.n} c={c} nf={nf} delay={i * 80} />)}
          </div>
        </div>
      </section>

      {/* 3 FOUR CATEGORY BLOCKS */}
      <section className={SECTION}>
        <div className="container-px">
          {categories.items.map((c) => <CategoryBlock key={c.n} c={c} nf={nf} quote={cta.quote} />)}
        </div>
      </section>

      {/* 4 TRUST AND LOCATION */}
      <section aria-labelledby="sa-trust-title" className={`border-y border-line bg-paper ${SECTION}`}>
        <div className="container-px">
          <h2 id="sa-trust-title" data-sa-reveal className={`max-w-3xl ${H2}`}>{trust.title}</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3 md:gap-6">
            {trust.points.map((p, i) => (
              <div key={p.title} data-sa-trust data-sa-reveal data-sa-delay={i * 80} className="flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-soft">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${TRUST_ICONS[i].box}`}><Icon className="h-6 w-6">{TRUST_ICONS[i].path}</Icon></span>
                <h3 className="mt-6 font-display text-xl font-semibold leading-snug tracking-[-0.015em] text-ink">{p.title}</h3>
                <p className="mt-3 !text-start text-[0.9375rem] leading-[1.7] text-muted">{p.text}</p>
              </div>
            ))}
          </div>
          <div data-sa-reveal className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href={cta.consult.href} className="btn-ghost w-full sm:w-auto">{cta.consult.text}</Link>
            {trust.link && <Link href={trust.link.href} className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-accent-dark transition-colors hover:text-ink">{trust.link.label}<Arrow className="h-4 w-4" /></Link>}
          </div>
        </div>
      </section>

      {/* 5 FAQ */}
      <section aria-labelledby="sa-faq-title" className={SECTION}>
        <div className="container-px">
          <div className="mx-auto max-w-4xl">
            <h2 id="sa-faq-title" data-sa-reveal className={H2}>{faq.title}</h2>
            <div data-sa-reveal className="mt-10 border-t border-line">
              {faq.items.map((q) => (
                <details key={q.n} open={q.n === 1} data-sa-faq className="group border-b border-line">
                  <summary className="grid cursor-pointer grid-cols-[2.5rem_1fr_2rem] items-center gap-2 rounded-lg py-6 text-[1.0625rem] font-semibold leading-snug text-ink transition-colors duration-300 hover:text-accent sm:text-lg">
                    <span className="text-[0.8125rem] font-bold tabular-nums text-accent">{nf.format(q.n)}</span>
                    <span>{q.heading}</span>
                    <span aria-hidden className="relative grid h-8 w-8 place-items-center rounded-full border border-line bg-white transition-colors duration-300 group-open:border-accent group-open:bg-accent">
                      <span className="absolute h-[1.5px] w-3 bg-ink group-open:bg-white" />
                      <span className="absolute h-3 w-[1.5px] bg-ink transition-transform duration-300 group-open:scale-y-0 group-open:bg-white" />
                    </span>
                  </summary>
                  <div className="pb-7 sm:ps-12 sm:pe-12">
                    <p className="text-pretty !text-start text-base leading-[1.75] text-muted sm:!text-justify"><RichText text={q.answer} /></p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6 CLOSING CTA */}
      <section aria-labelledby="sa-closing-title" className="pb-6 pt-2 sm:pb-16">
        <div className="container-px">
          <div data-sa-reveal className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-[#17171B] to-ink-soft px-7 py-20 text-center sm:px-12 sm:py-28">
            <div aria-hidden className="pointer-events-none absolute -top-32 start-1/4 h-72 w-[460px] rounded-full bg-brand-coral/25 blur-[120px]" />
            <div aria-hidden className="pointer-events-none absolute -bottom-32 end-1/4 h-72 w-[420px] rounded-full bg-brand-teal/20 blur-[120px]" />
            <h2 id="sa-closing-title" className={`relative mx-auto max-w-3xl text-balance font-display text-[2.25rem] font-semibold text-white sm:text-[3.25rem] ${ar ? 'leading-[1.3]' : 'leading-[1.05] tracking-[-0.035em]'}`}>{closing.title}</h2>
            <div className="relative mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
              <Link href={cta.quote.href} className="btn-primary">{cta.quote.text}</Link>
              <Link href={cta.consult.href} className="btn border border-white/30 text-white hover:border-white/70">{cta.consult.text}</Link>
              <WhatsAppLink href={wa} label={cta.whatsapp.text} dark />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
