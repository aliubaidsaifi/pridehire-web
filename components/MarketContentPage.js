import Link from 'next/link';
import '../app/sa-home.css';
import RichText from '@/components/RichText';
import { FaqSchema, WebPageSchema } from '@/components/Schema';
import { waLink } from '@/lib/markets';
import { CtaLink, WaLink } from '@/components/SaTracked';
import { SA_UI } from '@/lib/sa-ui';

// Generic Saudi content page in the "Premium Creative Technology Agency" look (about, blog index, SFDA guide, AI visibility). Same tokens and classes as the
// homepage and the service pages, scoped under .ph3. Nothing here adds copy: every claim-bearing string comes from the page's content/sa/<page>.json; the few
// interface labels come from lib/sa-ui.js. One component serves English and Arabic (direction comes from <html dir>).
//
// layout === 'guide' (long reference pages, e.g. the SFDA guide): the FIRST section is shown as a callout (for that guide, "what we could not verify"), with the
// visible "reviewed" line and a contents list that links every question. Every section has an anchor id (q-1 ...).
const Diamond = ({ color }) => <span className="dm" style={color ? { '--c': color } : undefined}><svg viewBox="0 0 24 24" aria-hidden><path d="M12 1.5L22.5 12 12 22.5 1.5 12z" /></svg></span>;
const Arr = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
const COLORS = ['var(--teal-deco)', 'var(--blue-deco)', 'var(--coral-deco)', 'var(--purple-deco)'];

export default function MarketContentPage({ view, locale = 'en', cards = null, audit = null, eyebrow = null }) {
  const ar = String(locale).startsWith('ar');
  const t = ar ? SA_UI.ar : SA_UI.en;
  const nf = new Intl.NumberFormat(ar ? 'ar-SA' : 'en', { minimumIntegerDigits: 2, useGrouping: false });
  const guide = view.layout === 'guide' && view.sections.length > 0;
  const [first, ...rest] = view.sections;
  const list = guide ? rest : view.sections;
  const offset = guide ? 2 : 1; // section number of list[0]
  const wa = waLink('sa');
  const allQuestions = view.sections.length > 0 && view.sections.every((s) => /[?؟]\s*$/.test(s.heading));
  const items = (cards && cards.items) || [];
  return (
    <div className="ph3" lang={ar ? 'ar-SA' : 'en-SA'}>
      <WebPageSchema path={view.path} name={view.h1} description={view.description} locale={locale} lastReviewed={view.reviewedDate || undefined} />
      {allQuestions && <FaqSchema faqs={view.sections.map((s) => ({ q: s.heading, a: s.answer }))} />}

      <section className="hero svc-hero"><div className="wrap">
        {eyebrow && <span className="label sa-enter"><Diamond />{eyebrow}</span>}
        <h1 className="h1 sa-enter" style={{ '--d': '60ms', maxWidth: '22ch', marginTop: eyebrow ? undefined : 8 }}>{view.h1}</h1>
        <p className="lead sa-enter" style={{ '--d': '120ms', maxWidth: '44rem' }}><RichText text={view.answer} linkClassName="ulink" /></p>
        <div className="cta-row sa-enter" style={{ '--d': '180ms' }}>
          {audit && <CtaLink className="btn btn-primary" href={audit.href} location="content">{audit.label}</CtaLink>}
          <CtaLink className="btn btn-ghost" href={view.cta.href} location="content">{view.cta.text}</CtaLink>
          <WaLink href={wa} label={t.wa} location="content" />
        </div>
      </div></section>

      {(guide || list.length > 0 || view.related) && (
        <section className="sec"><div className={`wrap ${guide || list.length > 3 ? 'svc' : ''}`}>
          {(guide || list.length > 3) && (
            <aside className="toc" aria-label={view.contentsTitle || t.onPage}>
              <p className="toc-h">{view.contentsTitle || t.onPage}</p>
              <ol>{view.sections.map((s, i) => <li key={s.heading}><a href={`#q-${i + 1}`}><span>{nf.format(i + 1)}</span>{s.heading}</a></li>)}</ol>
              {guide && view.reviewed && <p className="toc-note">{view.reviewed}</p>}
            </aside>
          )}
          <div className="qas">
            {guide && (
              <section id="q-1" className="qa callout">
                <span className="k" style={{ color: 'var(--coral-h)' }}>{nf.format(1)}</span>
                <h2 className="h3">{first.heading}</h2>
                <p><RichText text={first.answer} linkClassName="ulink" /></p>
              </section>
            )}
            {list.map((s, i) => (
              <section key={s.heading} id={`q-${i + offset}`} className="qa">
                <span className="k" style={{ color: 'var(--teal)' }}>{nf.format(i + offset)}</span>
                <h2 className="h3">{s.heading}</h2>
                <p><RichText text={s.answer} linkClassName="ulink" /></p>
              </section>
            ))}
            {view.related && <p className="qa-related"><RichText text={view.related} linkClassName="ulink" /></p>}
          </div>
        </div></section>
      )}

      {items.length > 0 && (
        <section className="sec paper"><div className="wrap">
          <div className="sh"><h2 className="h2">{cards.title || t.guides}</h2></div>
          <div className="panels">
            {items.map((k, i) => (
              <Link key={k.href} href={k.href} className="panel mini" style={{ '--c': COLORS[i % 4] }}>
                <div className="ph"><Diamond color={COLORS[i % 4]} /></div>
                <h3 className="h3">{k.label}</h3>
                {k.desc && <p className="pos">{k.desc}</p>}
                <span className="tlink">{t.open}<Arr /></span>
              </Link>
            ))}
          </div>
        </div></section>
      )}

      <section className="fin dark"><div className="wrap">
        <div><h2 className="h2">{view.cta.text}</h2></div>
        <div className="cta-row">
          {audit && <CtaLink className="btn btn-light" href={audit.href} location="content">{audit.label}</CtaLink>}
          <CtaLink className="btn btn-line" href={view.cta.href} location="content">{view.cta.text}</CtaLink>
          <WaLink href={wa} label={t.wa} location="content" />
        </div>
      </div></section>
    </div>
  );
}
