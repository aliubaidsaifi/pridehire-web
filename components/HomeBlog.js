import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import BlogCover from '@/components/BlogCover';
import Icon from '@/components/Icons';
import { toneBg } from '@/lib/tone';

// Home "Latest guides", COMPACT (whole section about 330px tall at 1440): three horizontal cards, each with the post's topic illustration (120px wide, on the start side), the category,
// the title (two lines at most) and the read time. 3 posts: three columns. Exactly 2: two columns. Fewer than 2: the section is not rendered (see homeBlogPosts).
// Below 1024px the cards are one horizontal scroll row (snap), not a tall stack.
export const homeBlogPosts = (all = []) => (all.length >= 2 ? all.slice(0, 3) : []);

function PostCard({ p }) {
  return (
    <Link href={`/blog/${p.slug}`} className="svc-card svc-card-hover group flex h-full min-h-[7.5rem] items-stretch overflow-hidden">
      <BlogCover category={p.category} cover={p.cover || p.slug} chip={false} className="w-[120px] flex-none self-stretch !rounded-none !border-0" />
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5 p-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-accent-ink-dark">{p.category}</span>
        <h3 className="line-clamp-2 text-base font-bold leading-snug tracking-tight text-ink group-hover:text-accent-ink-dark">{p.title}</h3>
        <span className="text-xs font-semibold text-muted">{p.readTime}</span>
      </div>
    </Link>
  );
}

export default function HomeBlog({ tone, posts = [] }) {
  const list = homeBlogPosts(posts);
  if (!list.length) return null;
  return (
    <section id="guides" className={`${toneBg(tone)} py-12 lg:py-14`} aria-labelledby="guides-title">
      <div className="container-site">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <SectionHeader id="guides-title" eyebrow="Insights" title="Guides for" accent="growing businesses." className="!mb-0" />
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-accent-ink-dark hover:text-accent-ink">All articles<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
        </div>
        <ul className={`-mx-5 flex scroll-px-5 snap-x snap-mandatory sm:scroll-px-8 lg:scroll-px-0 gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:overflow-visible lg:px-0 lg:pb-0 ${list.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'}`}>
          {list.map((p) => <li key={p.slug} className="w-[84%] flex-none snap-start sm:w-[24rem] lg:w-auto"><PostCard p={p} /></li>)}
        </ul>
      </div>
    </section>
  );
}
