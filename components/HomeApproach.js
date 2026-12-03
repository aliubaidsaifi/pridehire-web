import Link from 'next/link';
import { SERVICES } from '@/lib/site';

// Home page section that replaces the former client-name strip and testimonial carousel (owner decision, 2026-12-02): only facts already on the site —
// the six services and their one-line outcomes, grouped by what a visitor wants. No client names, ratings, reviews, statistics or results.
const GROUPS = [
  { title: 'Get found on Google', slugs: ['seo', 'google-ads'] },
  { title: 'Get enquiries and sales', slugs: ['website-development', 'meta-ads'] },
  { title: 'Save time and look credible', slugs: ['business-automation', 'graphic-design'] },
];

export default function HomeApproach() {
  const by = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));
  return (
    <section className="border-y border-line bg-paper py-16 sm:py-20" aria-labelledby="approach-title">
      <div className="container-px">
        <span className="eyebrow">What we do</span>
        <h2 id="approach-title" className="mt-4 max-w-2xl text-balance font-display text-3xl font-semibold leading-tight tracking-tightest text-ink sm:text-5xl">
          Start with what your business needs
        </h2>
        <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted">
          Six services from one team. Choose the one closest to your goal, or combine them.
        </p>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {GROUPS.map((g) => (
            <div key={g.title} className="rounded-3xl border border-line bg-white p-7">
              <h3 className="font-display text-xl font-semibold tracking-tight text-ink">{g.title}</h3>
              <ul className="mt-5 space-y-5">
                {g.slugs.map((slug) => by[slug] && (
                  <li key={slug}>
                    <Link href={`/services/${slug}`} className="link-underline font-display text-base font-semibold text-ink">{by[slug].title}</Link>
                    <p className="ph-left mt-1 text-sm leading-relaxed text-muted">{by[slug].outcome}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Link href="/services" className="btn-ghost">See all services</Link>
        </div>
      </div>
    </section>
  );
}
