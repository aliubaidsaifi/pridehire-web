// India mega menu (owner spec 2026-12): four columns, each a hub plus plain links. A link goes to a real page where one exists, otherwise to an anchor (#id) on the hub page,
// on the section card that describes it (the card `id`s are set in the hub's data: build items in web-development.js, deliverables in graphic-design / marketing / branding).
// scripts/test-services.js checks that every anchor below exists on its hub page, so the menu has no dead links.
const web = '/services/web-development';
const design = '/services/graphic-design';
const marketing = '/services/marketing';
const branding = '/services/branding';

module.exports = [
  { href: web, label: 'Web & Automation', items: [
    { label: 'Business websites', href: `${web}#business-websites` },
    { label: 'E-commerce', href: `${web}#e-commerce` },
    { label: 'Landing pages', href: `${web}#landing-pages` },
    { label: 'Web applications', href: `${web}#web-applications` },
    { label: 'Business automation', href: `${web}/business-automation` },
  ] },
  { href: design, label: 'Graphic Design', items: [
    { label: 'Visiting cards', href: `${design}#visiting-cards` },
    { label: 'Flex & banners', href: `${design}#flex-banners` },
    { label: 'Brochures', href: `${design}#brochures` },
    { label: 'Social media posts', href: `${design}#social-media-posts` },
    { label: 'Menu cards', href: `${design}#menu-cards` },
  ] },
  { href: marketing, label: 'Marketing', items: [
    { label: 'SEO', href: `${marketing}/seo` },
    { label: 'Google Ads', href: `${marketing}/google-ads` },
    { label: 'Meta Ads', href: `${marketing}/meta-ads` },
    { label: 'Social media management', href: `${marketing}#social-media-management` },
    { label: 'AI search (GEO)', href: `${marketing}#ai-search` },
  ] },
  { href: branding, label: 'Branding', items: [
    { label: 'Logo design', href: `${branding}#logo-design` },
    { label: 'Brand identity', href: `${branding}#brand-identity` },
    { label: 'Packaging', href: `${branding}#packaging` },
    { label: 'Company profile', href: `${branding}#company-profile` },
  ] },
];
