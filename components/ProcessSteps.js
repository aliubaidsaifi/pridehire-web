import SectionHeader from '@/components/SectionHeader';
import { toneBg } from '@/lib/tone';
import { IconChip } from '@/components/Icons';
import Reveal from '@/components/Reveal';
import { HOME_PROCESS } from '@/lib/site';

// "How we work": six steps in a 3x2 grid (Listen, Plan, Design, Build, Launch, Grow). One line each, no timelines or promises.
export default function ProcessSteps({ tone, eyebrow = 'How we work', title, accent, lead = 'Six clear steps from the first conversation to growth.', steps = HOME_PROCESS, stepWord = 'Step', cols = 'lg:grid-cols-3' }) {
  return (
    <section className={`section ${toneBg(tone)}`} aria-labelledby="process-title">
      <div className="container-site">
        <SectionHeader id="process-title" eyebrow={eyebrow} title={title === undefined ? 'Our working' : title} accent={title === undefined ? 'process.' : accent} lead={lead} align="center" />
        <ol className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
          {steps.map((p, i) => (
            <Reveal as="li" key={p.step} delay={(i % 3) * 80} className="card card-hover p-6">
              <div className="flex items-center justify-between">
                <IconChip name={p.icon} />
                <span className="font-display text-sm font-semibold tabular-nums text-muted" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="h3 mt-6 text-ink"><span className="sr-only">{stepWord} {i + 1}: </span>{p.step}</h3>
              <p className="mt-2 text-sm text-muted">{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
