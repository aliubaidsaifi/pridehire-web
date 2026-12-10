import Link from 'next/link';
import FreeAuditClient from '@/components/FreeAuditClient';
import SectionHeader from '@/components/SectionHeader';
import NextSteps from '@/components/page/NextSteps';
import HomeFaq from '@/components/HomeFaq';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icons';
import { Sec } from '@/components/service/Sections';
import { AuditArt } from '@/components/page/PageArts';
import { WebPageSchema } from '@/components/Schema';
import { buildMetadata } from '@/lib/seo';
import BRAND from '@/lib/brand';

const TITLE = 'Free Website Audit | SEO & Google Presence Check | Pride Hire';
const DESCRIPTION = `Get a free audit of your website and Google presence from Pride Hire. We check speed, mobile, SEO and enquiry flow, and send honest advice ${BRAND.auditWithin}.`;

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: '/free-audit', absoluteTitle: true });

const CHECKS = [
  { icon: 'launch', title: 'Speed', body: 'How quickly your pages load on a phone, and what slows them down.' },
  { icon: 'build', title: 'Mobile', body: 'Whether your site is easy to read, tap and use on a small screen.' },
  { icon: 'pin', title: 'Google listing', body: 'Whether your Google Business Profile is complete and matches your website.' },
  { icon: 'search', title: 'SEO basics', body: 'Titles, headings and structure that help search engines understand you.' },
  { icon: 'chat', title: 'Enquiry flow', body: 'How easy it is for a visitor to call, message or fill in a form.' },
  { icon: 'chart', title: 'Tracking', body: 'Whether you can see which pages and campaigns bring enquiries.' },
];

const STEPS = [
  { step: 'You send your details', body: 'The short form below: your website, your business and what you want to improve.' },
  { step: 'We review', body: 'We check your site, your Google presence and your competitors.' },
  { step: 'You get the audit', body: `Honest, practical recommendations by email ${BRAND.auditWithin}.` },
];

const FAQS = [
  { q: 'Is the audit really free?', a: 'Yes. There is no cost and no obligation. If you do not need us, we will say so.' },
  { q: 'What do I need to send?', a: 'Your name and email. A website address and your Google Maps link help us do a better job, but they are optional.' },
  { q: 'Who sees my details?', a: 'Our team. We do not sell or share your details, and we do not send marketing emails you did not ask for.' },
  { q: 'What if I do not have a website yet?', a: 'Tell us on the form. We will review your Google presence and your competitors and suggest where to start.' },
];

export default function FreeAuditPage() {
  return (
    <>
      <WebPageSchema path="/free-audit" name={TITLE} description={DESCRIPTION} />

      <section className="svc-hero pb-16 pt-32 lg:pb-24 lg:pt-44">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="eyebrow">Free · No obligation</p>
            <h1 className="svc-h1 mt-5 text-ink">
              <span className="line">Get a free{' '}</span>
              <span className="line">website audit{' '}</span>
              <span className="line accent">in {BRAND.auditHours} hours.</span>
            </h1>
            <p className="lead mt-6 max-w-xl">Tell us about your business. We will review your website and Google presence and send honest, practical recommendations.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="#audit-form" className="btn-dark">Request my audit<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
              <Link href="/contact" className="btn-ghost">Talk to us first</Link>
            </div>
          </div>
          <AuditArt />
        </div>
      </section>

      <Sec tone="white" id="checks" labelledby="checks-title">
        <SectionHeader id="checks-title" align="center" eyebrow="What you get" title="Six things" accent="we check for you." lead="A plain-English report on what is working and what to fix first." />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CHECKS.map((c, i) => (
            <Reveal as="li" key={c.title} delay={(i % 3) * 80} className="svc-card svc-card-hover p-6">
              <span className="icon-chip"><Icon name={c.icon} className="h-5 w-5" /></span>
              <h3 className="mt-5 text-lg font-semibold text-ink">{c.title}</h3>
              <p className="mt-2 text-sm text-muted">{c.body}</p>
            </Reveal>
          ))}
        </ul>
      </Sec>

      <FreeAuditClient />

      <NextSteps tone="white" eyebrow="How it works" title="From request" accent="to report." lead="What happens after you send the form." steps={STEPS} />
      <HomeFaq tone="warm" numbered faqs={FAQS} labels={{ eyebrow: 'FAQ', title: 'About the', accent: 'audit.', lead: 'Short answers to what people ask before they request one.', ask: 'Still have questions?', wa: 'WhatsApp us' }} />
    </>
  );
}
