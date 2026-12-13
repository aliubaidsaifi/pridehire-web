// Internal-link checks.
//   STATIC (no server): the link plan in lib/blog-links.js is complete and points only at pages that exist and are published.
//   CRAWL  (needs a running server, --url=http://localhost:3135): every sitemap URL is fetched; an ORPHAN is a page that no OTHER page links to.
//   Also checks the contextual links the plan promises: each published post links to 2 service pages + 1 city page; each India service page shows 2 "Related guides" posts;
//   each city page links to its parent service and to its sibling city pages.
// Usage: node scripts/test-internal-links.js [--url=http://localhost:3000] [--static-only]
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const BL = require('../lib/blog-links.js');
const S = require('../content/in/services');
const C = require('../content/cities');

const root = path.join(__dirname, '..');
const URLARG = (process.argv.find((a) => a.startsWith('--url=')) || '').slice(6).replace(/\/$/, '');
const STATIC_ONLY = process.argv.includes('--static-only') || !URLARG;
const HOST = 'https://www.pridehire.com';

let passed = 0; let failed = 0; const fails = [];
const ok = (name, cond, detail) => { if (cond) passed++; else { failed++; fails.push(`FAIL  ${name}${detail ? '  ' + detail : ''}`); } };

// ---- static
const posts = fs.readdirSync(path.join(root, 'content/blog')).filter((f) => /\.mdx?$/.test(f)).map((f) => {
  const { data } = matter(fs.readFileSync(path.join(root, 'content/blog', f), 'utf8'));
  return { slug: f.replace(/\.mdx?$/, ''), ...data };
});
const published = posts.filter((p) => !p.draft);
const publishedSlugs = new Set(published.map((p) => p.slug));
const cityPaths = new Set(C.IN_PAGES.map((p) => p.path));

for (const p of posts.filter((x) => !x.market || x.market === 'in')) {
  const plan = BL.POST_LINKS[p.slug];
  ok(`post ${p.slug}: has a link plan`, !!plan);
  if (!plan) continue;
  ok(`post ${p.slug}: exactly 2 service links`, Array.isArray(plan.services) && new Set(plan.services).size === 2);
  ok(`post ${p.slug}: service links exist`, (plan.services || []).every((s) => !!S.BY_PATH[s]), (plan.services || []).filter((s) => !S.BY_PATH[s]).join(' '));
  ok(`post ${p.slug}: 1 city link that exists`, cityPaths.has(plan.city), String(plan.city));
}
const svcPages = S.LIST.filter((p) => p.kind !== 'overview');
for (const s of svcPages) {
  const g = BL.SERVICE_GUIDES[s.path];
  ok(`service ${s.path}: 2 related guides`, Array.isArray(g) && g.length === 2 && new Set(g).size === 2);
  ok(`service ${s.path}: guides are published posts`, (g || []).every((x) => publishedSlugs.has(x)), (g || []).filter((x) => !publishedSlugs.has(x)).join(' '));
}

// Saudi: every Saudi service page has two guides; a guide is a Saudi JSON article or a published Saudi English post
const saIds = [...fs.readFileSync(path.join(root, 'lib/sa-services.js'), 'utf8').match(/const CAT_OF = \{([\s\S]*?)\n\};/)[1].matchAll(/'([a-z0-9-]+)':/g)].map((m) => m[1]);
const saPosts = published.filter((p) => p.market === 'sa').map((p) => p.slug);
const JSON_ARTICLES = ['ai-visibility', 'sfda-menu-labelling'];
ok('Saudi service ids found in lib/sa-services.js', saIds.length >= 20, String(saIds.length));
for (const id of saIds) {
  const g = BL.SA_SERVICE_GUIDES[id];
  ok(`Saudi service ${id}: 2 related guides`, Array.isArray(g) && g.length === 2 && new Set(g).size === 2);
  ok(`Saudi service ${id}: guides are Saudi JSON articles or published Saudi posts`, (g || []).every((x) => JSON_ARTICLES.includes(x) || saPosts.includes(x)), (g || []).join(' '));
}
for (const slug of saPosts) {
  const plan = BL.POST_LINKS[slug];
  ok(`Saudi post ${slug}: has a link plan with 2 services + 1 city page`, !!plan && plan.services.length === 2 && !!plan.city);
}

