import { PROCESS } from '@/lib/site';
import SectionHeading from '@/components/SectionHeading';

// "Our working process": the four existing steps (Audit, Plan, Build, Grow), same text already used on the New Zealand pages. No timelines or promises added.
export default function ProcessSteps() {
  return (
    <section className="ph-section-alt" aria-labelledby="process-title">
      <div className="container-px">
        <SectionHeading id="process-title" eyebrow="How we work" title="Our working process" />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <li key={p.step} className="rounded-3xl border border-line bg-white p-7 shadow-soft">
              <span className="ph-numeral font-display text-6xl font-semibold leading-none" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-ink">{p.step}</h3>
              <p className="ph-left mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
