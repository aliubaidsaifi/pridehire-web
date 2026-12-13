import Link from 'next/link';
import { WebPageSchema } from '@/components/Schema';
import SectionHeader from '@/components/SectionHeader';
import PortfolioFilter from '@/components/page/PortfolioFilter';
import Icon from '@/components/Icons';
import { Sec } from '@/components/service/Sections';
import { PORTFOLIO_PROJECTS } from '@/lib/site';
import PORTFOLIO from '@/lib/portfolio';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({ title: 'Our Work | Websites & Design Projects | Pride Hire', description: 'See websites and brands built by Pride Hire, including Modora Élan, Heatlands Construction and The IT Guys. Start your own project with a free audit.', path: '/portfolio', absoluteTitle: true });

export default function PortfolioPage() {
  return (
    <>
      <WebPageSchema path="/portfolio" name="Portfolio" description="Projects built by Pride Hire." />
      <section className="svc-hero pb-16 pt-32 text-center lg:pb-20 lg:pt-44">
        <div className="container-site">
          <p className="eyebrow justify-center">Portfolio</p>
          <h1 className="svc-h1 mt-5 text-ink">
            <span className="line">Work we&apos;re{' '}</span>
            <span className="line accent">proud of.</span>
          </h1>
          <p className="lead mx-auto mt-6 max-w-xl">A selection of the websites and brands we have worked on.</p>
        </div>
      </section>

      <Sec tone="white" id="projects" labelledby="projects-title">
        <h2 id="projects-title" className="sr-only">Selected projects</h2>
        <PortfolioFilter projects={PORTFOLIO.featured(PORTFOLIO_PROJECTS.length)} />
      </Sec>

      <Sec tone="warm" id="your-project" labelledby="your-project-title">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader id="your-project-title" eyebrow="Your turn" title="Want your project" accent="here?" lead="Start with a free audit of your website and Google presence." className="!mb-0" />
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/free-audit" className="btn-primary">Get a free audit</Link>
            <Link href="/contact" className="btn-ghost">Talk to us<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
          </div>
        </div>
      </Sec>
    </>
  );
}
