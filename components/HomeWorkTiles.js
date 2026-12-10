import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import ProjectGrid from '@/components/page/ProjectGrid';
import PORTFOLIO from '@/lib/portfolio';
import { toneBg } from '@/lib/tone';

// India home "Selected work": the SAME tiles as /portfolio (components/page/ProjectGrid.js): typographic cream / coral tiles, or the real screenshot in a browser frame when
// public/work/<slug>.webp exists. No dark gradient tiles. The Saudi homes keep components/HomeWork.js.
export default function HomeWorkTiles({ tone }) {
  return (
    <section className={`section ${toneBg(tone)}`} aria-labelledby="work-title">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-12">
          <SectionHeader id="work-title" eyebrow="Selected work" title="Projects we have" accent="worked on." lead="A selection of our projects." className="!mb-0" />
          <Link href="/portfolio" className="btn-ghost">See all projects</Link>
        </div>
        <ProjectGrid projects={PORTFOLIO.featured(6)} className="grid gap-5 md:grid-cols-3" />
      </div>
    </section>
  );
}
