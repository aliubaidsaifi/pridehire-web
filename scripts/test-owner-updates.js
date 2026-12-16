/* Owner updates (2026-12): Saudi phone, prices, social links, About team section.
 * Usage: node scripts/test-owner-updates.js --url=http://localhost:3134 */
const fs = require('fs');
const path = require('path');
const BASE = ((process.argv.find((a) => a.startsWith('--url=')) || '').slice(6)) || 'http://localhost:3000';
const root = path.join(__dirname, '..');
let fails = 0;
const ok = (n, c, x = '') => { if (c) console.log('PASS  ' + n); else { fails++; console.log('FAIL  ' + n + (x ? '  [' + String(x).slice(0, 200) + ']' : '')); } };
const BRAND = require('../lib/brand');
const TEAM = require('../lib/team');
const walk = (d, out = []) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (['node_modules', '.next', '.git', 'graphify-out', 'latest-run'].includes(e.name)) continue; const p = path.join(d, e.name); if (e.isDirectory()) walk(p, out); else if (/\.(js|json|md|mdx|css|txt|html|xml)$/.test(e.name)) out.push(p); } return out; };

(async () => {
  // 3. Saudi phone
  ok('phone: lib/brand.js has the new Saudi number', BRAND.phones.SA.e164 === '+966531832629' && BRAND.phones.SA.whatsapp === '966531832629' && BRAND.phones.SA.display === '+966 53 183 2629', JSON.stringify(BRAND.phones.SA));
  const OLD = ['55 577 2900', '555772900', '966551881213', '966 55 188 1213', '966535239163', '966 53 523 9163', '53 523 9163', '5235239163'];
  const hits = walk(root).filter((f) => !f.endsWith('test-owner-updates.js')).filter((f) => { const t = fs.readFileSync(f, 'utf8'); return OLD.some((o) => t.includes(o)); }).map((f) => path.relative(root, f));
  ok('phone: the old Saudi number appears in no source, content, doc or script file', hits.length === 0, hits.join(', '));
  const sa = await (await fetch(BASE + '/sa/en/contact')).text();
  ok('phone: the Saudi contact page shows no old number (and shows the new one if it shows any)', !OLD.some((o) => sa.includes(o)) && (!/966/.test(sa) || /966531832629|966 53 183 2629/.test(sa)));

  // 2. prices
  const M = await import('../lib/markets.js');
  const g = M.PRICING.global.plans, s = M.PRICING.sa.plans;
  ok('prices: India INR 14,999 / 34,999 / 9,999 per month', [14999, 34999, 9999].every((v, i) => g[i].from === v) && g[2].per === 'month' && M.pricingReady('global'));
  ok('prices: Saudi SAR 3,500 / 7,500 / 2,500 per month', [3500, 7500, 2500].every((v, i) => s[i].from === v) && s[2].per === 'month' && M.pricingReady('sa'));
  const want = [
    ['Up to 6 pages', 'Mobile-first design', 'WhatsApp button and enquiry form', 'Basic SEO setup (titles, sitemap, Google listing link)', '1 month of support'],
    ['Shopify or WooCommerce setup', 'Up to 25 products added', null, 'Shipping and tax setup', 'Mobile-first design with WhatsApp button and enquiry form', 'Basic SEO setup', 'Training for your team'],
    ['12 social media posts', 'Meta ads campaign management', 'Monthly report', 'WhatsApp support'],
  ];
  ok('prices: inclusions match the owner list in both markets (payments: UPI/Razorpay vs mada/Apple Pay)', want.every((w, i) => w.every((b, j) => (b === null ? true : g[i].bullets[j] === b && s[i].bullets[j] === (i === 1 && j === 0 ? 'Shopify, WooCommerce, Salla or Zid setup' : b))) && g[i].bullets.length === w.length && s[i].bullets.length === w.length) && /UPI\/Razorpay/.test(g[1].bullets[2]) && /mada\/Apple Pay/.test(s[1].bullets[2]), JSON.stringify(g.map((p) => p.bullets.length)));
  ok('prices: notes under the website and marketing cards', g[0].note === 'Domain and hosting billed separately.' && g[2].note === 'Ad budget is paid separately to Meta/Google.' && s[0].note === g[0].note && s[2].note === g[2].note);
  const home = await (await fetch(BASE + '/')).text();
  const sv0 = await (await fetch(BASE + '/services/web-development')).text();
  const pg = await (await fetch(BASE + '/pricing')).text();
  const pgText = pg.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
  const title = (pg.match(/<title>([^<]*)<\/title>/) || [])[1] || ''; const desc = ((pg.match(/name="description" content="([^"]*)"/) || [])[1] || '').replace(/&amp;/g, '&');
  ok('pricing: /pricing exists; title is "Pricing | Website, E-commerce & Marketing Plans | Pride Hire" (<= 60 chars)', title.replace(/&amp;/g, '&') === 'Pricing | Website, E-commerce & Marketing Plans | Pride Hire' && title.replace(/&amp;/g, '&').length <= 60, title);
  ok('pricing: meta description is 140-160 characters and names the three starting prices', desc.length >= 140 && desc.length <= 160 && ['14,999', '34,999', '9,999'].every((n) => desc.includes(n)), desc.length + ' ' + desc);
  ok('pricing: hero H1 "Clear prices, no surprises." with the eyebrow Pricing and both buttons', /<h1[^>]*>[\s\S]*Clear prices,[\s\S]*no surprises\.[\s\S]*<\/h1>/.test(pg) && /Get exact quote/.test(pg) && /WhatsApp us/.test(pg));
  ok('pricing: three plan cards with Starting from, the featured middle card has the "Most popular" chip', (pgText.match(/Starting from/g) || []).length === 3 && (pg.replace(/<script[\s\S]*?<\/script>/g, "").match(/data-featured/g) || []).length === 1 && /data-featured[^>]*>Most popular<\/span><h3[^>]*>E-commerce store/.test(pg));
  ok('pricing: every plan button goes to /contact?service=', (pg.match(/href="\/contact\?service=[^"]+"[^>]*>Get exact quote/g) || []).length === 3);
  const tbl = (pg.match(/<table[\s\S]*?<\/table>/) || [''])[0];
  ok('pricing: comparison is a real <table> with a caption, column headers (3 plans) and row headers', /<caption/.test(tbl) && (tbl.match(/<th[^>]*scope="col"/g) || []).length === 4 && (tbl.match(/<th[^>]*scope="row"/g) || []).length >= 9 && /sticky/.test(tbl));
  ok('pricing: the six add-ons are shown as "Priced on request" with no number', ['Domain & hosting setup', 'Extra pages', 'Logo design', 'Visiting card design', 'Google Business Profile setup', 'Monthly website care'].every((a) => pgText.includes(a.replace(/&/g, '&'))) && (pgText.match(/Priced on request/g) || []).length === 6);
  ok('pricing: "What affects the final price" lists pages, content writing, features, integrations, languages and timeline', /What affects/.test(pgText) && ['Number of pages', 'Content writing', 'Features', 'Integrations', 'Languages', 'Timeline'].every((t) => pgText.includes(t)));
  const ld = [...pg.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return null; } }).filter(Boolean);
  const faqLd = ld.find((x) => x['@type'] === 'FAQPage'); const svcLd = ld.find((x) => x['@type'] === 'Service' && x.offers);
  ok('pricing: FAQPage schema with the 4 visible questions (no GST question)', !!faqLd && faqLd.mainEntity.length === 4 && faqLd.mainEntity.every((q) => pgText.includes(q.name.replace(/&amp;/g, '&'))) && ['Do I pay upfront?', 'Can I start small and upgrade?', 'Is the ad budget included?'].every((q) => pgText.includes(q)));
  ok('pricing: "Do I pay upfront?" answer is the owner wording (50% to start, 50% before launch)', pgText.includes('We take 50% to start and 50% before launch. The exact payment terms are written in your quote before any work begins.'));
  const rowOf = (name) => { const m = tbl.match(new RegExp('<th[^>]*scope="row"[^>]*>' + name + '</th>([\\s\\S]*?)</tr>')); return m ? m[1] : ''; };
  ok('pricing: the e-commerce column ticks mobile-first design, WhatsApp button/enquiry form and basic SEO setup', ['Mobile-first design', 'WhatsApp button and enquiry form', 'SEO setup'].every((n) => { const tds = (rowOf(n).match(/<td[\s\S]*?<\/td>/g) || []); return tds.length === 3 && tds[1].includes('Included') && !tds[2].includes('Included'); }) && ['Pages', 'Payments', 'Products added', 'Social media posts'].every((n) => { const tds = (rowOf(n).match(/<td[\s\S]*?<\/td>/g) || []); return tds.length === 3; }), rowOf('Mobile-first design').slice(0, 300));
  ok('pricing: Service schema, one Offer per plan with priceSpecification minPrice and priceCurrency INR', !!svcLd && svcLd.offers.length === 3 && svcLd.offers.every((o, i) => o.priceSpecification && o.priceSpecification.minPrice === [14999, 34999, 9999][i] && o.priceSpecification.priceCurrency === 'INR'));
  const nav = (pg.match(/<nav[^>]*>[\s\S]*?<\/nav>/g) || []).join(' ');
  const order = ['Portfolio', 'Pricing', 'Blog'].map((t) => nav.indexOf('>' + t + '<'));
  ok('pricing: the main navbar lists Pricing between Portfolio and Blog', order.every((i) => i > 0) && order[0] < order[1] && order[1] < order[2], order.join(','));
  ok('pricing: the footer Company column links to /pricing', /href="\/pricing"[^>]*>Pricing</.test((pg.match(/<footer[\s\S]*<\/footer>/) || [''])[0]));
  const sm = await (await fetch(BASE + '/sitemap.xml')).text(); const lt = await (await fetch(BASE + '/llms.txt')).text();
  ok('pricing: /pricing is in the sitemap and in llms.txt', sm.includes('/pricing</loc>') && /\/pricing/.test(lt));
  const llf = await fetch(BASE + '/llms-full.txt'); ok('pricing: llms-full.txt lists /pricing (or does not exist)', llf.status === 404 || /\/pricing/.test(await llf.text()));
  ok('pricing: the home page has NO pricing section any more', !/id="pricing-title"/.test(home) && !/Clear prices,/.test(home));
  const hv2 = home.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  ok('pricing: the home FAQ answer gives both starting prices and links to /pricing', hv2.includes('Business websites start from ₹14,999 and e-commerce stores from ₹34,999.') && hv2.includes('you get an exact quote after a free call') && />\/pricing<\/a>/.test(home) && /href="\/pricing"/.test(home));
  ok('pricing: service pages keep the pricing block and add a "See all pricing" link to /pricing', /See all pricing/.test(sv0) && /href="\/pricing"/.test(sv0) && /Starting from/.test(sv0));

  const sv = await (await fetch(BASE + '/services/web-development')).text();
  ok('prices: the service-page sub-nav and eyebrow say Pricing (not Cost)', />Pricing</.test(sv) && !/>Cost</.test(sv));
  const ct = await (await fetch(BASE + '/contact?service=Meta%20Ads')).text();
  ok('prices: the contact page loads with ?service=', ct.length > 1000 && /Meta Ads/.test(ct));
  const saHome = await (await fetch(BASE + '/sa/ar')).text();
  ok('prices: the Arabic Saudi home shows no English pricing section', !/id="pricing-title"/.test(saHome));

  // 4. social links
  const soc = BRAND.social;
  ok('social: Instagram is https://www.instagram.com/pridehire and Facebook is the resolved page URL (no tracking query)', soc.instagram === 'https://www.instagram.com/pridehire' && /^https:\/\/www\.facebook\.com\/people\/Pride-Hire\/61592868505254\/$/.test(soc.facebook), soc.facebook);
  ok('prices: the e-commerce card has at most 7 bullets and lists mobile-first design, the WhatsApp button / enquiry form and basic SEO setup', g[1].bullets.length <= 7 && g[1].bullets.length === 7 && g[1].bullets.some((b) => /Mobile-first design/.test(b) && /WhatsApp button and enquiry form/.test(b)) && g[1].bullets.includes('Basic SEO setup') && s[1].bullets.length <= 7);
  ok('social: only filled URLs are https links (no "#" or empty)', Object.values(soc).every((u) => u === '' || /^https:\/\//.test(u)));
  const org = M.ORG.sameAs;
  ok('social: Organization sameAs = the filled URLs of lib/brand.js', JSON.stringify(org) === JSON.stringify(Object.values(soc).filter(Boolean)), org.join(' '));
  const fb = home.includes('aria-label="Facebook"'), ig = home.includes('aria-label="Instagram"');
  ok('social: Facebook icon renders only when its URL is filled', fb === !!soc.facebook && (!soc.facebook || home.includes(soc.facebook)));
  ok('social: Instagram icon renders only when its URL is filled', ig === !!soc.instagram && (!soc.instagram || home.includes(soc.instagram)));
  ok('social: LinkedIn is in the footer and the top bar', (home.match(/aria-label="LinkedIn"/g) || []).length >= 2);
  const bar = (home.match(/data-utility-bar[\s\S]*?<\/div><\/div><\/div>/) || [''])[0];
  ok('social: the top bar carries an icon for each filled social URL', ['linkedin', 'facebook', 'instagram'].filter((k) => soc[k]).every((k) => bar.includes(soc[k])), bar.slice(0, 80));
  ok('social: no empty or "#" social links anywhere on the home page', !/href="#"/.test(home.replace(/<script[\s\S]*?<\/script>/g, '')) );

  // 5. team (sample members must never reach production)
  const { execFileSync } = require('child_process');
  const vis = (env) => JSON.parse(execFileSync(process.execPath, ['-e', "console.log(JSON.stringify(require('./lib/team').visibleMembers().map((m)=>({n:m.name,s:!!m.sample}))))"], { cwd: root, env: { ...process.env, NODE_ENV: env } }).toString());
  ok('team: in a production build every sample member is filtered out', vis('production').every((m) => !m.s), JSON.stringify(vis('production')));
  ok('team: in development the sample members are shown', vis('development').filter((m) => m.s).length === TEAM.MEMBERS.filter((m) => m.sample).length);
  const SAMPLES = TEAM.MEMBERS.filter((m) => m.sample);
  const real = TEAM.MEMBERS.filter((m) => !m.sample);
  const DEV = process.argv.includes('--dev'); // run against `npm run dev`: samples are expected on the page
  const about = await (await fetch(BASE + '/about')).text();
  if (!DEV) {
    ok('team: the production About page renders NO sample member (name, badge or Person schema)', SAMPLES.every((m) => !about.includes('>' + m.name + '<')) && !/data-sample|Sample — replace before launch|Sample Designer|Sample Marketer/.test(about) && !SAMPLES.some((m) => about.includes('"name":"' + m.name + '"')));
    ok(`team: the section is ${real.length ? 'shown for the real members' : 'hidden (no real member left)'}`, /id="team"/.test(about) === real.length > 0 && (real.length > 0 || (!/"@type":"Person"/.test(about) && !/The team/.test(about))));
  } else {
    ok('team (dev): sample cards carry the "Sample — replace before launch" badge and no Person schema', SAMPLES.every((m) => about.includes(m.name)) && (about.replace(/<script[\s\S]*?<\/script>/g, "").match(/data-sample/g) || []).length === SAMPLES.length && !/"@type":"Person"/.test(about));
  }
  for (const m of real) {
    ok(`team: ${m.name} has name, slug, role`, !!(m.name && m.slug && m.role));
    { const pf = path.join(root, 'public', 'team', m.slug + '.webp'); ok(`team: ${m.name} shows ${fs.existsSync(pf) ? 'the photo public/team/' + m.slug + '.webp (under 150 KB)' : 'the monogram tile (no photo file yet)'}`, fs.existsSync(pf) ? about.includes('/team/' + m.slug + '.webp') && fs.statSync(pf).size < 150 * 1024 : !about.includes('/team/' + m.slug + '.webp')); }
    if (m.photo) { const p = path.join(root, 'public', m.photo); ok(`team: ${m.name} photo exists, .webp, under 150 KB`, /^\/team\/[a-z0-9-]+\.webp$/.test(m.photo) && fs.existsSync(p) && fs.statSync(p).size < 150 * 1024); }
    ok(`team: ${m.name} is on the page with a Person schema (jobTitle, worksFor)`, about.includes(m.name) && about.includes('"@type":"Person"') && about.includes('"jobTitle":"' + m.role + '"') && about.includes('"worksFor"'));
  }

  // GST: no mention anywhere on the India site (owner, 2026-12)
  const smx = await (await fetch(BASE + '/sitemap.xml')).text();
  const inUrls = [...smx.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace('https://www.pridehire.com', '') || '/').filter((u) => !u.startsWith('/sa'));
  const gstPages = [];
  for (const u of [...inUrls, '/lp/website-development', '/lp/seo', '/llms.txt', '/llms-full.txt', '/pricing']) { const r = await fetch(BASE + u); if (r.status !== 200) continue; if (/\bGST\b/i.test(await r.text())) gstPages.push(u); }
  ok('gst: "GST" appears on none of the ' + inUrls.length + ' India pages, the pricing page or the llms files', gstPages.length === 0, gstPages.join(', '));
  const gstFiles = walk(root).filter((p) => !/test-owner-updates\.js$/.test(p) && /\bGST\b/i.test(fs.readFileSync(p, 'utf8'))).map((p) => path.relative(root, p));
  ok('gst: no source, content or blog file (including draft posts) mentions GST', gstFiles.length === 0, gstFiles.join(', '));
  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED');
  process.exit(fails ? 1 : 0);
})();
