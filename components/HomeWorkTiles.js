import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import ProjectGrid from '@/components/page/ProjectGrid';
import PORTFOLIO from '@/lib/portfolio';
import { toneBg } from '@/lib/tone';

// India home "Selected work": the SAME tiles as /portfolio (components/page/ProjectGrid.js): typographic cream / coral tiles, or the real screenshot in a browser frame when
// public/work/<slug>.webp exists. No dark gradient tiles. The Saudi homes use it too: market="sa" drops the ads-only project, and href={null} hides the link until the Saudi portfolio exists.
export default function HomeWorkTiles({ tone, market = 'global', eyebrow = 'Selected work', title = 'Projects we have', accent = 'worked on.', lead = 'A selection of our projects.', href = '/portfolio', linkLabel = 'See all projects', t = null }) {
  return (
    <section className={`section ${toneBg(tone)}`} aria-labelledby="work-title">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-12">
          <SectionHeader id="work-title" eyebrow={eyebrow} title={title} accent={accent} lead={lead} className="!mb-0" />
          {href && <Link href={href} className="btn-ghost">{linkLabel}</Link>}
        </div>
        <ProjectGrid projects={PORTFOLIO.featured(6, market)} className="grid gap-5 md:grid-cols-3" t={t} />
      </div>
    </section>
  );
}
