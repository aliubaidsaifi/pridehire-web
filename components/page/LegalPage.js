import { Sec } from '@/components/service/Sections';

// Legal page (privacy, terms): header + a 720px reading column with the shared article typography. `sections` = [{ h, p: [...], list?: [...] }].
export default function LegalPage({ title, updated, sections, boxTitle, children }) {
  return (
    <>
      <section className="svc-hero pb-12 pt-32 lg:pb-14 lg:pt-44">
        <div className="container-site">
          <div className="mx-auto max-w-[720px]">
            <p className="eyebrow">Legal</p>
            <h1 className="h1 mt-5 text-ink">{title}</h1>
            <p className="mt-5 text-sm text-muted">Last updated: {updated}</p>
          </div>
        </div>
      </section>
      <Sec tone="white" id="legal">
        <div className="mx-auto max-w-[720px]">
          <div className="prose-ph">
            {sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((t) => <p key={t}>{t}</p>)}
                {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
              </section>
            ))}
          </div>
          <aside className="svc-card mt-12 p-6">
            <h2 className="text-lg font-semibold text-ink">{boxTitle}</h2>
            <p className="mt-2 text-pretty text-muted">{children}</p>
          </aside>
        </div>
      </Sec>
    </>
  );
}
