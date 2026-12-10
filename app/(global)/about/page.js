import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import ProcessSteps from '@/components/ProcessSteps';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icons';
import { Sec } from '@/components/service/Sections';
import TeamSection from '@/components/TeamSection';
import TEAM from '@/lib/team';
import { CollageArt } from '@/components/page/PageArts';
import { WebPageSchema } from '@/components/Schema';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({ title: 'About Pride Hire | Web & Marketing Agency, India', description: 'Pride Hire is a small digital team in India building websites, design and marketing for local businesses, with honest advice and no lock-in contracts.', path: '/about', absoluteTitle: true });

const STORY = [
  'Pride Hire started in 2025. We had seen local businesses pay agencies for websites that looked good but brought no customers, then get locked into contracts they could not leave.',
  'So we built the opposite: a small team where you work directly with the people doing the work, with honest advice and a clear quote before anything starts.',
  'We are based in India and work remotely with businesses in India and Saudi Arabia, over WhatsApp, phone and email.',
];

const VALUES = [
  { title: 'Honest advice', body: 'We tell you what you need and what you do not, even when that means a smaller project.' },
  { title: 'Built to bring leads', body: 'Every page, ad and design is judged by one thing: does it help a customer call, message or book?' },
  { title: 'One team', body: 'You talk to the people doing the work. Design, build and marketing sit together, so nothing gets lost between agencies.' },
  { title: 'We stay after launch', body: 'Launch is the start. We keep improving, fixing and reporting, and you own everything we build.' },
];

const DONT = [
  'We do not publish made-up testimonials or ratings.',
  'We do not use lock-in contracts. You can stop whenever you want.',
  'We do not guarantee search rankings. Nobody honestly can.',
  'We do not hide fees. You get a clear quote before work starts.',
  'We do not keep your website, domain or accounts. Once invoices are paid, they are yours.',
];

const Cross = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-3.5 w-3.5" aria-hidden><path d="M7 7l10 10M17 7L7 17" /></svg>;

export default function CompanyPage() {
  const t = TEAM.visibleMembers().length > 0; // the team section (warm) shifts the white / warm rhythm of the sections after it
  const [a, b] = t ? ['white', 'warm'] : ['warm', 'white'];
  return (
    <>
      <WebPageSchema path="/about" name="About Pride Hire" description="Pride Hire is a small, honest digital team helping businesses grow with high-converting websites, SEO and Google Ads." type="AboutPage" />

      <section className="svc-hero pb-16 pt-32 lg:pb-24 lg:pt-44">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="eyebrow">About us</p>
            <h1 className="svc-h1 mt-5 text-ink">
              <span className="line">A small team that{' '}</span>
              <span className="line">builds for{' '}</span>
              <span className="line accent">growing businesses.</span>
            </h1>
            <p className="lead mt-6 max-w-xl">Websites, design and digital marketing for local businesses, with honest advice and a team that replies on WhatsApp.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/free-audit" className="btn-dark">Get a free audit<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
              <Link href="/portfolio" className="btn-ghost">See our work</Link>
            </div>
          </div>
          <CollageArt />
        </div>
      </section>

      <Sec tone="white" id="story" labelledby="story-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:self-start">
            <SectionHeader id="story-title" eyebrow="Our story" title="Why Pride Hire" accent="exists." className="!mb-0" />
          </div>
          <div className="space-y-6 text-lg text-muted">
            {STORY.map((t) => <p key={t} className="text-pretty">{t}</p>)}
          </div>
        </div>
      </Sec>

      <TeamSection tone="warm" />

      <Sec tone={a} id="values" labelledby="values-title">
        <SectionHeader id="values-title" align="split" eyebrow="What we believe" title="Four things" accent="we hold to." lead="The rules we work by, whatever the size of the project." />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal as="li" key={v.title} delay={(i % 4) * 80} className="svc-card svc-card-hover p-6">
              <span className="svc-numeral block text-h1" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-6 text-lg font-semibold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm text-muted">{v.body}</p>
            </Reveal>
          ))}
        </ul>
      </Sec>

      <ProcessSteps tone={b} />

      <Sec tone={a} id="dont" labelledby="dont-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeader id="dont-title" eyebrow="Our promises" title="What we" accent="don’t do." lead="The things that make agencies hard to trust, and that we leave out on purpose." className="!mb-0" />
          <ul className="divide-y divide-line-warm border-y border-line-warm">
            {DONT.map((t) => (
              <li key={t} className="flex items-start gap-4 py-5">
                <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-pill bg-accent-soft text-accent-ink"><Cross /></span>
                <span className="text-base font-semibold text-ink">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </Sec>
    </>
  );
}
