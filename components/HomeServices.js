'use client';

import { useState } from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import { toneBg } from '@/lib/tone';
import Icon from '@/components/Icons';

// Services: numbered accordion on the left, sticky card on the right that follows the open item (desktop only; on mobile the accordion stands alone).
// Every panel stays in the HTML (closed ones are `invisible`, so they are not focusable), so every service page link is always present for crawlers.
export default function HomeServices({ groups, tone, eyebrow = 'Services', title, accent, lead = 'Websites, design, ads and automation from one team. Open a service to see what is included.', learn = 'Learn more', serviceLabel = 'Service', warm = false }) {
  const [active, setActive] = useState(0);
  const g = groups[active];
  const small = tone === 'warm' ? 'text-accent-ink-dark' : 'text-accent-ink'; // small coral text needs the darker coral on the warm background (4.5:1)
  const pad = (n) => String(n).padStart(2, '0');
  return (
    <section id="services" className={`section ${toneBg(tone)}`} aria-labelledby="services-title">
      <div className="container-site">
        <SectionHeader id="services-title" eyebrow={eyebrow} title={title === undefined ? 'Everything you need' : title} accent={title === undefined ? 'to get more customers.' : accent} lead={lead} />
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="border-t border-line">
            {groups.map((s, i) => {
              const on = i === active;
              return (
                <div key={s.id} className="border-b border-line">
                  <h3>
                    <button type="button" onClick={() => setActive(i)} aria-expanded={on} aria-controls={`svc-panel-${s.id}`}
                      className="flex w-full items-center gap-4 py-6 text-start">
                      <span className={`font-display text-sm font-semibold tabular-nums ${on ? small : 'text-muted'}`}>{pad(i + 1)}</span>{' '}
                      <span className={`h3 flex-1 transition-colors duration-base ${on ? 'text-accent-ink' : 'text-ink'}`}>{s.title}</span>
                      <span className={`grid h-8 w-8 flex-none place-items-center rounded-pill border border-line transition-transform duration-base ${on ? 'rotate-45 bg-ink text-white' : 'text-ink'}`} aria-hidden>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4"><path d="M12 5v14M5 12h14" strokeLinecap="round" /></svg>
                      </span>
                    </button>
                  </h3>
                  <div id={`svc-panel-${s.id}`} role="region" aria-label={s.title} className={`grid transition-all duration-base ease-brand ${on ? 'grid-rows-[1fr] pb-6' : 'invisible grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <p className="max-w-xl text-muted">{s.text}</p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {s.chips.map((c) => (
                          <li key={c.label}>
                            {c.href
                              ? <Link href={c.href} className="inline-flex rounded-pill border border-line bg-paper px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent-ink hover:text-accent-ink">{c.label}</Link>
                              : <span className="inline-flex rounded-pill border border-line bg-paper px-4 py-2 text-xs font-semibold text-ink">{c.label}</span>}
                          </li>
                        ))}
                      </ul>
                      <Link href={s.href} className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold ${small} hover:text-accent-ink-dark`}>{s.learn || learn}<span className="sr-only">: {s.title}</span> <Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {warm ? (
            // India home: a warm card (cream, warm border) with the selected service's hero illustration, its title and three links. No dark block on the page.
            <div className="hidden lg:block">
              <div className="sticky top-32">
                <div className="rounded-lg border border-line-warm bg-paper p-8 shadow-soft">
                  <p className="eyebrow">{serviceLabel} {pad(active + 1)} / {pad(groups.length)}</p>
                  <div className="mt-6">{g.art}</div>
                  <p className="h3 mt-2 text-ink"><Link href={g.href} className="hover:text-accent-ink">{g.title}</Link></p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {(g.links || []).map((l) => (
                      <li key={l.href}><Link href={l.href} className="inline-flex rounded-pill border border-line-warm bg-white px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-accent-ink hover:text-accent-ink">{l.label}</Link></li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
          <div aria-hidden className="hidden lg:block">
            <div className="sticky top-32">
              <div className="service-card relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-lg bg-ink-900 p-8 text-ink-0">
                <p className="relative text-xs font-semibold uppercase tracking-wider text-ink-300">{serviceLabel} {pad(active + 1)} / {pad(groups.length)}</p>
                <div className="relative">
                  <span className="mb-6 grid h-20 w-20 place-items-center rounded-lg bg-accent text-ink-900"><Icon name={g.icon} className="h-10 w-10" /></span>
                  <p className="h2 text-ink-0">{g.title}</p>
                </div>
              </div>
            </div>
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
