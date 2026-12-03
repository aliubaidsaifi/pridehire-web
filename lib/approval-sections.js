// Approval sections shared by scripts/content-approve-manifest.js (the approval tool) and scripts/build-review-pack.js (the owner's review pack), so the hash
// shown in the pack is exactly the hash the tool asks for. CommonJS so both node scripts and Next can load it.
const crypto = require('crypto');
const sha = (s) => crypto.createHash('sha256').update(String(s), 'utf8').digest('hex');
const HUB_SECTIONS = {
  hero: ['meta.title', 'meta.description', 'h1', 'answer', 'hero.label', 'hero.chips', 'hero.tiles', 'cta.text', 'cta.secondary.text', 'cta.whatsapp.text'],
  what: ['what.label', 'what.title', 'what.body', 'what.problems'],
  categories: ['categories.title', 'categories.intro', ...[1, 2, 3, 4].flatMap((n) => [`cat.${n}.title`, `cat.${n}.positioning`, `cat.${n}.items`, `cat.${n}.links`])],
  usecases: ['usecases.label', 'usecases.title', 'usecases.intro', 'usecases.items'],
  why: ['why.label', 'why.title', 'why.lead', 'why.items'],
  faq: ['faq.label', 'faq.title', 'faq.side', ...[1, 2, 3, 4, 5].flatMap((n) => [`sections.${n}.heading`, `sections.${n}.answer`])],
  closing: ['closing.title', 'closing.sub'],
};
// hub: the seven homepage sections. Any other page: `all` (every English field with text) and `draft` (only the fields still in draft: the re-drafted ones).
function sectionsOf(page) {
  if (page.id === 'hub') return HUB_SECTIONS;
  const withText = Object.keys(page.fields).filter((k) => page.fields[k].en && page.fields[k].en.text);
  return { all: withText, draft: withText.filter((k) => page.fields[k].en.reviewStatus === 'draft') };
}
const liveKeys = (page, keys) => keys.filter((k) => page.fields[k] && page.fields[k].en.text);
const hashOf = (page, keys) => sha(liveKeys(page, keys).map((k) => `${k}\t${sha(page.fields[k].en.text)}`).join('\n') + '\n');
module.exports = { sha, HUB_SECTIONS, sectionsOf, liveKeys, hashOf };
