import Reveal from '@/components/Reveal';

// One project card (India /portfolio and home "Selected work"). With a screenshot: browser frame + category chip + name + services + "Visit site ↗" (only when liveUrl is set).
// Without one: the typographic tile (no fake screenshot). Data comes from lib/portfolio.js; nothing here invents a description, result or link.
const TILES = ['svc-cta text-ink', 'bg-paper text-ink border border-line-warm', 'bg-accent-soft text-ink border border-line-warm'];
const host = (u) => { try { return new URL(u).host.replace(/^www\./, ''); } catch { return ''; } };

function Visit({ p, t }) {
  if (!p.liveUrl) return null;
  return <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={t ? t.visitAria.replace('{name}', p.name) : `Visit ${p.name} website (opens in a new tab)`} className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-accent-ink-dark hover:underline">{t ? t.visit : 'Visit site'} <span aria-hidden>{t ? '↖' : '↗'}</span></a>;
}

// An image named *-ad.webp is an AD CREATIVE (work for a client whose website we did not build): shown as a plain picture, with no browser frame and no website claim.
// `t` (optional) = translated labels for the Arabic pages: { categories, services, visit, visitAria }. Project NAMES are brand names and always stay as written.
export default function ProjectCard({ p, i = 0, t = null }) {
  const cat = (c) => (t && t.categories && t.categories[c]) || c;
  const svc = (l) => (t && t.services ? l.map((x) => t.services[x] || x) : l);
  const isAd = /-ad\.webp$/.test(p.image || '');
  return (
    <Reveal as="li" delay={(i % 3) * 80}>
      {p.image ? (
        <div className="svc-card svc-card-hover flex h-full flex-col overflow-hidden">
          {!isAd && <div className="flex items-center gap-3 border-b border-line-warm bg-ink-100 px-4 py-3">
            <span className="flex gap-1.5"><i className="block h-2.5 w-2.5 rounded-pill bg-accent" /><i className="block h-2.5 w-2.5 rounded-pill bg-ink-300" /><i className="block h-2.5 w-2.5 rounded-pill bg-ink-200" /></span>
            {p.liveUrl && <span className="min-w-0 flex-1 truncate rounded-pill bg-white px-3 py-0.5 text-xs text-muted" dir="ltr">{host(p.liveUrl)}</span>}
          </div>}
          {isAd
            ? <img src={p.image} alt={`${p.name} Meta ad creative`} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
            : <img src={p.image} alt={`${p.name} website`} width="1440" height="900" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />}
          <div className="flex flex-1 flex-col gap-2 p-6">
            {p.category ? <span className="svc-pill self-start">{cat(p.category)}</span> : null}
            <h3 className="text-h3 font-bold leading-tight tracking-tight text-ink">{p.name}</h3>
            {p.services && p.services.length > 0 && <p className="text-sm text-muted">{svc(p.services).join(' · ')}{p.year ? ` · ${p.year}` : ''}</p>}
            {p.oneLiner ? <p className="text-sm text-muted">{p.oneLiner}</p> : null}
            <Visit p={p} t={t} />
          </div>
        </div>
      ) : (
        <div className={`ph-tile card-hover group relative flex h-full min-h-[16rem] flex-col justify-between p-6 shadow-soft ${TILES[i % TILES.length]}`}>
          <svg aria-hidden viewBox="0 0 200 200" className="pointer-events-none absolute -end-12 -top-12 h-64 w-64 text-ink/10 transition-transform duration-slow ease-brand group-hover:rotate-6 group-hover:scale-105" fill="none" stroke="currentColor" strokeWidth="1">
            <circle cx="100" cy="100" r="96" /><circle cx="100" cy="100" r="70" /><circle cx="100" cy="100" r="44" />
          </svg>
          <span>{p.category ? <span className="inline-flex rounded-pill bg-white/80 px-3 py-1 text-xs font-semibold text-ink">{cat(p.category)}</span> : null}</span>
          <div className="relative flex flex-col gap-2">
            <h3 className="text-balance text-h2 font-bold leading-tight tracking-tight">{p.name}</h3>
            {p.services && p.services.length > 0 && <p className="text-sm text-ink/70">{svc(p.services).join(' · ')}</p>}
            {p.oneLiner ? <p className="text-sm text-ink/70">{p.oneLiner}</p> : null}
            <Visit p={p} t={t} />
          </div>
        </div>
      )}
    </Reveal>
  );
}
