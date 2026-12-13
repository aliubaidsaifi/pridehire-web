import { notFound } from 'next/navigation';
import BlogGrid from '@/components/BlogGrid';
import { Sec } from '@/components/service/Sections';
import { WebPageSchema } from '@/components/Schema';
import { loadSa } from '@/lib/sa-pages';
import { readMinutes, splitAccent } from '@/lib/sa-text';
import PAGES from '@/content/sa/pages/index.js';
import { saPosts } from '@/lib/sa-posts';

// Saudi blog index (/sa/{en,ar}/blog) in the India blog design: hero + category filter + featured card + grid. The posts are the Saudi articles that can render here.
export default function SaBlogIndex({ lang = 'en' }) {
  const ctx = loadSa('blog', lang);
  if (!ctx) notFound();
  const { view, nav } = ctx;
  const ar = lang === 'ar';
  const L = PAGES.articles[lang];
  const [h1a, h1b] = splitAccent(view.h1, ar ? 2 : 2);
  const posts = nav.articles.map((a) => {
    const x = loadSa(a.id, lang);
    return { slug: a.id, href: a.href, title: a.label, excerpt: a.desc, category: L.cats[a.id], cover: L.covers[a.id] || '', readTime: `${x ? readMinutes(x.view) : 5} ${L.readMin}` };
  });
  // English Saudi posts written as markdown (content/blog, `market: sa`) follow the JSON articles; they have no Arabic versions.
  if (!ar) for (const p of saPosts()) posts.push({ slug: p.slug, href: p.href, title: p.title, excerpt: p.excerpt, category: p.category, cover: p.cover || p.slug, readTime: p.readTime });
  const t = { all: L.allPosts, filterAria: L.filterAria, empty: L.noPosts, read: L.readArticle };

  return (
    <>
      <WebPageSchema path={view.path} name={view.h1} description={view.description} locale={ar ? 'ar-SA' : 'en-SA'} />
      <section className="svc-hero pb-14 pt-32 text-center lg:pb-16 lg:pt-44">
        <div className="container-site">
          <p className="eyebrow justify-center">{L.blogEyebrow}</p>
          <h1 className="svc-h1 mt-5 text-ink">
            <span className="line">{h1a}{' '}</span>
            <span className="line accent">{h1b}</span>
          </h1>
          <p className="lead mx-auto mt-6 max-w-xl">{view.answer}</p>
        </div>
      </section>
      <Sec tone="white" id="articles" labelledby="articles-title">
        <h2 id="articles-title" className="sr-only">{ar ? 'المقالات' : 'Articles'}</h2>
        <BlogGrid posts={posts} t={t} />
      </Sec>
    </>
  );
}
