import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icons';
import SectionHeader from '@/components/SectionHeader';
import BlogCover from '@/components/BlogCover';
import RichText from '@/components/RichText';
import { Sec } from '@/components/service/Sections';
import { BreadcrumbSchema, FaqSchema, WebPageSchema } from '@/components/Schema';
import { CtaLink, WaLink } from '@/components/SaTracked';
import { absoluteUrl, waLink } from '@/lib/markets';
import { loadSa } from '@/lib/sa-pages';
import { readMinutes } from '@/lib/sa-text';
import PAGES from '@/content/sa/pages/index.js';

// Saudi article pages (/sa/{en,ar}/ai-visibility, /sa/{en,ar}/sfda-menu-labelling) in the India blog design: breadcrumb, category + read time, H1, lead, author line, branded
// cover, table of contents, reading typography (.prose-ph), related service, related articles. All claim text comes from content/sa/<id>.json; labels from content/sa/pages/index.js.
// layout === 'guide' (the SFDA guide): the FIRST section is a callout, with the visible "reviewed" line and the contents title.
export default function SaArticlePage({ id, lang = 'en' }) {
  const ctx = loadSa(id, lang);
  if (!ctx) notFound();
  const { view, nav } = ctx;
  const ar = lang === 'ar';
  const L = PAGES.articles[lang];
  const cat = L.cats[id] || L.blogEyebrow;
  const cover = L.covers[id] || '';
  const guide = view.layout === 'guide' && view.sections.length > 0;
  const nf = new Intl.NumberFormat(ar ? 'ar-SA-u-nu-latn' : 'en', { minimumIntegerDigits: 2, useGrouping: false });
  const mins = readMinutes(view);
  const wa = waLink('sa');
  const base = `/sa/${lang}`;
  const blog = nav.blog;
  const allQuestions = view.sections.length > 0 && view.sections.every((s) => /[?؟]\s*$/.test(s.heading));
  const others = nav.articles.filter((a) => a.id !== id);
  const toc = view.sections.map((s, i) => ({ id: `q-${i + 1}`, label: s.heading }));
  const author = { '@type': 'Person', name: 'Ubaid Saifi', jobTitle: 'Developer', worksFor: { '@type': 'Organization', name: 'Pride Hire' } };
  const article = { '@context': 'https://schema.org', '@type': 'Article', headline: view.h1, description: view.description, inLanguage: ar ? 'ar-SA' : 'en-SA', author, publisher: { '@type': 'Organization', name: 'Pride Hire' }, mainEntityOfPage: absoluteUrl(view.path) };

  return (
    <>
      <WebPageSchema crumbs={false} path={view.path} name={view.h1} description={view.description} locale={ar ? 'ar-SA' : 'en-SA'} lastReviewed={view.reviewedDate || undefined} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      {allQuestions && <FaqSchema faqs={view.sections.map((s) => ({ q: s.heading, a: s.answer }))} />}
      <BreadcrumbSchema items={[{ name: L.home, path: base }, ...(blog ? [{ name: blog.label, path: blog.href }] : []), { name: view.h1, path: view.path }]} />

      <section className="svc-hero pb-12 pt-32 lg:pb-16 lg:pt-44">
        <div className="container-site">
          <div className="mx-auto max-w-[720px]">
            <nav aria-label={L.breadcrumb} className="text-sm font-semibold text-muted">
              <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <li><Link href={base} className="hover:text-ink hover:underline">{L.home}</Link></li>
                {blog && <><li aria-hidden className="text-muted/50">/</li><li><Link href={blog.href} className="hover:text-ink hover:underline">{blog.label}</Link></li></>}
                <li aria-hidden className="text-muted/50">/</li>
                <li aria-current="page" className="text-ink">{cat}</li>
              </ol>
            </nav>
            <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold uppercase tracking-wider">
              <span className="text-accent-ink-dark">{cat}</span>
              <span className="text-muted">{mins} {L.readMin}</span>
              {guide && view.reviewed && <span className="text-muted">{view.reviewed}</span>}
            </p>
            <h1 className="h1 mt-4 text-balance text-ink">{view.h1}</h1>
            <p className="lead mt-6"><RichText text={view.answer} linkClassName="underline underline-offset-4" /></p>
            <p className="mt-6 flex items-center gap-3 text-sm font-semibold text-ink">
              <span className="icon-chip !h-9 !w-9 !rounded-pill"><Icon name="users" className="h-4 w-4" /></span>
              {L.author}
            </p>
          </div>
        </div>
      </section>

      <Sec tone="white" id="article">
        <BlogCover category={cat} cover={cover} large className="mx-auto mb-12 aspect-[16/7] max-w-4xl rounded-lg" />
        <div className="mx-auto grid max-w-[1000px] gap-10 lg:grid-cols-[200px_minmax(0,720px)] lg:gap-14">
          {toc.length > 1 && (
            <nav aria-label={view.contentsTitle || L.onPage} className="hidden lg:block">
              <div className="sticky top-[calc(var(--nav-h)+2rem)]">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink">{view.contentsTitle || L.onPage}</p>
                <ul className="mt-4 space-y-3 border-s border-line-warm ps-4 text-sm">
                  {toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="text-muted transition-colors hover:text-ink">{t.label}</a></li>)}
                </ul>
              </div>
            </nav>
          )}
          <article className={toc.length > 1 ? '' : 'lg:col-start-2'}>
            <div className="prose-ph">
              {view.sections.map((s, i) => (
                guide && i === 0 ? (
                  <aside key={s.heading} id={`q-${i + 1}`} className="svc-card my-8 border-s-4 border-accent p-6">
                    <h2 className="!mt-0">{s.heading}</h2>
                    <p className="!mb-0"><RichText text={s.answer} /></p>
                  </aside>
                ) : (
                  <section key={s.heading} id={`q-${i + 1}`} aria-labelledby={`q-${i + 1}-h`}>
                    <h2 id={`q-${i + 1}-h`}>{s.heading}</h2>
                    <p><RichText text={s.answer} /></p>
                  </section>
                )
              ))}
            </div>
            {view.related && (
              <aside aria-label={L.related} className="svc-card mt-14 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">{L.related}</p>
                <p className="mt-2 text-base text-ink"><RichText text={view.related} linkClassName="font-semibold underline underline-offset-4" /></p>
              </aside>
            )}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CtaLink className="btn-dark" href={view.cta.href} location="article">{view.cta.text}<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></CtaLink>
              <WaLink href={wa} label={L.wa} location="article" />
            </div>
          </article>
        </div>
      </Sec>

      {others.length > 0 && (
        <Sec tone="warm" id="related" labelledby="related-title">
          <SectionHeader id="related-title" title={ar ? 'مقالات' : 'Related'} accent={ar ? 'ذات صلة.' : 'articles.'} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <Link key={p.href} href={p.href} className="svc-card svc-card-hover group block p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent-ink-dark">{L.cats[p.id]}</span>
                <h3 className="h3 mt-3 text-ink group-hover:text-accent-ink-dark">{p.label}</h3>
                {p.desc && <p className="mt-3 text-sm text-muted">{p.desc}</p>}
              </Link>
            ))}
          </div>
        </Sec>
      )}
    </>
  );
}
