import Link from 'next/link';
import '../app/sa-home.css';
import { FaqSchema, WebPageSchema } from '@/components/Schema';
import { waLink } from '@/lib/markets';
import { CtaLink, WaLink } from '@/components/SaTracked';

// Saudi homepage v3: the approved "Premium Creative Technology Agency" concept (editorial grid, hairlines, numerals, charcoal bands, diamond marker).
// Pure presentation: EVERY visible string comes from the content file via homeView() (lib/market-pages.js + lib/home-fields.js). This file adds only
// structure, numerals and link targets. Section order: hero, fact bar, what we do, four category panels, use cases, why, FAQ, closing.
// There is deliberately NO process section (owner: excluded until the real workflow is confirmed). Same component for English and Arabic;
// direction comes from <html dir>, and app/sa-home.css carries the RTL adjustments. Styles are scoped under .ph3.

const COLORS = { 1: { deco: 'var(--blue-deco)', ink: 'var(--blue)' }, 2: { deco: 'var(--teal-deco)', ink: 'var(--teal)' }, 3: { deco: 'var(--coral-deco)', ink: 'var(--coral)' }, 4: { deco: 'var(--purple-deco)', ink: 'var(--purple)' } };
const HERO_IMAGES = ['/services/website-development.webp', '/services/seo.webp', '/services/graphic-design.webp'];
const HERO_SMALL = ['/services/website-development-sm.webp 400w', '/services/seo-sm.webp 600w', '/services/graphic-design-sm.webp 600w']; // smaller files for phones (srcset)
const HERO_W = [800, 1000, 1000];
const HERO_TILE_COLORS = ['var(--blue-deco)', 'var(--teal-deco)', 'var(--purple-deco)'];
const FACT_COLORS = ['var(--coral-deco)', 'var(--teal-deco)', 'var(--blue-deco)'];

const Diamond = ({ color }) => <span className="dm" style={color ? { '--c': color } : undefined}><svg viewBox="0 0 24 24" aria-hidden><path d="M12 1.5L22.5 12 12 22.5 1.5 12z" /></svg></span>;
const Arr = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
const Wa = ({ href, label }) => <WaLink href={href} label={label} location="home" />;

