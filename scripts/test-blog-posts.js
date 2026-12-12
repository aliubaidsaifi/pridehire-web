/**
 * Blog post rules (offline, reads content/blog and components/blog/covers.js):
 *   every post: front matter (title, excerpt, category, date, cover key that has a scene), a related service page that exists;
 *   the 8 SEO posts: draft: true, 900-1400 words (body + FAQ), a "Short answer" of 40-60 words first, 3 FAQ items, at least 2 H2 sections, an internal link to the related service, and
 *   no price figures (any amount must be a [CONFIRM] marker).  Prints the [CONFIRM] list.
 *   node scripts/test-blog-posts.js
 */
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const root = path.join(__dirname, '..');
const dir = path.join(root, 'content/blog');
let fails = 0; const ok = (n, c, x = '') => { if (c) console.log('PASS  ' + n); else { fails++; console.log('FAIL  ' + n + (x ? '  [' + String(x).slice(0, 200) + ']' : '')); } };
const covers = fs.readFileSync(path.join(root, 'components/blog/covers.js'), 'utf8');
const coverKeys = [...covers.matchAll(/^\s+'([a-z-]+)': [a-z]+,/gm)].map((m) => m[1]);
const site = fs.readFileSync(path.join(root, 'lib/site.js'), 'utf8');
const servicePaths = [...site.matchAll(/path: '(\/services\/[^']+)'/g)].map((m) => m[1]);
const words = (s) => s.replace(/[#>*_`|\-]+/g, ' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').split(/\s+/).filter(Boolean).length;
const NEW = ['website-cost-small-business-india', 'visiting-card-design-size-content-printing', 'flex-banner-design-for-shops', 'whatsapp-business-for-small-businesses', 'meta-ads-vs-google-ads-local-business', 'landing-page-vs-website', 'shopify-vs-wordpress-online-store-india', 'show-up-in-chatgpt-and-google-ai-answers'];
const confirms = [];
for (const f of fs.readdirSync(dir).filter((x) => /\.mdx?$/.test(x))) {
  const slug = f.replace(/\.mdx?$/, ''); const { data, content } = matter(fs.readFileSync(path.join(dir, f), 'utf8'));
  ok(`${slug}: title, excerpt, category, date`, !!(data.title && data.excerpt && data.category && data.date));
  ok(`${slug}: has a topic illustration (${data.cover || slug})`, coverKeys.includes(data.cover || slug), coverKeys.join(','));
  if (data.related) ok(`${slug}: related service page exists`, servicePaths.includes(data.related), data.related);
  if (!NEW.includes(slug)) continue;
  const faq = data.faq || []; const body = content.trim();
  const total = words(body) + faq.reduce((n, x) => n + words(x.q + ' ' + x.a), 0);
  ok(`${slug}: published (draft: false)`, data.draft === false);
  ok(`${slug}: no [CONFIRM] marker left in a published post`, !(body + JSON.stringify(faq)).includes('[CONFIRM]'));
  ok(`${slug}: 900-1400 words (${total})`, total >= 900 && total <= 1400, total);
  const first = body.replace(/\r\n/g, "\n").split(/\n\n/)[0]; const short = first.replace(/^\*\*Short answer:\*\*\s*/, '');
  ok(`${slug}: starts with a Short answer of 40-60 words (${words(short)})`, /^\*\*Short answer:\*\*/.test(first) && words(short) >= 40 && words(short) <= 60, words(short));
  ok(`${slug}: 3 FAQ items with answers`, faq.length === 3 && faq.every((x) => x.q && x.a));
  ok(`${slug}: at least 4 H2 sections`, (body.match(/^## /gm) || []).length >= 4);
  ok(`${slug}: links to its service page`, !!data.related && body.includes(`](${data.related})`));
  const money = (body + JSON.stringify(faq)).match(/(₹|\bRs\.?\s?\d|\bINR\s?\d|\d[\d,]*\s?(rupees|lakh|crore))/gi);
  if (slug === 'website-cost-small-business-india') { // owner-supplied market ranges (2026-12): allowed here only as 'typical market ranges, not quotes', with Pride Hire's own starting price
    const all = body + JSON.stringify(faq);
    ok(`${slug}: price figures are labelled typical market ranges, not quotes`, /typical market ranges, not quotes/.test(body) && /general market ranges for India, not quotes/.test(body) && /start from ₹14,999/.test(body));
    ok(`${slug}: the four market ranges are in the table`, ['₹8,000–25,000', '₹20,000–75,000', '₹35,000–1,50,000+', '₹1,00,000+'].every((r) => body.includes(r)) && !all.includes('[CONFIRM]'));
  } else ok(`${slug}: no price figures (use [CONFIRM])`, !money, money && money.join(','));
  const stat = (body + JSON.stringify(faq)).match(/\b\d{2,3}\s?%|\b\d+(\.\d+)?x\b/g);
  ok(`${slug}: no percentages or multipliers (no made-up statistics)`, !stat, stat && stat.join(','));
  for (const m of (body + JSON.stringify(faq)).matchAll(/[^.\n|]*\[CONFIRM\][^.\n|]*/g)) confirms.push(`${slug}: ${m[0].trim().slice(0, 110)}`);
}
console.log('\n[CONFIRM] markers (' + confirms.length + '):\n' + confirms.join('\n'));
console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED');
process.exit(fails ? 1 : 0);
