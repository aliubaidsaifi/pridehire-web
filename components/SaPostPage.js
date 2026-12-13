import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icons';
import SectionHeader from '@/components/SectionHeader';
import BlogCover from '@/components/BlogCover';
import FromOurWork from '@/components/FromOurWork';
import ShareLinks from '@/components/ShareLinks';
import { Sec } from '@/components/service/Sections';
import { BreadcrumbSchema, FaqSchema, WebPageSchema, founderPerson, FOUNDER } from '@/components/Schema';
import { saPost, saPosts, withToc } from '@/lib/sa-posts';
import { saNav } from '@/lib/sa-nav';
import { findSaPage, copyOf } from '@/lib/city-pages';
import { experienceFor } from '@/lib/experience';
import { absoluteUrl, CANONICAL_HOST } from '@/lib/markets';
import { buildMetadata } from '@/lib/seo';
import BL from '@/lib/blog-links';
import T from '@/lib/team';

// A Saudi English blog post (content/blog/<slug>.mdx with `market: sa`) in the India post design: breadcrumb, category + read time, H1, lead, author line, cover, contents, article,
// FAQ, optional "From our work" callout, related links (2 services + 1 city page), author box, related posts. English only.
export function saPostMetadata(slug) {
  const p = saPost(slug);
  if (!p) return {};
  return buildMetadata({ title: p.meta.title, description: p.meta.excerpt, path: `/sa/en/blog/${slug}`, market: 'sa', locale: 'en', type: 'article', openGraph: { publishedTime: p.meta.date } });
}

