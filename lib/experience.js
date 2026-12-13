// "From our work" callouts: items from content/in/experience.js (India) and content/sa/experience.js (Saudi) for a page path. Empty until the owner fills them in (see those files).
import IN from '../content/in/experience.js';
import SA from '../content/sa/experience.js';

const clean = (i) => i && i.for && i.title && i.body;

/** Callouts for this page. Saudi items apply only to /sa/* paths; India items to every other path. */
export function experienceFor(path, market = 'global', lang = 'en') {
  const list = (String(path).startsWith('/sa/') || market === 'sa' ? SA.items : IN.items).filter(clean);
  const normal = (p) => String(p).replace(/^\/sa\/(en|ar)/, '/sa/*');
  return list.filter((i) => i.for === path || normal(i.for) === normal(path)).map((i) => {
    const t = lang === 'ar' && i.ar ? i.ar : i;
    return { title: t.title, body: t.body, source: i.source || null };
  });
}
