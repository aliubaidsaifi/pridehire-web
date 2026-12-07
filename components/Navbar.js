'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/Logo';
import Icon from '@/components/Icons';
import { track, trackWhatsApp } from '@/lib/track';

const SERVICE_ICONS = { 'website-development': 'code', 'graphic-design': 'palette', 'business-automation': 'automation', 'meta-ads': 'megaphone', 'google-ads': 'chart', seo: 'search' };

function Chevron({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`h-4 w-4 ${className}`} aria-hidden>
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Mega menu (desktop): opens on hover AND on keyboard focus (focus-within). items: [{ href, label, desc?, slug? }], allHref: the services hub.
function MegaMenu({ items, allHref, allLabel }) {
  return (
    <div className="invisible absolute start-1/2 top-full z-50 w-[min(92vw,880px)] -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-all duration-base ease-brand group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
      <div className="rounded-lg border border-line bg-white p-3 shadow-lift">
        <ul className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="flex gap-3 rounded-md p-3 transition-colors hover:bg-paper">
                <span className="icon-chip shrink-0"><Icon name={SERVICE_ICONS[s.slug] || 'grid'} className="h-5 w-5" /></span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink">{s.label}</span>
                  {s.desc && <span className="mt-1 line-clamp-2 block text-xs text-muted">{s.desc}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {allHref && allLabel && (
          <div className="mt-2 border-t border-line px-3 pt-3 pb-1">
            <Link href={allHref} className="inline-flex items-center gap-2 text-sm font-semibold text-accent-ink hover:text-accent-ink-dark">{allLabel} <Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
          </div>
        )}
      </div>
    </div>
  );
}

// Language switch (Saudi pages): same page in the other language, else the other language's home.
function LangSwitch({ sw, className = '', onClick }) {
  const pathname = usePathname() || '';
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  const pair = sw.pairs.find((p) => p.en === clean || p.ar === clean);
  const href = pair ? pair[sw.lang] : sw.home;
  return (
    <Link href={href} hrefLang={sw.lang === 'ar' ? 'ar-SA' : 'en-SA'} lang={sw.lang} onClick={onClick} prefetch={false}
      className={`inline-flex min-h-10 items-center gap-2 rounded-pill border border-line bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-ink/30 ${className}`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-accent" aria-hidden><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" strokeLinecap="round" /></svg>
      {sw.label}
    </Link>
  );
}

// On Saudi pages the audit and contact links go to the Saudi (+966 only) pages.
const SA_PATHS = { '/free-audit': '/sa/en/free-audit', '/contact': '/sa/en/contact' };

// saNav (Saudi pages only, from lib/sa-nav.js): the Saudi service set, linking only to /sa pages. The global site uses NAV + SERVICES.
// nav / services / ctaLabel / whatsappHref come from the server (RootShell) as props, so the large lib/site.js data module is not shipped inside this client component's bundle.
export default function Navbar({ market = 'global', saNav = null, nav: NAV = [], services: SERVICES = [], ctaLabel = '', whatsappHref = '' }) {
  const sa = market === 'sa' && !!saNav;
  const pathname = usePathname() || '/';
  const to = (href) => (market === 'sa' && SA_PATHS[href]) || href;
  // Saudi dropdown = the four approved categories when their hubs can render, otherwise the individual Saudi services.
  const dropItems = sa ? (saNav.categories && saNav.categories.length ? saNav.categories : saNav.items) : SERVICES.map((s) => ({ href: `/services/${s.slug}`, slug: s.slug, label: s.title, desc: s.outcome }));
  const navItems = sa
    ? [saNav.company, saNav.services && { label: saNav.services.label, href: saNav.services.href, hasDropdown: dropItems.length > 0 }, saNav.blog, saNav.contact].filter(Boolean) // same order as the India nav: Company, Services, Blog, Contact (no Portfolio: no Saudi work to show)
    : NAV;
  const cta = sa ? saNav.cta : { label: ctaLabel, href: to('/free-audit') };
  const servicesHref = sa ? (saNav.services && saNav.services.href) : '/services';
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // active link: exact match for a home route, otherwise the route or any page below it
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  const isHome = (h) => h === '/' || h === '/sa/en' || h === '/sa/ar';
  const active = (href) => { const h = sa ? href : to(href); return isHome(h) ? clean === h : clean === h || clean.startsWith(`${h}/`); };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) document.documentElement.setAttribute('data-menu-open', ''); else document.documentElement.removeAttribute('data-menu-open'); // hides the floating WhatsApp button
    return () => { document.body.style.overflow = ''; document.documentElement.removeAttribute('data-menu-open'); };
  }, [open]);

  useEffect(() => { setOpen(false); }, [pathname]);

  const waClick = (where) => () => { try { trackWhatsApp({ location: where }); } catch { /* ignore */ } };
  const linkBase = 'relative flex items-center gap-1 rounded-pill px-4 py-2 text-sm font-semibold transition-colors';

  return (
    // Sticky (fixed): below the 40px utility bar at the very top of the page on desktop, at the top of the window once scrolled.
    <header className={`fixed inset-x-0 z-50 transition-[top] duration-base ease-brand ${scrolled ? 'top-0' : 'top-0 lg:top-10'}`}>
      <div className="border-b border-line bg-white/[0.86] backdrop-blur-xl">
        <nav className="container-site flex h-20 items-center justify-between gap-4" aria-label="Main">
          <Logo href={sa ? saNav.homeHref : '/'} />

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const on = active(item.href);
              return (
                <li key={item.href} className={item.hasDropdown ? 'group relative' : ''}>
                  <Link href={sa ? item.href : to(item.href)} aria-current={on ? 'page' : undefined}
                    className={`${linkBase} ${on ? 'text-accent-ink after:absolute after:inset-x-4 after:-bottom-0.5 after:h-0.5 after:rounded-pill after:bg-accent-ink' : 'text-ink/70 hover:text-ink'}`}>
                    {item.label}
                    {item.hasDropdown && <Chevron className="text-ink/50 transition-transform duration-base group-focus-within:rotate-180 group-hover:rotate-180" />}
                  </Link>
                  {item.hasDropdown && <MegaMenu items={dropItems} allHref={servicesHref} allLabel={sa ? '' : 'View all services'} />}
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            {sa && saNav.switch && <LangSwitch sw={saNav.switch} />}
            {whatsappHref && (
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" onClick={waClick('header')}
                className="grid h-10 w-10 place-items-center rounded-pill border border-line bg-white text-ink transition-colors hover:border-ink/30 hover:text-accent-ink">
                <Icon name="whatsapp" className="h-5 w-5" />
              </a>
            )}
            {cta && <Link href={cta.href} className="btn-primary" onClick={sa ? () => { try { track('QuoteClick', { location: 'header' }); } catch { /* ignore */ } } : undefined}>{cta.label}</Link>}
          </div>

          <button type="button" onClick={() => setOpen((v) => !v)} className="grid h-10 w-10 place-items-center rounded-md border border-line bg-white lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            <span className="relative block h-3 w-4">
              <span className={`absolute start-0 block h-0.5 w-4 bg-ink transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute start-0 top-1.5 block h-0.5 w-4 bg-ink transition-all ${open ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`absolute start-0 block h-0.5 w-4 bg-ink transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </nav>
      </div>

      <div className={`lg:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div className={`container-site overflow-hidden border-b border-line bg-white transition-all duration-base ${open ? 'max-h-[85vh] overflow-y-auto opacity-100' : 'max-h-0 opacity-0'}`}>
          <ul className="flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <li key={item.href}>
                {item.hasDropdown ? (
                  <>
                    <button type="button" onClick={() => setServicesOpen((v) => !v)} aria-expanded={servicesOpen}
                      className="flex w-full items-center justify-between rounded-md px-3 py-3 text-base font-semibold text-ink/80 hover:bg-paper">
                      {item.label}
                      <Chevron className={`transition-transform duration-base ${servicesOpen ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`overflow-hidden transition-all duration-base ${servicesOpen ? 'max-h-96' : 'max-h-0'}`}>
                      <ul className="ms-3 border-s border-line ps-3">
                        {dropItems.map((s) => (
                          <li key={s.href}>
                            <Link href={s.href} onClick={() => setOpen(false)} tabIndex={servicesOpen ? 0 : -1}
                              className="block rounded-sm px-3 py-2.5 text-sm text-ink/70 hover:bg-paper hover:text-accent-ink">
                              {s.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <Link href={sa ? item.href : to(item.href)} onClick={() => setOpen(false)} aria-current={active(item.href) ? 'page' : undefined}
                    className={`block rounded-md px-3 py-3 text-base font-semibold hover:bg-paper ${active(item.href) ? 'text-accent-ink' : 'text-ink/80'}`}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            {sa && saNav.switch && <li className="pt-1"><LangSwitch sw={saNav.switch} onClick={() => setOpen(false)} className="w-full justify-center py-3" /></li>}
            {whatsappHref && <li className="pt-1"><a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={waClick('mobile_menu')} className="btn-ghost w-full"><Icon name="whatsapp" className="h-5 w-5" /> WhatsApp</a></li>}
            {cta && <li className="pt-2">
              <Link href={cta.href} onClick={() => setOpen(false)} className="btn-primary w-full">{cta.label}</Link>
            </li>}
          </ul>
        </div>
      </div>
    </header>
  );
}