export default function SaPostPage({ slug }) {
  const post = saPost(slug);
  if (!post) notFound();
  const nav = saNav('en');
  const path = `/sa/en/blog/${slug}`;
  const { html, toc } = withToc(post.html);
  const faq = post.meta.faq;
  if (faq.length) toc.push({ id: 'faq', label: 'Frequently asked questions' });
  const cats = nav.categories || [];
  const label = new Map([...cats, ...cats.flatMap((c) => c.children), ...(nav.items || []), ...(nav.articles || []), ...(nav.pricing ? [nav.pricing] : [])].map((x) => [x.href, x.label]));
  const plan = BL.POST_LINKS[slug] || { services: [], city: null };
  const cityPage = plan.city ? findSaPage(plan.city.split('/')[3], plan.city.split('/')[4]) : null;
  const relLinks = [
    ...plan.services.map((href) => ({ href, title: label.get(href) || href, kind: 'Service' })),
    ...(cityPage ? [{ href: plan.city, title: copyOf(cityPage, 'en').title, kind: 'Near you' }] : []),
  ];
  const exp = experienceFor(path, 'sa', 'en');
  const founder = T.visibleMembers().find((m) => m.name === FOUNDER.name);
  const others = saPosts().filter((p) => p.slug !== slug).slice(0, 3);
  const blog = nav.blog;
  const schema = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.meta.title, description: post.meta.excerpt, datePublished: post.meta.date, inLanguage: 'en-SA',
    author: founderPerson(), publisher: { '@type': 'Organization', '@id': `${CANONICAL_HOST}/#organization`, name: 'Pride Hire' }, mainEntityOfPage: absoluteUrl(path),
  };
  const crumbs = [{ name: 'Home', path: '/sa/en' }, ...(blog ? [{ name: blog.label, path: blog.href }] : []), { name: post.meta.title, path }];

  return (
    <>
      <WebPageSchema crumbs={false} path={path} name={post.meta.title} description={post.meta.excerpt} locale="en-SA" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {faq.length > 0 && <FaqSchema faqs={faq} />}
      <BreadcrumbSchema items={crumbs} />

      <section className="svc-hero pb-12 pt-32 lg:pb-16 lg:pt-44">
        <div className="container-site">
          <div className="mx-auto max-w-[720px]">
            <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted">
              <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <li><Link href="/sa/en" className="hover:text-ink hover:underline">Home</Link></li>
                {blog && <><li aria-hidden className="text-muted/50">/</li><li><Link href={blog.href} className="hover:text-ink hover:underline">{blog.label}</Link></li></>}
                <li aria-hidden className="text-muted/50">/</li>
                <li aria-current="page" className="text-ink">{post.meta.category}</li>
              </ol>
            </nav>
            <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold uppercase tracking-wider">
              <span className="text-accent-ink-dark">{post.meta.category}</span>
              <span className="text-muted">{post.meta.dateLabel || post.meta.date}</span>
              <span className="text-muted">{post.meta.readTime}</span>
            </p>
            <h1 className="h1 mt-4 text-balance text-ink">{post.meta.title}</h1>
            {post.meta.excerpt && <p className="lead mt-6">{post.meta.excerpt}</p>}
            <p className="mt-6 flex items-center gap-3 text-sm font-semibold text-ink">
              <span className="icon-chip !h-9 !w-9 !rounded-pill"><Icon name="users" className="h-4 w-4" /></span>
              By {FOUNDER.name}, {FOUNDER.jobTitle}
            </p>
          </div>
        </div>
      </section>

      <Sec tone="white" id="article">
        <BlogCover category={post.meta.category} cover={post.meta.cover || slug} large className="mx-auto mb-12 aspect-[16/7] max-w-4xl rounded-lg" />
        <div className="mx-auto grid max-w-[1000px] gap-10 lg:grid-cols-[200px_minmax(0,720px)] lg:gap-14">
          {toc.length > 1 && (
            <nav aria-label="On this page" className="hidden lg:block">
              <div className="sticky top-[calc(var(--nav-h)+2rem)]">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink">On this page</p>
                <ul className="mt-4 space-y-3 border-s border-line-warm ps-4 text-sm">
                  {toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="text-muted transition-colors hover:text-ink">{t.label}</a></li>)}
                </ul>
              </div>
            </nav>
          )}
          <article className={toc.length > 1 ? '' : 'lg:col-start-2'}>
            <div className="prose-ph" dangerouslySetInnerHTML={{ __html: html }} />
            {faq.length > 0 && (
              <section aria-labelledby="faq" className="prose-ph">
                <h2 id="faq">Frequently asked questions</h2>
                {faq.map((x) => (<div key={x.q}><h3>{x.q}</h3><p>{x.a}</p></div>))}
              </section>
            )}
            {exp.length > 0 && <div className="mt-14"><FromOurWork items={exp} /></div>}
            {relLinks.length > 0 && (
              <aside aria-label="Related services and locations" className="svc-card mt-14 p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Related</p>
                <ul className="mt-4 divide-y divide-line-warm">
                  {relLinks.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="group flex items-center justify-between gap-4 py-4">
                        <span><span className="block text-xs font-semibold uppercase tracking-wider text-accent-ink-dark">{l.kind}</span><span className="mt-1 block text-lg font-semibold text-ink group-hover:text-accent-ink-dark">{l.title}</span></span>
                        <Icon name="arrow" className="h-4 w-4 flex-none" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
            <aside aria-label="About the author" className="mt-8 flex items-start gap-4 rounded-2xl border border-line-warm p-6">
              <span className="grid h-12 w-12 flex-none place-items-center rounded-pill bg-ink text-sm font-semibold text-white" aria-hidden>{T.initials(FOUNDER.name)}</span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Written by</p>
                <p className="mt-1 text-lg font-semibold text-ink">{FOUNDER.name}, {FOUNDER.jobTitle}</p>
                {founder && <p className="mt-1 text-sm text-muted">{founder.bio}</p>}
              </div>
            </aside>
            <ShareLinks title={post.meta.title} slug={slug} />
          </article>
        </div>
      </Sec>

      {others.length > 0 && (
        <Sec tone="warm" id="related" labelledby="related-title">
          <SectionHeader id="related-title" title="Related" accent="articles." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <Link key={p.slug} href={p.href} className="svc-card svc-card-hover group block p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent-ink-dark">{p.category}</span>
                <h3 className="h3 mt-3 text-ink group-hover:text-accent-ink-dark">{p.title}</h3>
                <p className="mt-3 text-xs text-muted">{p.dateLabel || p.date} · {p.readTime}</p>
              </Link>
            ))}
          </div>
        </Sec>
      )}
    </>
  );
}
