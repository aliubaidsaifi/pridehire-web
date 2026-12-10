import SectionHeader from '@/components/SectionHeader';
import TestimonialSlider from '@/components/TestimonialSlider';
import { toneBg } from '@/lib/tone';
import { shown } from '@/lib/testimonials';

// Home "Client words". Real testimonials only: the list lives in lib/testimonials.js and starts EMPTY. Nothing renders unless there are at least two entries with consent: true.
// No star ratings and no Review / AggregateRating schema (those need a verifiable source). 2 cards sit side by side; 3 or more become a slider with dots.
export const testimonialsReady = () => shown().length > 0;

function Quote({ t }) {
  return (
    <figure className="svc-card flex h-full flex-col p-8 sm:p-10">
      <span aria-hidden className="font-display text-7xl font-bold leading-[.7] text-accent">“</span>
      <blockquote className="mt-4 flex-1 text-pretty text-xl leading-relaxed text-ink">{t.quote}</blockquote>
      <figcaption className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-line-warm pt-6">
        <span>
          <span className="block font-semibold text-ink">{t.name}</span>
          <span className="block text-sm text-muted">{[t.role, t.business].filter(Boolean).join(', ')}</span>
        </span>
        {t.service && <span className="svc-pill">{t.service}</span>}
      </figcaption>
    </figure>
  );
}

export default function HomeTestimonials({ tone }) {
  const items = shown();
  if (!items.length) return null;
  return (
    <section id="testimonials" className={`section ${toneBg(tone)}`} aria-labelledby="testimonials-title">
      <div className="container-site">
        <SectionHeader id="testimonials-title" align="split" eyebrow="Client words" title={<>What our clients<br /></>} accent="say about us." />
        {items.length >= 3
          ? <TestimonialSlider>{items.map((t) => <Quote key={t.name + t.date} t={t} />)}</TestimonialSlider>
          : <ul className="grid gap-6 md:grid-cols-2">{items.map((t) => <li key={t.name + t.date}><Quote t={t} /></li>)}</ul>}
      </div>
    </section>
  );
}
