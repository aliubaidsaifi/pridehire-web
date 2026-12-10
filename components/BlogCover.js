import Icon from '@/components/Icons';
import { COVERS, SITE_PAL } from '@/components/blog/covers';

// Blog cover: the post's own topic illustration (components/blog/covers.js, one SVG scene per post, hero-art style) filling the frame, with the category chip on top. A post without a
// scene falls back to the generic branded panel (category icon). Used on the blog index, the featured card, the home "Latest guides" and the post header; the social share image
// (app/api/og/[slug]) draws the same scene. `cover` is the post's `cover` front-matter key, or its slug.
const BY_CATEGORY = {
  SEO: { icon: 'search', tone: 'coral' },
  Websites: { icon: 'code', tone: 'soft' },
  Ads: { icon: 'chart', tone: 'warm' },
};
export const coverFor = (category) => BY_CATEGORY[category] || { icon: 'pin', tone: 'soft' };

const TONE = { coral: 'svc-cta', soft: 'bg-accent-soft', warm: 'bg-paper' };
const GRID = { backgroundImage: 'linear-gradient(rgb(var(--rgb-ink-900) / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--rgb-ink-900) / 0.06) 1px, transparent 1px)', backgroundSize: '32px 32px' };

export default function BlogCover({ category = '', cover = '', className = '', large = false, chip = true }) {
  const scene = COVERS[cover];
  if (scene) {
    return (
      <div aria-hidden="true" className={`relative isolate overflow-hidden border border-line-warm bg-accent-soft ${className}`}>
        <div className="absolute inset-0">{scene(SITE_PAL)}</div>
        {category && chip && <span className="absolute start-3 top-3 rounded-pill bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink">{category}</span>}
      </div>
    );
  }
  const c = coverFor(category);
  return (
    <div aria-hidden="true" className={`relative isolate overflow-hidden border border-line-warm ${TONE[c.tone]} ${className}`}>
      <div className="absolute inset-0 -z-10" style={GRID} />
      {category && chip && <span className="absolute start-5 top-5 rounded-pill bg-white/85 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink">{category}</span>}
      <span className="absolute inset-0 grid place-items-center">
        <span className={`grid place-items-center rounded-pill bg-white text-ink shadow-lift ${large ? 'h-28 w-28' : 'h-20 w-20'}`}><Icon name={c.icon} className={large ? 'h-14 w-14' : 'h-10 w-10'} /></span>
      </span>
    </div>
  );
}
