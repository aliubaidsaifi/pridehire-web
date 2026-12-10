import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icons';
import SectionHeader from '@/components/SectionHeader';
import BlogCover from '@/components/BlogCover';
import { Sec } from '@/components/service/Sections';
import { BreadcrumbSchema } from '@/components/Schema';
import ShareLinks from '@/components/ShareLinks';
import { getAllPosts, getPost } from '@/lib/blog';
import { SERVICES } from '@/lib/site';
import { buildMetadata } from '@/lib/seo';
import { absoluteUrl } from '@/lib/markets';
import { getLastModified } from '@/lib/content-dates';

// Related-services box at the end of a post, by category (falls back to the free audit).
const RELATED = {
  SEO: { href: '/services/marketing/seo', title: 'SEO for local businesses', text: 'Local and on-page SEO that helps nearby customers find and choose your business.' },
  Websites: { href: '/services/web-development', title: 'Website design & development', text: 'Fast, mobile-first websites built to bring you enquiries.' },
};
const FALLBACK = { href: '/free-audit', title: 'A free website audit', text: 'We review your website and Google presence and send honest, practical recommendations.' };

const slugify = (t) => t.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const decode = (t) => t.replace(/&#39;|&#x27;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
// Adds ids to the h2 headings and returns the table of contents built from them.
function withToc(html) {
  const toc = [];
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, inner) => {
    let id = slugify(inner) || `section-${toc.length + 1}`;
    if (toc.some((x) => x.id === id)) id += `-${toc.length + 1}`;
    toc.push({ id, label: decode(inner.replace(/<[^>]+>/g, '')) });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.meta.title,
    description: post.meta.excerpt,
    path: `/blog/${slug}`,
    type: 'article',
    openGraph: { publishedTime: post.meta.date, images: [{ url: absoluteUrl(`/api/og/${slug}`), width: 1200, height: 630, alt: post.meta.title }] },
  });
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const all = getAllPosts();
  const related = all.filter((p) => p.slug !== slug).slice(0, 3);
  const { html, toc } = withToc(post.html);
  // Related service: the post's own `related` front-matter path (a service page), else by category, else the free audit.
  const svc = post.meta.related && SERVICES.find((x) => x.path === post.meta.related);
  const rel = svc ? { href: svc.path, title: svc.title, text: svc.outcome } : RELATED[post.meta.category] || FALLBACK;
  // FAQ: `faq: [{ q, a }]` in the front matter is shown after the article AND used for the FAQPage schema, so the two can never differ.
  const faq = Array.isArray(post.meta.faq) ? post.meta.faq.filter((x) => x && x.q && x.a) : [];
  if (faq.length) toc.push({ id: 'faq', label: 'Frequently asked questions' });

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.meta.title,
    description: post.meta.excerpt,
    datePublished: post.meta.date,
    dateModified: getLastModified(`/blog/${slug}`),
    author: { '@type': 'Organization', name: 'Pride Hire' },
    publisher: { '@type': 'Organization', name: 'Pride Hire' },
    mainEntityOfPage: absoluteUrl(`/blog/${slug}`),
  };

  const faqSchema = faq.length ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) } : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      <BreadcrumbSchema items={[{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: post.meta.title, path: `/blog/${slug}` }]} />

      <section className="svc-hero pb-12 pt-32 lg:pb-16 lg:pt-44">
        <div className="container-site">
          <div className="mx-auto max-w-[720px]">
            <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted">
              <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <li><Link href="/" className="hover:text-ink hover:underline">Home</Link></li>
                <li aria-hidden className="text-muted/50">/</li>
                <li><Link href="/blog" className="hover:text-ink hover:underline">Blog</Link></li>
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
              Pride Hire team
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
            <aside aria-label="Related service" className="svc-card mt-14 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Related service</p>
                <p className="mt-2 text-lg font-semibold text-ink">{rel.title}</p>
                <p className="mt-1 text-sm text-muted">{rel.text}</p>
              </div>
              <Link href={rel.href} className="btn-dark flex-none">Learn more<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
            </aside>
            <ShareLinks title={post.meta.title} slug={slug} />
          </article>
        </div>
      </Sec>

      {related.length > 0 && (
        <Sec tone="warm" id="related" labelledby="related-title">
          <SectionHeader id="related-title" title="Related" accent="articles." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="svc-card svc-card-hover group block p-6">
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
