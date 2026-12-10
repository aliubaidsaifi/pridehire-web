'use client';

import Link from 'next/link';
import { PHONES, waLink } from '@/lib/markets';
import SectionHeader from '@/components/SectionHeader';
import WhatsAppLink from '@/components/WhatsAppLink';
import BRAND from '@/lib/brand';

// Closing call to action: a dark rounded panel inside a warm section (shared by the home page and the India inner pages).
// showPhones: the homepage closing block also lists both numbers, labelled by who they serve, and offers WhatsApp next to the audit button.
export default function AuditCTA({ showPhones = false }) {
  return (
    <section className="section bg-paper">
      <div className="container-site">
        <div className="on-dark relative overflow-hidden rounded-lg bg-ink-900 px-6 py-16 text-center sm:px-12 sm:py-24">
          <div aria-hidden className="pointer-events-none absolute -top-28 left-1/2 h-72 w-[560px] -translate-x-1/2 rounded-pill bg-accent/20 blur-3xl" />
          <div className="relative">
            <SectionHeader
              align="center"
              title="Ready to"
              accent="grow your business?"
              lead={`Get a free, honest audit of your website and Google presence — delivered ${BRAND.auditWithin}.`}
              className="!mb-8"
            />
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href="/free-audit" className="btn-primary">{BRAND.cta.nav}</Link>
              {showPhones && <WhatsAppLink href={waLink('global')} location="home_cta" className="btn border-white/30 text-white hover:border-white hover:bg-white/10">WhatsApp us</WhatsAppLink>}
            </div>
            <p className="mt-6 text-center text-xs text-white/60">Free · No obligation · No lock-in</p>
            {showPhones && (
              <div className="mt-8 flex flex-col items-center justify-center gap-3 text-sm text-white/60 sm:flex-row sm:gap-10">
                <p>India &amp; international: <a href={`tel:${PHONES.IN.e164}`} className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">{PHONES.IN.display}</a></p>
                <p>Saudi Arabia: <a href={`tel:${PHONES.SA.e164}`} className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">{PHONES.SA.display}</a></p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
