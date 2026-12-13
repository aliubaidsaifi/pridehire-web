import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icons';
import WhatsAppLink from '@/components/WhatsAppLink';
import { Sec } from '@/components/service/Sections';
import { WebPageSchema } from '@/components/Schema';
import C from '@/content/cities';
import { indexCopy, copyOf } from '@/lib/city-pages';
import { buildSaService } from '@/lib/sa-services';
import { buildMetadata } from '@/lib/seo';
import { waLink } from '@/lib/markets';

// Index page of a Saudi city series (/sa/en/website-design, /sa/ar/website-design draft): a short answer, one card per city page and a link to the parent service.
// Renders only when the parent service page can render in this language (the same gate as the city pages).
export function cityIndexMetadata(key, lang) {
  const i = C.SA_INDEX[key];
  if (!buildSaService(i.base, lang)) return {};
  const c = indexCopy(key, lang);
  return buildMetadata({ title: c.metaTitle, description: c.description, path: i.paths[lang], market: 'sa', locale: lang });
}

export default function CityIndex({ indexKey, lang = 'en' }) {
  const idx = C.SA_INDEX[indexKey];
  const parent = buildSaService(idx.base, lang);
  if (!parent) notFound();
  const c = indexCopy(indexKey, lang);
  const ar = lang === 'ar';
  const pages = C.SA_PAGES.filter((p) => p.service === idx.service);
  const parentCrumb = parent.crumbs[parent.crumbs.length - 1];
  const wa = waLink('sa');
  return (
    <>
      <WebPageSchema type="CollectionPage" path={idx.paths[lang]} name={c.title} crumbName={c.crumb} description={c.description} locale={ar ? 'ar-SA' : 'en-SA'} />
      <section className="svc-hero pb-14 pt-32 text-center lg:pb-16 lg:pt-44">
        <div className="container-site">
          <nav aria-label={ar ? 'مسار التنقل' : 'Breadcrumb'} className="mb-8 text-sm font-semibold text-muted">
            <ol className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
              <li><Link href={parent.homeHref} className="hover:text-ink hover:underline">{ar ? 'الرئيسية' : 'Home'}</Link></li>
              <li aria-hidden className="text-muted/50">/</li>
              <li aria-current="page" className="text-ink">{c.crumb}</li>
            </ol>
          </nav>
          <p className="eyebrow justify-center">{c.eyebrow}</p>
          <h1 className="svc-h1 mt-5 text-ink">{c.title}</h1>
          <p className="lead mx-auto mt-6 max-w-2xl">{c.answer}</p>
        </div>
      </section>
      <Sec tone="white" id="cities" labelledby="cities-title">
        <h2 id="cities-title" className="h2">{c.pickLead}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {pages.map((p) => {
            const cc = copyOf(p, lang);
            const cityName = C.SA_CITY[p.city][lang];
            return (
              <Link key={p.key} href={p.paths[lang]} className="svc-card svc-card-hover group flex h-full flex-col p-6">
                <h3 className="h3 text-ink group-hover:text-accent-ink-dark">{c.cardCta} {cityName}</h3>
                <p className="mt-3 flex-1 text-sm text-muted">{p[lang].cityContext}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink">{cc.crumb}<Icon name="arrow" className="h-4 w-4 rtl:-scale-x-100" /></span>
              </Link>
            );
          })}
        </div>
        <p className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 text-base text-muted">
          <span>{c.parentLead} <Link href={parentCrumb.path} className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink">{c.parentLabel}</Link></span>
          <WhatsAppLink href={wa} location="city_index" className="btn-dark">{parent.labels.whatsapp || (ar ? 'راسلنا على واتساب' : 'Message us on WhatsApp')}</WhatsAppLink>
        </p>
      </Sec>
    </>
  );
}
