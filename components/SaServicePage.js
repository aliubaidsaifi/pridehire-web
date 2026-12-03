import Link from 'next/link';
import '../app/sa-home.css';
import RichText from '@/components/RichText';
import { BreadcrumbSchema, FaqSchema, SaServiceSchema, WebPageSchema } from '@/components/Schema';
import { waLink } from '@/lib/markets';
import { CtaLink, WaLink } from '@/components/SaTracked';
import { SA_UI } from '@/lib/sa-ui';

// Saudi service page and category hub, "Premium Creative Technology Agency" look (same tokens and classes as the homepage, scoped under .ph3).
// Every claim-bearing string comes from the page's own content/sa/<page>.json (and other Saudi pages' labels via `nav`). The only strings written here
// are neutral interface labels (breadcrumb "Home", "On this page", card headings): they carry no claim and are listed in the master tracker for the Arabic review.
// One component serves English and Arabic; direction comes from <html dir>. Sections are visible question-and-answer blocks, so FAQ markup is valid.
const UI = SA_UI;
const COLORS = { 1: ['var(--blue-deco)', 'var(--blue)'], 2: ['var(--teal-deco)', 'var(--teal)'], 3: ['var(--coral-deco)', 'var(--coral)'], 4: ['var(--purple-deco)', 'var(--purple)'] };
const Diamond = ({ color }) => <span className="dm" style={color ? { '--c': color } : undefined}><svg viewBox="0 0 24 24" aria-hidden><path d="M12 1.5L22.5 12 12 22.5 1.5 12z" /></svg></span>;
const HERO_IMG = { 1: '/services/website-development-sm.webp', 2: '/services/seo-sm.webp', 3: '/services/google-ads.webp', 4: '/services/graphic-design-sm.webp' }; // existing site images, decorative
const Arr = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

export default function SaServicePage({ view, locale = 'en-SA', nav, label: labelProp = null, iconId = null }) {
  const ar = String(locale).startsWith('ar');
  const t = ar ? UI.ar : UI.en;
  const nf = new Intl.NumberFormat(ar ? 'ar-SA' : 'en', { minimumIntegerDigits: 2, useGrouping: false });
  const cats = nav.categories || [];
  const cat = cats.find((c) => c.href === view.path || c.children.some((k) => k.href === view.path)) || null;
  const isHub = !!cat && cat.href === view.path;
  const me = cat ? cat.children.find((k) => k.href === view.path) : (nav.items || []).find((i) => i.href === view.path) || null;
  const label = labelProp || (isHub ? cat.label : me ? me.label : null);
  const [deco, ink] = cat ? COLORS[cat.n] : COLORS[3];
  const siblings = cat ? cat.children.filter((k) => k.href !== view.path) : [];
  const cards = isHub ? cat.children : siblings;
  const quote = nav.cta;
  const wa = waLink('sa');
  const faqs = view.sections.map((s) => ({ q: s.heading, a: s.answer }));
  const crumbs = [{ name: t.home, path: nav.homeHref }, ...(cat && !isHub ? [{ name: cat.label, path: cat.href }] : []), ...(label ? [{ name: label, path: view.path }] : [])];

  return (
    <div className="ph3" lang={ar ? 'ar-SA' : 'en-SA'}>
      <WebPageSchema path={view.path} name={view.h1} description={view.description} locale={locale} />
      {!isHub && label && iconId !== 'about' && <SaServiceSchema path={view.path} name={label} description={view.description} locale={locale} />}
      <BreadcrumbSchema items={crumbs} />
      <FaqSchema faqs={faqs} />

      <section className="hero svc-hero"><div className="wrap">
        <nav aria-label="Breadcrumb" className="crumbs sa-enter">
          <ol>{crumbs.map((c, i) => <li key={c.path}>{i < crumbs.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</li>)}</ol>
        </nav>
        {cat && <span className="label sa-enter" style={{ marginTop: 18, color: ink }}><Diamond color={deco} />{cat.label}</span>}
        <h1 className="h1 sa-enter" style={{ '--d': '60ms', maxWidth: '22ch' }}>{view.h1}</h1>
        <p className="lead sa-enter" style={{ '--d': '120ms', maxWidth: '44rem' }}><RichText text={view.answer} linkClassName="ulink" /></p>
        <div className="cta-row sa-enter" style={{ '--d': '180ms' }}>
          {quote && <CtaLink className="btn btn-primary" href={quote.href} location="service">{quote.label}</CtaLink>}
          <CtaLink className="btn btn-ghost" href={view.cta.href} location="service">{view.cta.text}</CtaLink>
          <WaLink href={wa} label={t.wa} location="service" />
        </div>
        {cat && HERO_IMG[cat.n] && <figure className="hero-visual sa-enter" style={{ '--d': '200ms', '--c': deco }} aria-hidden><img src={HERO_IMG[cat.n]} alt="" width="760" height="570" loading="lazy" decoding="async" /></figure>}
      </div></section>

      <section className="sec"><div className="wrap svc">
        <aside className="toc" aria-label={t.onPage}>
          <p className="toc-h">{t.onPage}</p>
          <ol>{view.sections.map((s, i) => <li key={s.heading}><a href={`#q-${i + 1}`}><span>{nf.format(i + 1)}</span>{s.heading}</a></li>)}</ol>
        </aside>
        <div className="qas">
          {view.sections.map((s, i) => (
            <section key={s.heading} id={`q-${i + 1}`} className="qa">
              <span className="k" style={{ color: ink }}>{nf.format(i + 1)}</span>
              <h2 className="h3">{s.heading}</h2>
              <p><RichText text={s.answer} linkClassName="ulink" /></p>
            </section>
          ))}
          {view.related && <p className="qa-related"><RichText text={view.related} linkClassName="ulink" /></p>}
        </div>
      </div></section>

      {cat && Array.isArray(t.steps) && (
        <section className="sec paper" aria-labelledby="how-title"><div className="wrap">
          <div className="sh"><h2 className="h2" id="how-title">{t.how}</h2></div>
          <ol className="steps">
            {t.steps.map(([h, d], i) => (
              <li key={h}><span className="k" style={{ color: ink }} aria-hidden>{nf.format(i + 1)}</span><h3 className="h3">{h}</h3><p className="ph-left">{d}</p></li>
            ))}
          </ol>
        </div></section>
      )}

      {cards.length > 0 && (
        <section className="sec paper"><div className="wrap">
          <div className="sh"><h2 className="h2">{isHub ? t.inCategory : t.moreIn}</h2></div>
          <div className="panels">
            {cards.map((k) => (
              <Link key={k.href} href={k.href} className="panel mini" style={{ '--c': deco }}>
                <div className="ph"><Diamond color={deco} /></div>
                <h3 className="h3">{k.label}</h3>
                {k.desc && <p className="pos">{k.desc}</p>}
                <span className="tlink">{t.read}<Arr /></span>
              </Link>
            ))}
          </div>
        </div></section>
      )}

      <section className="fin dark"><div className="wrap">
        <div><h2 className="h2">{label || view.h1}</h2></div>
        <div className="cta-row">
          {quote && <CtaLink className="btn btn-light" href={quote.href} location="service">{quote.label}</CtaLink>}
          <CtaLink className="btn btn-line" href={view.cta.href} location="service">{view.cta.text}</CtaLink>
          <WaLink href={wa} label={t.wa} location="service" />
        </div>
      </div></section>
    </div>
  );
}
