// Footer entry link into the New Zealand pages (the five NZ landing pages are in the sitemap; without one crawlable link they would be orphans).
// Shown in the main-site English footer only (never on Saudi pages, Arabic pages, or the NZ pages themselves, which link to each other in LocalPage).
export const NZ_ENTRY = { href: '/nz/web-design-auckland', label: 'New Zealand' };

export function nzFooterLink({ market = 'global', locale = 'en' } = {}) {
  if (market !== 'global' || locale !== 'en') return null;
  return NZ_ENTRY;
}