export default function SaHomeV3({ view, locale = 'en-SA' }) {
  const ar = String(locale).startsWith('ar');
  const nf = new Intl.NumberFormat(ar ? 'ar-SA' : 'en', { minimumIntegerDigits: 2, useGrouping: false });
  const wa = waLink('sa');
  const { hero, cta, what, categories, usecases, why, faq, closing } = view;
  const d = (ms) => ({ '--d': `${ms}ms` });
  const faqs = faq.items.map((q) => ({ q: q.heading, a: q.answer }));
  return (
    <div className="ph3" lang={ar ? 'ar-SA' : 'en-SA'}>
      <WebPageSchema path={view.path} name={view.h1} description={view.description} locale={locale} />
      <FaqSchema faqs={faqs} />

      {/* 1 HERO */}
      <section className="hero"><div className="wrap hero-grid">
        <div>
          <span className="label sa-enter"><Diamond />{hero.label}</span>
          <h1 className="h1 sa-enter" style={d(60)}>{view.h1}</h1>
          <p className="lead sa-enter" style={d(120)}>{hero.lead}</p>
          <div className="cta-row sa-enter" style={d(180)}>
            <CtaLink className="btn btn-primary" href={cta.quote.href} location="home">{cta.quote.text}</CtaLink>
            <CtaLink className="btn btn-ghost" href={cta.consult.href} location="home">{cta.consult.text}</CtaLink>
            <Wa href={wa} label={cta.whatsapp.text} />
          </div>
        </div>
        <div className="collage sa-enter" style={d(100)}>
          {HERO_IMAGES.map((src, i) => (
            <div key={src} className={`tile${i === 0 ? ' tall' : ''}`} style={{ '--c': HERO_TILE_COLORS[i] }}>
              <img src={src} srcSet={`${HERO_SMALL[i]}, ${src} ${HERO_W[i]}w`} sizes="(min-width: 1024px) 40vw, 45vw" alt="" width={i === 0 ? 800 : 1000} height={i === 0 ? 1200 : 667} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" fetchPriority={i === 0 ? 'high' : 'auto'} />
              <b>{hero.tiles[i]}</b>
            </div>
          ))}
        </div>
      </div></section>

      {/* 2 FACT BAR */}
      <section className="facts" aria-label={ar ? 'كيف نعمل' : 'How we deliver'}><div className="wrap"><ul>
        {hero.chips.map((c, i) => <li key={c}><Diamond color={FACT_COLORS[i]} />{c}</li>)}
      </ul></div></section>

      {/* 3 WHAT WE DO + FOUR SITUATIONS */}
      <section className="sec"><div className="wrap vp">
        <div>
          <span className="label">{what.label}</span>
          <h2 className="h2">{what.title}</h2>
          <p className="body">{what.body}</p>
        </div>
        <div className="probs">
          {what.problems.map((q, i) => (
            <a key={q} className="prob" href={`#svc-${i + 1}`} style={{ '--c': COLORS[i + 1].ink }}>
              <span className="q">{q}</span>
              <span className="to">{categories.items[i].title}<Arr /></span>
            </a>
          ))}
        </div>
      </div></section>

      {/* 4 FOUR CATEGORY PANELS: one panel component, mapped over the same list, so the four cannot differ in presentation */}
      <section className="sec paper" id="services"><div className="wrap">
        <div className="sh"><h2 className="h2">{categories.title}</h2><p>{categories.intro}</p></div>
        <div className="panels">
          {categories.items.map((c) => (
            <article key={c.n} className="panel" id={`svc-${c.n}`} style={{ '--c': COLORS[c.n].deco }}>
              <div className="ph"><span className="no" style={{ color: COLORS[c.n].ink }}>{nf.format(c.n)}</span><Diamond color={COLORS[c.n].deco} /></div>
              <h3 className="h3">{c.title}</h3>
              <p className="pos">{c.positioning}</p>
              <ul className="items">{c.items.map((it) => <li key={it.name}><b>{it.name}</b><span>{it.desc}</span></li>)}</ul>
              <div className="pf">
                <Link className="tlink" href={cta.quote.href}>{cta.quote.text}<Arr /></Link>
                {c.links.map((l) => <Link key={l.href} className="sub" href={l.href}>{l.label}</Link>)}
              </div>
            </article>
          ))}
        </div>
      </div></section>

      {/* 5 USE CASES */}
      <section className="sec"><div className="wrap">
        <span className="label">{usecases.label}</span>
        <h2 className="h2" style={{ marginTop: 14 }}>{usecases.title}</h2>
        <p className="lead" style={{ marginTop: 12, maxWidth: '40rem' }}>{usecases.intro}</p>
        <div className="ind">
          {usecases.items.map((u) => (
            <div key={u.title} className="ir">
              <h3>{u.title}</h3>
              <p>{u.text}</p>
              <p className="tags">{u.tags.map((t, i) => <span key={t}>{i > 0 && <i>·</i>}{t}</span>)}</p>
            </div>
          ))}
        </div>
      </div></section>

      {/* 6 WHY PRIDE HIRE */}
      <section className="sec dark"><div className="wrap why">
        <div>
          <span className="label" style={{ color: 'var(--teal-deco)' }}>{why.label}</span>
          <h2 className="h2" style={{ marginTop: 14 }}>{why.title}</h2>
          <p className="lead">{why.lead}</p>
        </div>
        <div className="rs">
          {why.items.map((r, i) => <div key={r.title}><Diamond color={FACT_COLORS[i % 3]} /><h3 className="h3">{r.title}</h3><p>{r.text}</p></div>)}
        </div>
      </div></section>

      {/* 7 FAQ (visible Q&A, so FAQ markup is allowed) */}
      <section className="sec"><div className="wrap faq">
        <div className="side">
          <span className="label">{faq.label}</span>
          <h2 className="h2" style={{ marginTop: 14 }}>{faq.title}</h2>
          <p>{faq.side}</p>
          <div className="cta-row"><CtaLink className="btn btn-primary" href={cta.quote.href} location="home">{cta.quote.text}</CtaLink><Wa href={wa} label={cta.whatsapp.text} /></div>
        </div>
        <div className="fl">
          {faq.items.map((q) => (
            <details key={q.n} open={q.n === 1}>
              <summary><span className="k">{nf.format(q.n)}</span><span>{q.heading}</span><span className="pm" aria-hidden /></summary>
              <div className="ans"><p>{q.answer}</p></div>
            </details>
          ))}
        </div>
      </div></section>

      {/* 8 CLOSING */}
      <section className="fin dark"><div className="wrap">
        <div><h2 className="h2">{closing.title}</h2><p className="sub">{closing.sub}</p></div>
        <div className="cta-row">
          <CtaLink className="btn btn-light" href={cta.quote.href} location="home">{cta.quote.text}</CtaLink>
          <CtaLink className="btn btn-line" href={cta.consult.href} location="home">{cta.consult.text}</CtaLink>
          <Wa href={wa} label={cta.whatsapp.text} />
        </div>
      </div></section>
    </div>
  );
}