// ---- crawl
async function crawl() {
  const get = async (p) => { const r = await fetch(URLARG + p, { redirect: 'manual' }); return { status: r.status, text: await r.text() }; };
  const sm = await get('/sitemap.xml');
  const locs = [...sm.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(HOST, '') || '/');
  const set = new Set(locs);
  const inbound = new Map(locs.map((l) => [l, new Set()]));
  const htmlOf = {};
  for (const p of locs) {
    const r = await get(p);
    ok(`${p}: 200`, r.status === 200, String(r.status));
    htmlOf[p] = r.text;
    const main = r.text;
    for (const m of main.matchAll(/href="(\/[^"#?]*)"/g)) {
      const t = m[1].replace(/\/$/, '') || '/';
      if (t !== p && inbound.has(t)) inbound.get(t).add(p);
    }
  }
  const home = (p) => p === '/' || p === '/sa/en';
  for (const [p, from] of inbound) if (!home(p)) ok(`ORPHAN check: ${p} has an inbound link`, from.size > 0);

  // contextual links (inside the article / main content, not just the shared nav and footer)
  const body = (html) => { const i = html.indexOf('<main'); const j = html.indexOf('</main>'); return i >= 0 && j > i ? html.slice(i, j) : html; };
  for (const p of published.filter((x) => x.market !== 'sa')) {
    const b = body(htmlOf[`/blog/${p.slug}`] || '');
    const plan = BL.POST_LINKS[p.slug] || { services: [], city: '' };
    for (const s of plan.services) ok(`/blog/${p.slug}: links to service ${s}`, b.includes(`href="${s}"`));
    ok(`/blog/${p.slug}: links to city page ${plan.city}`, b.includes(`href="${plan.city}"`));
  }
  for (const s of svcPages) {
    const b = body(htmlOf[s.path] || '');
    const n = (BL.SERVICE_GUIDES[s.path] || []).filter((g) => b.includes(`href="/blog/${g}"`)).length;
    ok(`${s.path}: shows 2 related guides`, n === 2, String(n));
  }
  for (const pg of C.IN_PAGES) {
    const b = body(htmlOf[pg.path] || '');
    ok(`${pg.path}: links to its parent service ${pg.parent}`, b.includes(`href="${pg.parent}"`));
    const sibs = C.IN_PAGES.filter((x) => x.key !== pg.key && (x.service === pg.service || x.city === pg.city));
    ok(`${pg.path}: links to its sibling city pages`, sibs.every((x) => b.includes(`href="${x.path}"`)), sibs.filter((x) => !b.includes(`href="${x.path}"`)).map((x) => x.path).join(' '));
  }
  for (const id of saIds) {
    const b = body(htmlOf[`/sa/en/${id}`] || '');
    ok(`/sa/en/${id}: is in the sitemap`, set.has(`/sa/en/${id}`));
    for (const k of BL.SA_SERVICE_GUIDES[id] || []) {
      const href = JSON_ARTICLES.includes(k) ? `/sa/en/${k}` : `/sa/en/blog/${k}`;
      ok(`/sa/en/${id}: shows guide ${href}`, b.includes(`href="${href}"`));
    }
  }
  for (const slug of saPosts) {
    const b = body(htmlOf[`/sa/en/blog/${slug}`] || '');
    const plan = BL.POST_LINKS[slug] || { services: [], city: '' };
    ok(`/sa/en/blog/${slug}: is in the sitemap`, set.has(`/sa/en/blog/${slug}`));
    for (const sv of plan.services) ok(`/sa/en/blog/${slug}: links to service ${sv}`, b.includes(`href="${sv}"`));
    ok(`/sa/en/blog/${slug}: links to city page ${plan.city}`, b.includes(`href="${plan.city}"`));
  }
  {
    const b = body(htmlOf['/sa/en/website-design'] || '');
    ok('/sa/en/website-design: index is in the sitemap', set.has('/sa/en/website-design'));
    for (const pg of C.SA_PAGES.filter((x) => x.service === 'web')) ok(`/sa/en/website-design: lists ${pg.paths.en}`, b.includes(`href="${pg.paths.en}"`));
  }
  for (const pg of C.SA_PAGES) {
    const b = body(htmlOf[pg.paths.en] || '');
    const parent = `/sa/en/${pg.base}`;
    ok(`${pg.paths.en}: links to its parent service ${parent}`, b.includes(`href="${parent}"`));
    const sibs = C.SA_PAGES.filter((x) => x.key !== pg.key && (x.service === pg.service || x.city === pg.city));
    ok(`${pg.paths.en}: links to its sibling city pages`, sibs.every((x) => b.includes(`href="${x.paths.en}"`)), sibs.filter((x) => !b.includes(`href="${x.paths.en}"`)).map((x) => x.paths.en).join(' '));
  }
}

(async () => {
  if (!STATIC_ONLY) await crawl();
  if (fails.length) console.log(fails.slice(0, 80).join('\n'));
  console.log(`\n${passed} passed, ${failed} failed${STATIC_ONLY ? ' (static only; pass --url= to crawl)' : ''}`);
  console.log(failed ? `${failed} FAILED` : 'ALL PASSED');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
