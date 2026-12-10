'use client';

import { useEffect, useState } from 'react';
import { SITE, SERVICES } from '@/lib/site';
import { contactFor, waLink, telLink, getMarket } from '@/lib/markets';
import { track } from '@/lib/track';
import { currentMarket } from '@/lib/lead-market';
import { validPhone, MESSAGES, MESSAGES_AR } from '@/lib/lead-validation';
import '../app/sa-home.css';
import BRAND from '@/lib/brand';

const inputCls = 'w-full rounded-xl border border-line bg-paper px-4 py-3 text-[0.95rem] text-ink placeholder:text-ink/40 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10';

const inputGlobal = 'w-full rounded-md border border-line-warm bg-paper px-4 py-3 text-[0.95rem] text-ink placeholder:text-ink-500 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/20';

const ICONS = {
  call: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />,
  mail: <path d="M4 6h16v12H4zM4 7l8 6 8-6" />,
  wa: <path d="M12 3a9 9 0 00-7.8 13.5L3 21l4.6-1.2A9 9 0 1012 3z" />,
};

// Saudi page: the service list matches the Saudi service set. VALUES stay English (they are what we receive by email); labels come from the content page.
const SA_OPTIONS = [
  { value: 'Website & Software Development', key: 'service.c1' },
  { value: 'SEO & Digital Growth', key: 'service.c2' },
  { value: 'Performance Marketing & Lead Generation', key: 'service.c3' },
  { value: 'Creative & Branding Solutions', key: 'service.c4' },
];

function cardsFor(market, S) {
  const c = contactFor(market);
  const cards = [
    { id: 'call', label: S('card.call', 'Call us'), value: c.display, href: telLink(market), icon: ICONS.call },
    { id: 'email', label: S('card.email', 'Email'), value: SITE.contactEmail, href: `mailto:${SITE.contactEmail}`, icon: ICONS.mail },
    { id: 'whatsapp', label: S('card.whatsapp', 'WhatsApp'), value: S('card.whatsapp.value', 'Chat with us'), href: waLink(market), icon: ICONS.wa },
  ];
  return cards;
}

function Field({ label, req, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-ink">{label}{req && <span className="text-accent-ink"> *</span>}</span>
      {children}
    </label>
  );
}

