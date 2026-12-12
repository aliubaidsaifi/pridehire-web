import Link from 'next/link';
import { notFound } from 'next/navigation';
import SectionHeader from '@/components/SectionHeader';
import PortfolioFilter from '@/components/page/PortfolioFilter';
import Icon from '@/components/Icons';
import { Sec } from '@/components/service/Sections';
import { WebPageSchema } from '@/components/Schema';
import PORTFOLIO from '@/lib/portfolio';
import { copyFor } from '@/lib/sa-home-copy';
import { loadSa } from '@/lib/sa-pages';
import { splitAccent, projectLabels } from '@/lib/sa-text';
import PAGES from '@/content/sa/pages/index.js';

// Saudi /sa/en/portfolio and /sa/ar/portfolio: the same design as the India /portfolio (hero, filter chips + project cards, "your turn" band). The projects are the India projects except
// Delhi Dhamaka Sale (PORTFOLIO.forMarket('sa')); project NAMES stay English. In Arabic the category and service labels are DRAFT Arabic (lib/sa-home-copy.js).
export default function SaPortfolioPage({ lang = 'en' }) {
  const ctx = loadSa('portfolio', lang);
  if (!ctx) notFound();
  const { view } = ctx;
  const T = PAGES.portfolio[lang];
  const ar = lang === 'ar';
  const c = copyFor(lang);
  const [h1a, h1b] = splitAccent(view.h1, 2);
  const t = ar ? { ...projectLabels(c), all: T.all, filterAria: T.filterAria } : null;
  const projects = PORTFOLIO.featured(99, 'sa');
  const base = `/sa/${lang}`;
  return (
    <>
      <WebPageSchema path={view.path} name={view.h1} description={view.description} locale={ar ? 'ar-SA' : 'en-SA'} />
      <section className="svc-hero pb-16 pt-32 text-center lg:pb-20 lg:pt-44">
        <div className="container-site">
          <p className="eyebrow justify-center">{T.eyebrow}</p>
          <h1 className="svc-h1 mt-5 text-ink">
            <span className="line">{h1a}{' '}</span>
            <span className="line accent">{h1b}</span>
          </h1>
          <p className="lead mx-auto mt-6 max-w-xl">{view.answer}</p>
        </div>
      </section>

      <Sec tone="white" id="projects" labelledby="projects-title">
        <h2 id="projects-title" className="sr-only">{T.projectsTitle}</h2>
        <PortfolioFilter projects={projects} t={t} />
      </Sec>

      <Sec tone="warm" id="your-project" labelledby="your-project-title">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader id="your-project-title" eyebrow={T.yourTurn.eyebrow} title={T.yourTurn.title} accent={T.yourTurn.accent} lead={T.yourTurn.lead} className="!mb-0" />
          <div className="flex flex-wrap items-center gap-3">
            <Link href={view.cta.href} className="btn-primary">{view.cta.text}</Link>
            <Link href={`${base}/contact`} className="btn-ghost">{T.yourTurn.talk}<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
          </div>
        </div>
      </Sec>
    </>
  );
}
