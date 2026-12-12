import Link from 'next/link';
import { notFound } from 'next/navigation';
import SectionHeader from '@/components/SectionHeader';
import ProcessSteps from '@/components/ProcessSteps';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icons';
import HomeFaq from '@/components/HomeFaq';
import HomeLeadCta from '@/components/HomeLeadCta';
import { Sec } from '@/components/service/Sections';
import TeamSection from '@/components/TeamSection';
import TEAM from '@/lib/team';
import { CollageArt } from '@/components/page/PageArts';
import { WebPageSchema } from '@/components/Schema';
import { HOME_PROCESS } from '@/lib/site';
import { waLink } from '@/lib/markets';
import { copyFor } from '@/lib/sa-home-copy';
import { loadSa } from '@/lib/sa-pages';
import { saLeadCta } from '@/lib/sa-services';
import { splitAccent } from '@/lib/sa-text';
import PAGES from '@/content/sa/pages/index.js';
import SV from '@/content/sa/services/index.js';

// Saudi /sa/en/about and /sa/ar/about on the India About template: hero with art, story, team, values, process, "What we don't do", then the page's own FAQ and the coral CTA.
// The H1, the lead and the FAQ come from content/sa/about.json; the rest from content/sa/pages/index.js (English for the owner to approve, Arabic DRAFT). No in-person meeting, office or Saudi-team claims.
const Cross = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-3.5 w-3.5" aria-hidden><path d="M7 7l10 10M17 7L7 17" /></svg>;

export default function SaAboutPage({ lang = 'en' }) {
  const ctx = loadSa('about', lang);
  if (!ctx) notFound();
  const { view, nav } = ctx;
  const T = PAGES.about[lang];
  const ar = lang === 'ar';
  const c = copyFor(lang);
  const t = TEAM.visibleMembers().length > 0; // the team section (warm) shifts the white / warm rhythm of the sections after it
  const [a, b] = t ? ['white', 'warm'] : ['warm', 'white'];
  const [h1a, h1b] = splitAccent(view.h1, ar ? 4 : 5);
  const wa = waLink('sa');
  const base = `/sa/${lang}`;
  const steps = HOME_PROCESS.map((p, i) => ({ icon: p.icon, step: c[`step${i + 1}`], body: c[`step${i + 1}t`] }));
  const faqs = view.sections.map((s) => ({ q: s.heading, a: s.answer }));
  const lc = saLeadCta(lang, nav, view);
  const waLabel = SV.shared.L[lang].whatsapp;
  const portfolioHref = nav.portfolio ? nav.portfolio.href : `${base}/contact`;
  const auditHref = nav.cta ? nav.cta.href : view.cta.href;

  return (
    <>
      <WebPageSchema path={view.path} name={view.h1} description={view.description} type="AboutPage" locale={ar ? 'ar-SA' : 'en-SA'} />

      <section className="svc-hero pb-16 pt-32 lg:pb-24 lg:pt-44">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="eyebrow">{T.eyebrow}</p>
            <h1 className="svc-h1 wrap svc-h1-sm mt-5 text-ink">
              <span className="line">{h1a}{' '}</span>
              <span className="line accent">{h1b}</span>
            </h1>
            <p className="lead mt-6 max-w-xl">{view.answer}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href={auditHref} className="btn-dark">{T.primary}<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
              <Link href={portfolioHref} className="btn-ghost">{T.ghost}</Link>
            </div>
          </div>
          <CollageArt url="yourbusiness.sa" chip={ar ? 'فريق واحد' : 'One team'} />
        </div>
      </section>

      <Sec tone="white" id="story" labelledby="story-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:self-start">
            <SectionHeader id="story-title" eyebrow={T.story.eyebrow} title={T.story.title} accent={T.story.accent} className="!mb-0" />
          </div>
          <div className="space-y-6 text-lg text-muted">
            {T.story.paragraphs.map((p) => <p key={p} className="text-pretty">{p}</p>)}
          </div>
        </div>
      </Sec>

      <TeamSection tone="warm" t={ar ? T.team : { eyebrow: T.team.eyebrow, title: T.team.title, accent: T.team.accent, lead: T.team.lead, linkedin: T.team.linkedin, members: {} }} />

      <Sec tone={a} id="values" labelledby="values-title">
        <SectionHeader id="values-title" align="split" eyebrow={T.values.eyebrow} title={T.values.title} accent={T.values.accent} lead={T.values.lead} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {T.values.items.map(([title, body], i) => (
            <Reveal as="li" key={title} delay={(i % 4) * 80} className="svc-card svc-card-hover p-6">
              <span className="svc-numeral block text-h1" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-6 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm text-muted">{body}</p>
            </Reveal>
          ))}
        </ul>
      </Sec>

      <ProcessSteps tone={b} eyebrow={T.process.eyebrow} title={T.process.title} accent={T.process.accent} lead={T.process.lead} steps={steps} stepWord={T.process.stepWord} />

      <Sec tone={a} id="dont" labelledby="dont-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeader id="dont-title" eyebrow={T.dont.eyebrow} title={T.dont.title} accent={T.dont.accent} lead={T.dont.lead} className="!mb-0" />
          <ul className="divide-y divide-line-warm border-y border-line-warm">
            {T.dont.items.map((x) => (
              <li key={x} className="flex items-start gap-4 py-5">
                <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-pill bg-accent-soft text-accent-ink"><Cross /></span>
                <span className="text-base font-semibold text-ink">{x}</span>
              </li>
            ))}
          </ul>
        </div>
      </Sec>

      <HomeFaq tone={b} numbered faqs={faqs} whatsappHref={wa} labels={{ eyebrow: T.faq.eyebrow, title: T.faq.title, accent: T.faq.accent, lead: T.faq.lead, ask: T.faq.ask, wa: waLabel }} />
      <HomeLeadCta coral tone={a} services={(nav.categories || []).map((x) => x.label)} cta={lc.cta} form={lc.form} />
    </>
  );
}
