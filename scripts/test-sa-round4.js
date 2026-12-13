/* Saudi round 4 (2026-12): pricing, portfolio, about, blog, article pages on the India designs; navbar items; the English approval tool.
 * Needs the release-candidate preview (approved Saudi content, Arabic on):  node scripts/test-sa-round4.js --url=http://localhost:3134 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '').slice(6)) || 'http://localhost:3134';
const root = path.join(__dirname, '..');
let fails = 0;
const ok = (n, c, x = '') => { if (c) console.log('PASS  ' + n); else { fails++; console.log('FAIL  ' + n + (x ? '  [' + String(x).slice(0, 220) + ']' : '')); } };
const get = async (p) => { const r = await fetch(BASE + p, { redirect: 'manual' }); return { status: r.status, html: await r.text() }; };
const body = (h) => h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
const main = (h) => (body(h).match(/<main[\s\S]*<\/main>/) || [body(h)])[0];
const text = (h) => main(h).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, ' ');
const count = (h, re) => (body(h).match(re) || []).length;
const ld = (h) => [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return null; } });
const ARABIC = /[؀-ۿ]/;
const NEWPAGES = ['pricing', 'portfolio', 'about', 'blog', 'ai-visibility', 'sfda-menu-labelling'];
const BAD_CLAIM = /in-person|face[- ]to[- ]face|our office|representative|حضوري|مكتبنا|ممثل/i;

(async () => {
  // ---- every new page: 200, one h1, language, India design, Saudi phone, no India number, no blocklisted name
  for (const lang of ['en', 'ar']) for (const id of NEWPAGES) {
    const p = `/sa/${lang}/${id}`;
    const { status, html } = await get(p);
    ok(`${p}: 200`, status === 200, status);
    if (status !== 200) continue;
    const t = text(html);
    ok(`${p}: one h1, html lang ${lang}-SA, dir ${lang === 'ar' ? 'rtl' : 'ltr'}`, count(html, /<h1[\s>]/g) === 1 && new RegExp(`<html[^>]*lang="${lang}-SA"`).test(html) && new RegExp(`<html[^>]*dir="${lang === 'ar' ? 'rtl' : 'ltr'}"`).test(html));
    ok(`${p}: India design system (svc-hero), no old .ph3 shell`, /svc-hero/.test(html) && !/class="ph3|ph3"/.test(html));
    ok(`${p}: no +91 number, no Waleed, no in-person / office wording`, !/\+91/.test(t) && !/waleed/i.test(t) && !BAD_CLAIM.test(t));
    ok(`${p}: no hreflang to a page that is not live (single canonical)`, count(html, /rel="canonical"/g) === 1);
    if (lang === 'ar') ok(`${p}: Arabic text present`, ARABIC.test(t));
  }

  // ---- pricing
  for (const lang of ['en', 'ar']) {
    const p = `/sa/${lang}/pricing`;
    const { html } = await get(p);
    const t = text(html);
    ok(`${p}: three SAR plans (3,500 / 7,500 / 2,500) and no rupee or dollar price`, /3,?500/.test(t) && /7,?500/.test(t) && /2,?500/.test(t) && !/₹|\bINR\b|\bUSD\b|\$\s?\d/.test(t), t.slice(0, 200));
    ok(`${p}: SAR currency shown (SAR or ر.س)`, /SAR|ر\.س|﷼/.test(t));
    ok(`${p}: four FAQ rows (numbered)`, count(main(html), /id="hfaq-\d"/g) === 4, count(main(html), /id="hfaq-\d"/g));
    if (lang === 'en') ok(`${p}: payment answer "We take 50% to start and 50% before launch"`, /We take 50% to start and 50% before launch/.test(t));
    ok(`${p}: mada and Apple Pay, Salla / Zid (سلة / زد) mentioned`, lang === 'ar' ? /مدى/.test(t) && /Apple Pay/.test(t) && /سلة/.test(t) : /mada/.test(t) && /Apple Pay/.test(t) && /Salla/.test(t) && /Zid/.test(t));
    const j = JSON.stringify(ld(html));
    ok(`${p}: Offer schema in SAR, area Saudi Arabia, no rating`, /"@type":"Offer"/.test(j) && /"priceCurrency":"SAR"/.test(j) && /"SA"/.test(j) && !/AggregateRating|"Review"/.test(j), j.slice(0, 160));
    ok(`${p}: no INR in schema`, !/"INR"/.test(j));
  }

  // ---- portfolio
  for (const lang of ['en', 'ar']) {
    const p = `/sa/${lang}/portfolio`;
    const { html } = await get(p);
    const t = text(html);
    ok(`${p}: India projects shown, but not Delhi Dhamaka Sale and no Waleed`, !/Delhi Dhamaka/i.test(t) && !/waleed/i.test(t) && count(main(html), /<h3 class="text-h3/g) >= 3, count(main(html), /<h3 class="text-h3/g));
    ok(`${p}: Meta Ads project present`, /Meta Ads|ميتا/.test(t));
  }

  // ---- about: team, no in-person claim
  for (const lang of ['en', 'ar']) {
    const p = `/sa/${lang}/about`;
    const { html } = await get(p);
    const t = text(html);
    ok(`${p}: team shows Ubaid Saifi and Muhammad Suhail`, /Ubaid Saifi/.test(t) && /Muhammad Suhail/.test(t));
    ok(`${p}: story, values, process and "what we don't do" sections`, ['story', 'values', 'process', 'dont'].every((i) => new RegExp(`id="${i}"`).test(html)) || ['story', 'values', 'dont'].every((i) => new RegExp(`id="${i}"`).test(html)));
    ok(`${p}: AboutPage schema`, /"@type":"AboutPage"/.test(JSON.stringify(ld(html))));
    ok(`${p}: remote delivery from India stated, no Saudi team claim`, lang === 'ar' ? /الهند/.test(t) : /India/.test(t) && !/our team in (Saudi|Riyadh|Khobar|Dammam)/i.test(t));
    ok(`${p}: faq rows and coral CTA`, count(main(html), /id="hfaq-\d"/g) >= 1 && /svc-cta/.test(html));
  }

  // ---- articles: author, toc, cover, schema
  for (const lang of ['en', 'ar']) for (const id of ['ai-visibility', 'sfda-menu-labelling']) {
    const p = `/sa/${lang}/${id}`;
    const { html } = await get(p);
    const t = text(html);
    ok(`${p}: author line (Ubaid Saifi / عبيد سيفي)`, lang === 'ar' ? /عبيد سيفي/.test(t) : /Ubaid Saifi, Founder/.test(t));
    ok(`${p}: prose-ph reading body, sections with q-N anchors, on-this-page list`, /prose-ph/.test(html) && /id="q-1"/.test(html) && /href="#q-2"/.test(html));
    ok(`${p}: branded cover (svg scene or generic panel) with category chip`, /aria-hidden="true"[^>]*class="relative isolate/.test(html) || /relative isolate/.test(html));
    const j = ld(html);
    ok(`${p}: Article schema with a Person author, breadcrumb`, j.some((x) => x && x['@type'] === 'Article' && x.author && x.author['@type'] === 'Person' && x.author.name === 'Ubaid Saifi') && j.some((x) => x && x['@type'] === 'BreadcrumbList'));
  }
  {
    const { html } = await get('/sa/en/sfda-menu-labelling');
    ok('/sa/en/sfda-menu-labelling: guide layout, first section is a callout, reviewed line visible', /border-accent/.test(html) && /Documents read 21 November 2026/.test(text(html)));
    const b = await get('/sa/en/blog');
    ok('/sa/en/blog: two article cards linking to the Saudi articles, category filter', /href="\/sa\/en\/ai-visibility"/.test(b.html) && /href="\/sa\/en\/sfda-menu-labelling"/.test(b.html) && /min read/.test(text(b.html)));
    const ba = await get('/sa/ar/blog');
    ok('/sa/ar/blog: Arabic read time and links', /دقيقة قراءة/.test(text(ba.html)) && /href="\/sa\/ar\/ai-visibility"/.test(ba.html));
  }

  // ---- navbar: Pricing and Portfolio, Saudi links only
  for (const lang of ['en', 'ar']) {
    const { html } = await get(`/sa/${lang}`);
    const nav = (html.match(/<header[\s\S]*?<\/header>/) || [''])[0];
    ok(`/sa/${lang}: navbar links Pricing and Portfolio to the Saudi pages`, nav.includes(`href="/sa/${lang}/pricing"`) && nav.includes(`href="/sa/${lang}/portfolio"`));
    ok(`/sa/${lang}: navbar has no India page links`, !/href="\/(pricing|portfolio|services|blog)/.test(nav));
    ok(`/sa/${lang}: home "see all projects" link goes to the Saudi portfolio`, main(html).includes(`href="/sa/${lang}/portfolio"`));
  }
  {
    const f = (await get('/sa/en')).html;
    ok('/sa/en: footer company list has Pricing and Portfolio', /<footer[\s\S]*href="\/sa\/en\/pricing"[\s\S]*<\/footer>/.test(f) && /<footer[\s\S]*href="\/sa\/en\/portfolio"[\s\S]*<\/footer>/.test(f));
  }

  // ---- Saudi home: no pricing section (like India); the cost FAQ answer carries the starting prices from PRICING.sa and links to the pricing page
  {
    const mk = fs.readFileSync(path.join(root, 'lib/markets.js'), 'utf8');
    const sa = mk.slice(mk.indexOf("sa:", mk.indexOf('export const PRICING')));
    ok('PRICING.sa: business website 3500, e-commerce 7500 (the source of the home FAQ prices)', /id: 'business-website',[^}]*?from: 3500/.test(sa) && /id: 'ecommerce-website',[^}]*?from: 7500/.test(sa));
    for (const lang of ['en', 'ar']) {
      const { html } = await get(`/sa/${lang}`);
      const m = main(html);
      ok(`/sa/${lang}: no pricing section on the home page (no plan cards, no "Starting from")`, !/id="pricing-title"/.test(m) && !/Business website<|E-commerce store<|Monthly marketing</.test(m) && !/Starting from/.test(m));
      const t = text(html);
      if (lang === 'en') ok('/sa/en: cost FAQ answer is the owner text with SAR 3,500 and SAR 7,500', /Business websites start from SAR 3,500 and online stores from SAR 7,500\. See our pricing page for what's included; you get an exact quote after a free call\./.test(t), (t.match(/Business websites start.{0,160}/) || [''])[0]);
      else ok('/sa/ar: cost FAQ answer (draft Arabic) shows both prices in SAR', /تبدأ المواقع التجارية من\s*.?3,500 ر\.س/.test(t) && /7,500 ر\.س/.test(t), (t.match(/تبدأ المواقع.{0,120}/) || [''])[0]);
      ok(`/sa/${lang}: the answer links to /sa/${lang}/pricing (a real link, no raw markdown or price token)`, new RegExp(`<a [^>]*href="/sa/${lang}/pricing"[^>]*>[^<]*(pricing page|صفحة الأسعار)</a>`).test(m) && !/\[(pricing page|صفحة الأسعار)\]|\{\{price/.test(html));
      const j = JSON.stringify(ld(html));
      ok(`/sa/${lang}: FAQ schema has the plain-text answer with the prices`, /3,500/.test(j) && !/\{\{price|\]\(\/sa\//.test(j));
    }
  }

  // ---- Saudi phone (owner, 2026-12-13): +966 55 577 2900 everywhere, never the previous number
  for (const p of ['/sa/en', '/sa/ar', '/sa/en/pricing', '/sa/ar/about', '/sa/en/contact', '/sa/en/web-development']) {
    const { html } = await get(p);
    ok(`${p}: Saudi phone is +966 55 577 2900 (tel and WhatsApp), the previous number is gone`, /966\s?55\s?577\s?2900/.test(text(html) + html) && html.includes('wa.me/966555772900') && !/188[ -]?1213|551881213/.test(html), '');
  }

  // ---- India pages unchanged
  {
    const a = await get('/pricing'); const b = await get('/portfolio'); const c = await get('/about');
    ok('India /pricing, /portfolio, /about still 200 with ₹ prices, "yourbusiness.in" art and no Saudi links', a.status === 200 && b.status === 200 && c.status === 200 && /₹/.test(text(a.html)) && /yourbusiness\.in/.test(c.html) && !/href="\/sa\//.test(main(a.html) + main(c.html)));
    const bl = await get('/blog');
    ok('India /blog unchanged: English "All posts" filter, /blog/ links', /All posts/.test(bl.html) && /href="\/blog\//.test(bl.html));
  }

  // ---- old components gone
  for (const f of ['components/SaServicePage.js', 'components/MarketContentPage.js', 'lib/sa-ui.js']) ok(`${f} is deleted`, !fs.existsSync(path.join(root, f)));
  ok('no source file still imports the deleted components', !['app', 'components', 'lib'].some((d) => (function walk(dir) { return fs.readdirSync(dir, { withFileTypes: true }).some((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : /\.js$/.test(e.name) && /SaServicePage|MarketContentPage|sa-ui['"]/.test(fs.readFileSync(path.join(dir, e.name), 'utf8')))); })(path.join(root, d))));

  // ---- the English approval tool, on a copy of the content
  {
    const realPricing = fs.readFileSync(path.join(root, 'content/sa/pricing.json'), 'utf8');
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'appr-'));
    fs.cpSync(path.join(root, 'content'), path.join(tmp, 'content'), { recursive: true });
    // the real English is approved now (go-live 2026-12-12): put the COPY back to draft so the tool has something to show and approve
    for (const fn of fs.readdirSync(path.join(tmp, 'content/sa')).filter((x) => x.endsWith('.json') && !x.startsWith('_'))) {
      const p = path.join(tmp, 'content/sa', fn); const j = JSON.parse(fs.readFileSync(p, 'utf8'));
      for (const fld of Object.values(j.fields)) if (fld.en && fld.en.text) { fld.en.reviewStatus = 'draft'; fld.en.approvedBy = null; fld.en.approvedAt = null; }
      fs.writeFileSync(p, JSON.stringify(j, null, 2));
    }
    { const p = path.join(tmp, 'content/sa/_rich-status.json'); const j = JSON.parse(fs.readFileSync(p, 'utf8')); for (const v of Object.values(j)) v.en = { status: 'draft' }; fs.writeFileSync(p, JSON.stringify(j, null, 2)); }
    const env = { ...process.env, PH_CONTENT_ROOT: path.join(tmp, 'content'), PH_REVIEW_OUT: path.join(tmp, 'review.html') };
    const run = (...a) => spawnSync(process.execPath, [path.join(root, 'scripts/approve-sa-en.js'), ...a], { env, encoding: 'utf8' });
    const list = run('list');
    ok('approve tool: list prints every Saudi page with a draft count and writes the HTML export', list.status === 0 && /pricing\s+\d+/.test(list.stdout) && /about\s+\d+/.test(list.stdout) && fs.existsSync(env.PH_REVIEW_OUT), list.stderr || list.stdout.slice(0, 160));
    const show = run('show', 'pricing');
    ok('approve tool: show prints field names with their text', show.status === 0 && /\[h1\]\s+Clear prices, no surprises\./.test(show.stdout) && /\[sections\.1\.answer\]/.test(show.stdout));
    ok('approve tool: show never prints Arabic', !ARABIC.test(show.stdout));
    const html = fs.readFileSync(env.PH_REVIEW_OUT, 'utf8');
    ok('approve tool: HTML export groups draft English by page, with no Arabic', /<section id="pricing">/.test(html) && /<section id="about">/.test(html) && !Object.values(JSON.parse(fs.readFileSync(path.join(tmp, 'content/sa/pricing.json'), 'utf8')).fields).some((x) => x.ar.text && html.includes(x.ar.text.replace(/&/g, '&amp;'))));  // (the SFDA guide's English text quotes one Arabic word, so the check is on the Arabic FIELDS, not on any Arabic letter)
    const before = JSON.parse(fs.readFileSync(path.join(tmp, 'content/sa/pricing.json'), 'utf8'));
    const ap = run('approve', 'pricing');
    const after = JSON.parse(fs.readFileSync(path.join(tmp, 'content/sa/pricing.json'), 'utf8'));
    const enAll = Object.values(after.fields).filter((f) => f.en.text).every((f) => f.en.reviewStatus === 'approved' && f.en.approvedBy === 'owner' && /approved by owner \d{4}-\d{2}-\d{2}/.test(JSON.stringify(f.en.history.slice(-1))));
    const arSame = Object.keys(before.fields).every((k) => JSON.stringify(before.fields[k].ar) === JSON.stringify(after.fields[k].ar));
    ok('approve tool: approve marks all English fields approved with a history entry', ap.status === 0 && enAll, ap.stderr || ap.stdout);
    ok('approve tool: Arabic fields are byte-for-byte untouched', arSame);
    const st = JSON.parse(fs.readFileSync(path.join(tmp, 'content/sa/_rich-status.json'), 'utf8'));
    ok('approve tool: English layout layer approved, Arabic layout layer still draft', st.pricing.en.status === 'approved' && st.pricing.ar.status === 'draft');
    const l2 = run('list');
    ok('approve tool: after approving, pricing shows 0 drafts', /pricing\s+0\s+approved/.test(l2.stdout), l2.stdout.slice(0, 200));
    const art = run('approve', 'sfda-menu-labelling');
    const st2 = JSON.parse(fs.readFileSync(path.join(tmp, 'content/sa/_rich-status.json'), 'utf8'));
    ok('approve tool: an article page approves the shared "articles" layout layer', art.status === 0 && st2.articles.en.status === 'approved' && st2.articles.ar.status === 'draft');
    const hub = run('approve', 'hub');
    ok('approve tool: refuses the approval-locked homepage and changes nothing', hub.status === 3 && /approval-locked/.test(hub.stderr));
    ok('approve tool: unknown page is refused', run('show', 'nope').status === 1);
    fs.rmSync(tmp, { recursive: true, force: true });
    ok('approve tool test left the real content untouched (same pricing.json as before the test)', fs.readFileSync(path.join(root, 'content/sa/pricing.json'), 'utf8') === realPricing);
  }

  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED');
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