// `strings` (Saudi pages only): the text of content/sa/contact.json in the page language. The global page passes none and keeps its own wording.
export default function ContactPage({ market = 'global', strings = null }) {
  const sa = market === 'sa';
  const S = (k, d) => (strings && strings[k] != null ? strings[k] : d);
  const CARDS = cardsFor(market, S);
  const ic = sa ? inputCls : inputGlobal;
  const serviceList = sa ? SA_OPTIONS : SERVICES.map((x) => ({ value: x.title, label: x.title }));
  const [f, setF] = useState({ name: '', email: '', phone: '', service: serviceList[0].value, message: '', website: '' });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false); // the submit button stays disabled until hydration: before that the browser would submit the form natively (a GET to this page with the details in the address bar)
  useEffect(() => setReady(true), []);
  useEffect(() => { // ?service=<name> (the pricing cards' "Get exact quote" buttons) preselects that service when it is in the list
    const want = new URLSearchParams(window.location.search).get('service');
    if (want && serviceList.some((o) => o.value === want)) setF((s) => ({ ...s, service: want }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const u = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!sa) {
      // India / global: name, phone and a message are required; email is optional but must be valid when given (same rule as the landing-page form).
      if (!f.name.trim() || !f.phone.trim() || !f.message.trim()) { setError('Please fill in your name, phone number and a short message.'); return; }
      if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) { setError('That email address doesn’t look right.'); return; }
    } else {
      if (!f.name.trim() || !f.email.trim() || !f.message.trim()) { setError(S('err.required', 'Please fill in your name, email and a short message.')); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) { setError(S('err.email', 'That email doesn’t look right.')); return; }
    }
    if (f.phone.trim() && !validPhone(f.phone)) { setError(S('err.phone', document.documentElement.lang.startsWith('ar') ? MESSAGES_AR.phoneInvalid : MESSAGES.phoneInvalid)); return; }
    setError(''); setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: f.name.trim(), email: f.email.trim(), phone: f.phone.trim(), company: '', projectType: f.service, budget: '', message: `Phone: ${f.phone || '—'}\n\n${f.message}`, website: f.website, market: sa ? 'sa' : currentMarket() }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 400 && data.error && !sa) { setStatus('idle'); setError(data.error); return; }
      if (!res.ok || !data.ok) throw new Error();
      setStatus('sent');
      track('Contact', { label: f.service, service: f.service });
      track('SubmitForm', { label: f.service, service: f.service });
    } catch { setStatus('error'); setError(S('err.send', 'Couldn’t send right now. Email us at {email}.').replace('{email}', SITE.contactEmail)); }
  };

  const cardsEl = (
    <>
              {CARDS.map((c) => (
                <a key={c.id} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                  onClick={() => {
                    if (c.id === 'whatsapp') track('WhatsAppClick', { location: 'contact' });
                    else if (c.id === 'call') track('PhoneClick', { location: 'contact' });
                    else if (c.id === 'email') track('EmailClick', { location: 'contact' });
                  }}
                  className={sa ? 'group flex items-center gap-4 rounded-3xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift' : 'svc-card svc-card-hover group flex items-center gap-4 p-4'}>
                  <span className={`grid h-12 w-12 shrink-0 place-items-center transition-colors duration-300 ${sa ? 'rounded-2xl bg-paper text-ink group-hover:bg-accent group-hover:text-white' : 'rounded-md bg-accent-soft text-accent-ink group-hover:bg-accent group-hover:text-ink'}`}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">{c.icon}</svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted">{c.label}</span>
                    <span dir={c.id === 'whatsapp' ? undefined : 'ltr'} className={`mt-0.5 block break-words font-display text-lg font-semibold text-ink ${c.id === 'whatsapp' ? '' : 'rtl:text-end'}`}>{c.value}</span>
                  </span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent rtl:-scale-x-100 rtl:group-hover:-translate-x-1"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              ))}
    </>
  );
  const formEl = (
    <>
              <div className="mt-6">
                {status === 'sent' ? (
                        <div className="grid min-h-[300px] place-items-center text-center">
                          <div>
                            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-accent text-2xl text-white">✓</div>
                            <h3 className="mt-5 font-display text-2xl font-semibold text-ink">{S('sent.title', 'Message sent')}</h3>
                            <p className="mt-2 text-muted">{strings ? S('sent.body').replace('{name}', f.name.split(' ')[0] || S('sent.fallback', '')) : <>Thanks, {f.name.split(' ')[0] || 'there'}. We&apos;ll reply {BRAND.replyTime}.</>}</p>
                          </div>
                        </div>
                      ) : (
                        <form onSubmit={submit} noValidate className="space-y-5">
                          <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={u('website')} className="absolute -left-[9999px] h-0 w-0 opacity-0" />
                          <div className="grid gap-5 sm:grid-cols-2">
                            <Field label={S('form.name', 'Your name')} req><input type="text" value={f.name} onChange={u('name')} className={ic} placeholder={S('form.name.ph', 'Jane Smith')} /></Field>
                            <Field label={sa ? S('form.email', 'Email') : 'Email (optional)'} req={sa}><input type="email" dir="ltr" value={f.email} onChange={u('email')} className={ic} placeholder={S('form.email.ph', 'you@business.com')} /></Field>
                          </div>
                          <div className="grid gap-5 sm:grid-cols-2">
                            <Field label={S('form.phone', 'Phone')} req={!sa}><input type="tel" dir="ltr" value={f.phone} onChange={u('phone')} className={ic} placeholder={sa ? '+966 ...' : '+91 ...'} /></Field>
                            <Field label={S('form.service', 'Service')}>
                              <select value={f.service} onChange={u('service')} className={ic}>
                                {serviceList.map((o) => <option key={o.value} value={o.value}>{o.key ? S(o.key, o.value) : o.label}</option>)}
                              </select>
                            </Field>
                          </div>
                          <Field label={S('form.message', 'Message')} req><textarea rows={5} value={f.message} onChange={u('message')} className={`${ic} resize-none`} placeholder={S('form.message.ph', 'What are you looking to achieve?')} /></Field>
                          {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}
                          <button type="submit" disabled={!ready || status === 'sending'} className="btn-primary w-full disabled:opacity-70">
                            {status === 'sending' ? S('form.sending', 'Sending…') : S('form.submit', BRAND.cta.submit)}
                          </button>
                          <p className="text-center text-xs text-muted">{strings ? S('form.privacy') : `We reply ${BRAND.replyTime}. Your details stay private.`}</p>
                        </form>
                      )}
              </div>
    </>
  );

  if (!sa) {
    // India / global: split hero (heading + contact cards | form card), warm hero background, cream borders.
    return (
      <section className="svc-hero pb-16 pt-32 lg:pb-24 lg:pt-44">
        <div className="container-site grid items-start gap-12 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="eyebrow">Contact</p>
            <h1 className="svc-h1 mt-5 text-ink">
              <span className="line">Let&apos;s talk about{' '}</span>
              <span className="line accent">your business.</span>
            </h1>
            <p className="lead mt-6 max-w-xl">Call, email or WhatsApp, whatever is easiest. We reply {BRAND.replyTime}.</p>
            <div className="mt-8 space-y-3">{cardsEl}</div>
            <p className="mt-5 text-sm text-muted">{getMarket('global').hoursLabel}</p>
          </div>
          <div className="rounded-lg border border-line-warm bg-white p-6 shadow-lift sm:p-8">
            <h2 className="h3 text-ink">{S('form.title', 'Tell us what you need')}</h2>
            {formEl}
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <div className="ph3">
          <section className="hero svc-hero"><div className="wrap">
            <span className="label sa-enter"><span className="dm"><svg viewBox="0 0 24 24" aria-hidden><path d="M12 1.5L22.5 12 12 22.5 1.5 12z" /></svg></span>{S('eyebrow')}</span>
            <h1 className="h1 sa-enter" style={{ '--d': '60ms', maxWidth: '20ch' }}>{S('h1.pre')} {S('h1.accent')}</h1>
            <p className="lead sa-enter" style={{ '--d': '120ms', maxWidth: '40rem' }}>{S('intro')}</p>
            {S('remote') && <p className="lead sa-enter" style={{ '--d': '160ms', maxWidth: '40rem', fontSize: '0.9375rem', marginTop: 10 }}>{S('remote')}</p>}
          </div></section>
        </div>

      <section className="pt-10 pb-14 sm:pb-20">
        <div className="container-px">
          <div className="mx-auto grid max-w-5xl items-start gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
            <div className="space-y-3">{cardsEl}</div>
            <div className="rounded-4xl border border-line bg-white p-6 shadow-soft sm:p-8">
              <h2 className="font-display text-2xl font-semibold tracking-tightest text-ink">{S('form.title', 'Tell us what you need')}</h2>
              {formEl}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
