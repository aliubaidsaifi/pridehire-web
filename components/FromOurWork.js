import { Sec } from '@/components/service/Sections';

// "From our work" callout: first-hand experience, rendered only when items exist (content/in/experience.js, content/sa/experience.js). Hidden otherwise.
export default function FromOurWork({ tone, items, heading = 'From our work' }) {
  if (!items || !items.length) return null;
  return (
    <Sec tone={tone} id="from-our-work" labelledby="from-our-work-title">
      <h2 id="from-our-work-title" className="h2">{heading}</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {items.map((i, n) => (
          <aside key={n} className="svc-card p-6">
            <h3 className="h3 text-ink">{i.title}</h3>
            <p className="mt-3 text-base text-muted">{i.body}</p>
            {i.source && <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted">{i.source}</p>}
          </aside>
        ))}
      </div>
    </Sec>
  );
}
