import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import { toneBg } from '@/lib/tone';
import Icon from '@/components/Icons';
import Reveal from '@/components/Reveal';
import { PORTFOLIO_PROJECTS, HOME_WORK_IMAGES } from '@/lib/site';

// Selected work: our three confirmed projects (names only; Modora Elan is labelled as our own brand). A card shows a screenshot when the owner has supplied one
// (HOME_WORK_IMAGES in lib/site.js); until then it shows neutral abstract artwork (no project work implied). Each card links to the portfolio page.
const ART = [
  'radial-gradient(120% 90% at 85% 10%, rgb(var(--accent) / .55), transparent 55%), linear-gradient(135deg, var(--ink-900), var(--ink-800))',
  'radial-gradient(90% 120% at 10% 90%, rgb(var(--accent) / .45), transparent 55%), linear-gradient(160deg, var(--ink-800), var(--ink-900))',
  'radial-gradient(80% 80% at 50% 0%, rgb(var(--accent) / .40), transparent 60%), linear-gradient(200deg, var(--ink-800), var(--ink-900))',
];

// `href` = where the cards and the "see all" button go (the India home links to /portfolio; the Saudi homes have no portfolio page yet, so they pass href={null} and the cards are plain).
// A card is a link when there is somewhere to go, otherwise a plain box.
const Wrap = ({ href, children }) => (href
  ? <Link href={href} className="card card-hover group block overflow-hidden">{children}</Link>
  : <div className="card block overflow-hidden">{children}</div>);

export default function HomeWork({ tone, href = '/portfolio', eyebrow = 'Selected work', title, accent, lead = 'A selection of our projects.', seeAll = 'See all projects', ownBrand, projects = PORTFOLIO_PROJECTS }) {
  return (
    <section className={`section ${toneBg(tone)}`} aria-labelledby="work-title">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-12">
          <SectionHeader id="work-title" eyebrow={eyebrow} title={title === undefined ? 'Projects we have' : title} accent={title === undefined ? 'worked on.' : accent} lead={lead} className="!mb-0" />
          {href && <Link href={href} className="btn-ghost">{seeAll}</Link>}
        </div>
        <ul className="grid gap-5 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.name} delay={i * 80}>
              <Wrap href={href}>
                <div className="relative aspect-[4/3] overflow-hidden" style={{ background: ART[i % ART.length] }}>
                  {HOME_WORK_IMAGES[p.name] && <img src={HOME_WORK_IMAGES[p.name]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
                  {p.label && <span className="absolute start-4 top-4 rounded-pill bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{ownBrand || p.label}</span>}
                </div>
                <div className="flex items-center justify-between gap-4 p-6">
                  <h3 className="h3 text-ink">{p.name}</h3>
                  {href && <span className="grid h-10 w-10 flex-none place-items-center rounded-pill border border-line text-ink transition-colors duration-base group-hover:border-accent-ink group-hover:text-accent-ink"><Icon name="arrowUp" className="h-4 w-4 rtl:-scale-x-100" /></span>}
                </div>
              </Wrap>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
