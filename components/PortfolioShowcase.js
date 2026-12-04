import Link from 'next/link';
import { PORTFOLIO_PROJECTS } from '@/lib/site';
import SectionHeading from '@/components/SectionHeading';

// Selected work, names only (owner-confirmed selection). The artwork is a neutral, abstract brand-colour composition, deliberately not a screenshot or logo:
// it implies no project work. When the owner supplies logos and project screenshots with permission, they replace the artwork tile by tile.
// No description, deliverable, technology, metric, result, testimonial or link exists for any project; these tiles are not links.
const ART = [
  'radial-gradient(120% 90% at 85% 10%, rgb(var(--accent) / .55), transparent 55%), linear-gradient(135deg, #0A0A0B, #26262A)',
  'radial-gradient(90% 120% at 10% 90%, rgb(var(--accent) / .45), transparent 55%), linear-gradient(160deg, #17171a, #0A0A0B)',
  'radial-gradient(80% 80% at 50% 0%, rgb(var(--accent) / .40), transparent 60%), linear-gradient(200deg, #26262A, #0A0A0B)',
  'radial-gradient(110% 100% at 100% 100%, rgb(var(--accent) / .5), transparent 55%), linear-gradient(120deg, #111113, #2c2c31)',
  'radial-gradient(90% 90% at 0% 0%, rgb(var(--accent) / .45), transparent 55%), linear-gradient(145deg, #0A0A0B, #202024)',
  'radial-gradient(100% 90% at 70% 100%, rgb(var(--accent) / .42), transparent 58%), linear-gradient(170deg, #1b1b1f, #0A0A0B)',
  'radial-gradient(90% 100% at 20% 20%, rgb(var(--accent) / .5), transparent 58%), linear-gradient(210deg, #0A0A0B, #2a2a2f)',
];

function Tile({ name, label, i }) {
  return (
    <li>
      <div className="ph-tile group aspect-[4/3] text-white shadow-soft" style={{ background: ART[i % ART.length] }}>
        <svg aria-hidden viewBox="0 0 200 200" className="pointer-events-none absolute -end-10 -top-10 h-56 w-56 text-white/[0.07] transition-transform duration-700 ease-expo group-hover:rotate-6 group-hover:scale-110" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="100" cy="100" r="96" /><circle cx="100" cy="100" r="70" /><circle cx="100" cy="100" r="44" /><path d="M4 100h192M100 4v192" />
        </svg>
        <span className="absolute start-3.5 top-3.5 font-display sm:start-5 sm:top-5 text-sm font-semibold tabular-nums text-white">{String(i + 1).padStart(2, '0')}</span>
        {label && <span className="absolute end-3.5 top-3.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur sm:end-5 sm:top-5">{label}</span>}
        <h3 className="absolute inset-x-3.5 bottom-3.5 text-balance font-display text-lg font-semibold leading-tight tracking-tight sm:inset-x-5 sm:bottom-5 sm:text-2xl lg:text-3xl">{name}</h3>
      </div>
    </li>
  );
}

// variant="page": the full portfolio page (heading comes from the page). variant="home": heading, link to the portfolio page.
export default function PortfolioShowcase({ variant = 'page' }) {
  const home = variant === 'home';
  return (
    <section className={home ? 'ph-section' : 'pb-8'} aria-labelledby={home ? 'work-title' : undefined}>
      <div className="container-px">
        {home && (
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="work-title" eyebrow="Selected work" title="Projects we have worked on" sub="A selection of our projects." />
            <Link href="/portfolio" className="btn-ghost">See all projects</Link>
          </div>
        )}
        {!home && <h2 className="sr-only">Selected projects</h2>}
        <ul className={`${home ? 'mt-12' : ''} grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4`}>
          {PORTFOLIO_PROJECTS.map((p, i) => <Tile key={p.name} name={p.name} label={p.label} i={i} />)}
          <li>
            <Link href="/free-audit" className="ph-tile group flex aspect-[4/3] flex-col justify-between bg-accent-ink p-3.5 text-white shadow-soft sm:p-5 transition-colors hover:bg-accent-ink-dark">
              <span className="font-display text-sm font-semibold text-white">Your project</span>
              <span className="font-display text-lg font-semibold leading-tight tracking-tight sm:text-2xl lg:text-3xl">Get a free website audit <span aria-hidden className="inline-block transition-transform duration-500 ease-expo group-hover:translate-x-1 rtl:rotate-180">→</span></span>
            </Link>
          </li>
        </ul>
        {!home && <p className="mt-10 text-center text-sm text-muted">Project details and case studies will be added here.</p>}
      </div>
    </section>
  );
}
