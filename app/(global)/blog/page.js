import Link from 'next/link';
import { WebPageSchema } from '@/components/Schema';
import BlogGrid from '@/components/BlogGrid';
import { Sec } from '@/components/service/Sections';
import { getAllPosts } from '@/lib/blog';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({ title: 'Blog | Website, SEO & Ads Guides | Pride Hire', description: 'Plain-English guides on websites, local SEO and ads for small businesses. Learn what works and how to get more enquiries, without the jargon.', path: '/blog', absoluteTitle: true });

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <WebPageSchema path="/blog" name="Blog" description="Articles for business owners from Pride Hire." type="CollectionPage" />
      <section className="svc-hero pb-14 pt-32 text-center lg:pb-16 lg:pt-44">
        <div className="container-site">
          <p className="eyebrow justify-center">Blog</p>
          <h1 className="svc-h1 mt-5 text-ink">
            <span className="line">Honest advice,{' '}</span>
            <span className="line accent">no jargon.</span>
          </h1>
          <p className="lead mx-auto mt-6 max-w-xl">Practical guides on websites, SEO and ads, written for business owners, not marketers.</p>
        </div>
      </section>

      <Sec tone="white" id="articles" labelledby="articles-title">
        <h2 id="articles-title" className="sr-only">Articles</h2>
        {posts.length === 0 ? (
          <div className="svc-card mx-auto max-w-xl p-10 text-center sm:p-14">
            <h3 className="h3 text-ink">First articles coming soon</h3>
            <p className="mt-3 text-pretty text-muted">We are writing honest, no-nonsense guides for business owners.</p>
            <Link href="/free-audit" className="btn-primary mt-7">Get a free audit meanwhile</Link>
          </div>
        ) : (
          <BlogGrid posts={posts} />
        )}
      </Sec>
    </>
  );
}
