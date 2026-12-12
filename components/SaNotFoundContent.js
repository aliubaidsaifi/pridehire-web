import Link from 'next/link';
import Icon from '@/components/Icons';
import { saNav } from '@/lib/sa-nav';
import { copyFor } from '@/lib/sa-home-copy';

// 404 for the Saudi pages (/sa/en/*, /sa/ar/*): same design as the India 404, but every link stays inside /sa/<lang>, labels are in the page language
// (Arabic is a DRAFT from lib/sa-home-copy.js) and the shell around it carries the Saudi phone. Links to pages that cannot render here are dropped (saNav).
export default function SaNotFoundContent({ lang = 'en' }) {
  const c = copyFor(lang);
  const nav = saNav(lang);
  const home = nav.homeHref;
  const extra = [nav.company, nav.blog, nav.contact].filter(Boolean);
  return (
    <section className="svc-hero grid min-h-[70vh] place-items-center px-6 pb-20 pt-40 text-center">
      <div>
        <div aria-hidden dir="ltr" className="text-[7rem] font-bold leading-none tracking-tight text-ink-200 sm:text-[10rem]">404</div>
        <h1 className="h1 mt-4 text-ink">{c.nfTitle}</h1>
        <p className="lead mx-auto mt-4 max-w-md">{c.nfBody}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href={home} className="btn-dark">{c.nfHome}<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></Link>
          {nav.services && <Link href={nav.services.href} className="btn-ghost">{c.nfServices}</Link>}
        </div>
        {extra.length > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
            {extra.map((l) => <Link key={l.href} href={l.href} className="link-underline hover:text-ink">{l.label}</Link>)}
          </div>
        )}
      </div>
    </section>
  );
}
