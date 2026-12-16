'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from '@/components/Logo';
import Icon from '@/components/Icons';
import { track, trackWhatsApp } from '@/lib/track';

function Chevron({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`h-4 w-4 ${className}`} aria-hidden>
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Mega menu (owner redesign 2026-12, reference style): four columns. Heading = small uppercase label that links to the hub; under it plain ink links, no icons, no rules.
// The panel is centred under the header with inset-x-0 + mx-auto (direction-neutral: the old start-1/2 + -translate-x-1/2 put it off-screen in RTL). It sits INSIDE the Services <li>, so hover, focus and Tab reach it in DOM order.
// columns: [{ href, label, items: [{ href, label }] }]. Bottom row: hairline + "All services" link (+ an optional highlight link, used by the Saudi menu for restaurants).
function MegaPanel({ columns, allHref, allLabel, highlight, open, onNavigate }) {
  return (
    <div id="mega-services" className={`hidden lg:block absolute inset-x-0 mx-auto top-full z-50 w-[min(94vw,1040px)] pt-3 transition-all duration-base ease-brand ${open ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-1 opacity-0'}`}>
      <div className="rounded-lg border border-line-warm bg-white px-8 pb-5 pt-8 shadow-lift">
        <div className="grid gap-x-8 gap-y-8 lg:grid-cols-4">
          {columns.map((c) => (
            <div key={c.href}>
              <Link href={c.href} onClick={onNavigate} tabIndex={open ? 0 : -1} className="block text-xs font-semibold uppercase tracking-[.08em] text-muted transition-colors hover:text-accent-ink">{c.label}</Link>
              <ul className="mt-5 space-y-5">
                {c.items.map((i) => (
                  <li key={i.href}><Link href={i.href} onClick={onNavigate} tabIndex={open ? 0 : -1} className="block text-base leading-snug text-ink transition-colors hover:text-accent-ink">{i.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {(allHref || highlight) && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line-warm pt-4">
            {allHref && <Link href={allHref} onClick={onNavigate} tabIndex={open ? 0 : -1} className="inline-flex items-center gap-2 text-sm font-semibold text-accent-ink hover:text-accent-ink-dark">{allLabel} <Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>}
            {highlight && <Link href={highlight.href} onClick={onNavigate} tabIndex={open ? 0 : -1} className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent-ink">{highlight.label} <Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>}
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
    <Link href={href} hrefLang={sw.preview ? undefined : sw.lang === 'ar' ? 'ar-SA' : 'en-SA'} lang={sw.lang} onClick={onClick} prefetch={false}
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
export default function Navbar({ market = 'global', saNav = null, nav: NAV = [], serviceColumns = [], ctaLabel = '', whatsappHref = '', logoAr = null }) {
  const sa = market === 'sa' && !!saNav;
  const pathname = usePathname() || '/';
  const to = (href) => (market === 'sa' && SA_PATHS[href]) || href;
  // One column set for both markets. India: content/in/services/menu.js (via RootShell). Saudi: the four approved categories with the pages that can render, else one column of the individual services.
  const columns = sa
    ? (saNav.categories && saNav.categories.length ? saNav.categories.map((c) => ({ href: c.href, label: c.label, items: (c.children || []).map((k) => ({ href: k.href, label: k.label })) })) : (saNav.items && saNav.items.length && saNav.services ? [{ href: saNav.services.href, label: saNav.services.label, items: saNav.items.map((k) => ({ href: k.href, label: k.label })) }] : []))
    : serviceColumns;
  const highlight = sa ? ((saNav.items || []).find((i) => i.id === 'restaurant-digital-menu') || null) : null;
  const allLabel = sa ? (saNav.services ? saNav.services.label : '') : 'All services';
  const navItems = sa
    ? [saNav.company, saNav.services && { label: saNav.services.label, href: saNav.services.href, hasDropdown: columns.length > 0 }, saNav.portfolio, saNav.pricing, saNav.blog, saNav.contact].filter(Boolean) // same order as the India nav: Company, Services, Portfolio, Pricing, Blog, Contact
    : NAV;
  const cta = sa ? saNav.cta : { label: ctaLabel, href: to('/free-audit') };
  const servicesHref = sa ? (saNav.services && saNav.services.href) : '/services';
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState(-1);
  const [mega, setMega] = useState(false); // desktop mega menu: hover, focus and click open it; Esc or leaving closes it
  const closeTimer = useRef(null);
  const skipFocus = useRef(false); // set when Esc returns focus to the toggle, so that focus does not reopen the menu
  const openMega = () => { clearTimeout(closeTimer.current); setMega(true); };
  const hover = { onMouseEnter: () => { clearTimeout(closeTimer.current); setMega(true); }, onMouseLeave: () => { clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setMega(false), 120); }, onFocus: () => { if (skipFocus.current) { skipFocus.current = false; return; } clearTimeout(closeTimer.current); setMega(true); }, onBlur: (e) => { if (!e.currentTarget.contains(e.relatedTarget)) { clearTimeout(closeTimer.current); setMega(false); } } };

  // active link: exact match for a home route, otherwise the route or any page below it
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  const isHome = (h) => h === '/' || h === '/sa/en' || h === '/sa/ar';
  const active = (href) => { const h = sa ? href : to(href); return isHome(h) ? clean === h : clean === h || clean.startsWith(`${h}/`); };

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) document.documentElement.setAttribute('data-menu-open', ''); else document.documentElement.removeAttribute('data-menu-open'); // hides the floating WhatsApp button
    return () => { document.body.style.overflow = ''; document.documentElement.removeAttribute('data-menu-open'); };
  }, [open]);

  useEffect(() => { setOpen(false); setMega(false); }, [pathname]);
  useEffect(() => { if (!mega) return undefined; const k = (e) => { if (e.key === 'Escape') { setMega(false); const t = document.getElementById('mega-toggle'); if (t && !t.contains(document.activeElement) && t !== document.activeElement) { skipFocus.current = true; t.focus(); } } }; document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); }, [mega]);

  const waClick = (where) => () => { try { trackWhatsApp({ location: where }); } catch { /* ignore */ } };
  const linkBase = 'relative flex items-center gap-1 rounded-pill px-4 py-2 text-sm font-semibold transition-colors';

  return (
    // Sticky, top:0 (the utility bar is a normal block above it and scrolls away). The negative bottom margin keeps the page content starting under the header, as before.
    <header className="sticky top-0 z-50 site-header overflow-x-clip">
      <div className="border-b border-line bg-white/95 backdrop-blur-xl">
        <nav className="container-site flex h-20 items-center justify-between gap-4" aria-label="Main">
          <Logo href={sa ? saNav.homeHref : '/'} ar={logoAr} />

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const on = active(item.href);
              return (
                <li key={item.href} {...(item.hasDropdown ? hover : {})}>
                  <div className="relative">
                  <Link href={sa ? item.href : to(item.href)} aria-current={on ? 'page' : undefined}
                    className={`${linkBase} ${item.hasDropdown ? 'pe-7' : ''} ${on ? 'text-accent-ink after:absolute after:inset-x-4 after:-bottom-0.5 after:h-0.5 after:rounded-pill after:bg-accent-ink' : 'text-ink/70 hover:text-ink'}`}>
                    {item.label}
                  </Link>
                  {item.hasDropdown && (
                    <button id="mega-toggle" type="button" aria-expanded={mega} aria-controls="mega-services" aria-label={`${item.label}: ${mega ? 'close' : 'open'} menu`} onClick={() => (mega ? setMega(false) : openMega())}
                      className="absolute end-1.5 top-1/2 grid h-8 w-6 -translate-y-1/2 place-items-center rounded-pill text-ink/50 hover:text-ink">
                      <Chevron className={`transition-transform duration-base ${mega ? 'rotate-180' : ''}`} />
                    </button>
                  )}
                  </div>
                  {item.hasDropdown && columns.length > 0 && <MegaPanel columns={columns} allHref={servicesHref} allLabel={allLabel} highlight={highlight} open={mega} onNavigate={() => setMega(false)} />}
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

      <div className={`absolute inset-x-0 top-full lg:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}>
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
                    <div className={`overflow-hidden transition-all duration-base ${servicesOpen ? 'max-h-[48rem]' : 'max-h-0'}`}>
                      <ul className="ms-3 ps-3">
                        {columns.map((c, gi) => (
                          <li key={c.href} className="border-b border-line-warm last:border-b-0">
                            <div className="flex items-center justify-between">
                              <Link href={c.href} onClick={() => setOpen(false)} tabIndex={servicesOpen ? 0 : -1} className="block py-3 text-xs font-semibold uppercase tracking-[.08em] text-muted hover:text-accent-ink">{c.label}</Link>
                              <button type="button" onClick={() => setOpenGroup(openGroup === gi ? -1 : gi)} aria-expanded={openGroup === gi} aria-label={c.label} tabIndex={servicesOpen ? 0 : -1} className="grid h-10 w-10 place-items-center text-ink/60">
                                <Chevron className={`transition-transform duration-base ${openGroup === gi ? 'rotate-180' : ''}`} />
                              </button>
                            </div>
                            <ul className={`overflow-hidden transition-all duration-base ${openGroup === gi ? 'max-h-96 pb-3' : 'max-h-0'}`}>
                              {c.items.map((i) => (
                                <li key={i.href}><Link href={i.href} onClick={() => setOpen(false)} tabIndex={servicesOpen && openGroup === gi ? 0 : -1} className="block py-2.5 text-base text-ink hover:text-accent-ink">{i.label}</Link></li>
                              ))}
                            </ul>
                          </li>
                        ))}
                        <li className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-line-warm py-3">
                          <Link href={servicesHref} onClick={() => setOpen(false)} tabIndex={servicesOpen ? 0 : -1} className="py-1 text-sm font-semibold text-accent-ink">{allLabel}</Link>
                          {highlight && <Link href={highlight.href} onClick={() => setOpen(false)} tabIndex={servicesOpen ? 0 : -1} className="py-1 text-sm font-semibold text-ink">{highlight.label}</Link>}
                        </li>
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
