'use client';

import { useEffect, useId, useState } from 'react';
import { waLink } from '@/lib/markets';
import { track } from '@/lib/track';
import { currentMarket } from '@/lib/lead-market';
import { validateLead, MESSAGES } from '@/lib/lead-validation';
import BRAND from '@/lib/brand';

const input = 'w-full rounded-xl border border-line bg-paper px-4 py-3 text-[0.95rem] text-ink placeholder:text-ink/40 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10';
const bad = 'border-red-400 focus:border-red-500 focus:ring-red-100';

// Paid landing-page lead form. Validation (lib/lead-validation.js, also applied by /api/contact): name and phone are required, email is optional but must be valid if given,
// whitespace-only values count as empty, and each problem is shown inline next to its field. The submit button stays disabled until the page has hydrated, because
// before that the browser would submit the form natively (a GET to this same page with the visitor's details in the address bar) instead of running this code.
// variant 'inline' (home page closing block, on a dark panel): name, phone and a service choice in one compact row; same validation, same /api/contact call, same Lead + SubmitForm events.
// `services` = the service names offered in the select. The default variant (the /lp pages) is unchanged.
// `labels` (inline variant only) replaces the English texts, so the Saudi Arabic home can show the same form in Arabic: { aria, name, phone, service, submit, sending,
// thanks ('{name}' is replaced), thanksBody, sendError, errors: { <lib/lead-validation MESSAGES key>: text } }.
const L_EN = { aria: 'Quick enquiry', name: 'Your name *', phone: 'Phone number *', service: 'Service (optional)', submit: BRAND.cta.submit, sending: 'Sending…', thanks: 'Thank you, {name}!', thanksBody: `We’ve received your enquiry and will get back to you ${BRAND.replyTime}.`, sendError: 'Couldn’t send. Call or WhatsApp us instead.', errors: {} };
const tr = (L, msg) => { const k = Object.keys(MESSAGES).find((x) => MESSAGES[x] === msg); return (k && L.errors[k]) || msg; };
const trAll = (L, errs) => Object.fromEntries(Object.entries(errs).map(([k, v]) => [k, tr(L, v)]));

export default function LeadForm({ service: serviceProp = '', variant = 'card', services = [], labels, defaultService = '', onCoral = false }) {
  const inline = variant === 'inline';
  const L = { ...L_EN, ...(labels || {}) };
  const uid = useId();
  const [f, setF] = useState({ name: '', email: '', phone: '', message: '', website: '', service: defaultService });
  const service = inline ? (f.service || 'Home page enquiry') : serviceProp;
  const [status, setStatus] = useState('idle');
  const [errors, setErrors] = useState({});
  const [sendError, setSendError] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const u = (k) => (e) => { setF((s) => ({ ...s, [k]: e.target.value })); if (errors[k] || errors.contact) setErrors((x) => ({ ...x, [k]: undefined, contact: undefined })); };

  const submit = async (e) => {
    e.preventDefault();
    const check = validateLead(f, { requirePhone: true });
    if (!check.ok) { setErrors(trAll(L, check.errors)); setSendError(''); return; }
    setErrors({}); setSendError(''); setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: f.name.trim(), email: f.email.trim(), phone: f.phone.trim(), company: '',
          projectType: service, budget: '',
          message: `${inline ? 'Home page' : 'Landing page'}: ${service}\nPhone: ${f.phone.trim()}\n\n${f.message.trim() || 'No message'}`,
          website: f.website, market: currentMarket(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 400 && data.errors) { setErrors(trAll(L, data.errors)); setStatus('idle'); return; }
      if (!res.ok || !data.ok) throw new Error();
      setStatus('sent');
      track('Lead', { label: service, service });
      track('SubmitForm', { label: service, service });
    } catch { setStatus('error'); setSendError(L.sendError); }
  };

  if (status === 'sent' && inline) {
    return (
      <div className={`mx-auto max-w-xl rounded-lg p-6 text-center ${onCoral ? 'border border-ink/15 bg-white/40 text-ink' : 'border border-white/20 bg-white/10 text-white'}`} role="status">
        <p className={`h3 ${onCoral ? 'text-ink' : 'text-white'}`}>{L.thanks.replace('{name}', f.name.trim().split(' ')[0])}</p>
        <p className={`mt-2 ${onCoral ? 'text-ink' : 'text-white/80'}`}>{L.thanksBody}</p>
      </div>
    );
  }

  if (status === 'sent') {
    return (
      <div className="grid min-h-[300px] place-items-center rounded-3xl border border-line bg-white p-8 text-center">
        <div>
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-accent text-3xl text-white">✓</div>
          <h3 className="mt-5 font-display text-2xl font-semibold text-ink">Thank you, {f.name.trim().split(' ')[0]}!</h3>
          <p className="mt-2 text-pretty text-muted">We’ve received your enquiry and will get back to you {BRAND.replyTime}. For anything urgent, {BRAND.cta.whatsapp} anytime.</p>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">Message us on WhatsApp</a>
        </div>
      </div>
    );
  }

  const missing = errors.name || errors.phone ? (!f.name.trim() && !f.phone.trim() ? 'Please add your name and phone number.' : '') : '';
  const field = (k) => ({ id: `${uid}-${k}`, 'aria-invalid': errors[k] || (k !== 'name' && errors.contact) ? 'true' : undefined, 'aria-describedby': errors[k] ? `${uid}-${k}-err` : undefined });
  const err = (k) => errors[k] && <p id={`${uid}-${k}-err`} role="alert" className="mt-1.5 text-sm text-red-600">{errors[k]}</p>;

  if (inline) {
    const fld = 'h-12 w-full rounded-md border border-ink/10 bg-white px-4 text-sm text-ink placeholder:text-ink-500 outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/30';
    const e = onCoral ? 'mt-1.5 text-start text-sm font-semibold text-ink' : 'mt-1.5 text-start text-sm text-red-300';
    return (
      <form onSubmit={submit} noValidate className="mx-auto w-full max-w-4xl" aria-label={L.aria}>
        <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={u('website')} className="absolute -left-[9999px] h-0 w-0 opacity-0" />
        <div className="grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto]">
          <div>
            <label htmlFor={`${uid}-name`} className="sr-only">{L.name.replace(' *', '')}</label>
            <input type="text" {...field('name')} autoComplete="name" value={f.name} onChange={u('name')} placeholder={L.name} className={fld} />
            {errors.name && <p id={`${uid}-name-err`} role="alert" className={e}>{errors.name}</p>}
          </div>
          <div>
            <label htmlFor={`${uid}-phone`} className="sr-only">{L.phone.replace(' *', '')}</label>
            <input type="tel" {...field('phone')} autoComplete="tel" inputMode="tel" value={f.phone} onChange={u('phone')} placeholder={L.phone} className={fld} />
            {errors.phone && <p id={`${uid}-phone-err`} role="alert" className={e}>{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor={`${uid}-service`} className="sr-only">{L.service.split(' (')[0]}</label>
            <select id={`${uid}-service`} value={f.service} onChange={u('service')} className={fld}>
              <option value="">{L.service}</option>
              {services.map((x) => <option key={x} value={x}>{x}</option>)}
            </select>
          </div>
          <button type="submit" disabled={!ready || status === 'sending'} className={`${onCoral ? 'btn-dark' : 'btn-primary'} disabled:opacity-70`}>{status === 'sending' ? L.sending : L.submit}</button>
        </div>
        {errors.contact && <p role="alert" className={e}>{errors.contact}</p>}
        {sendError && <p role="alert" className={e}>{sendError}</p>}
      </form>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-lg border border-line-warm bg-white p-6 shadow-lift sm:p-8">
      <h2 className="font-display text-xl font-semibold tracking-tight text-ink">Get your free quote</h2>
      <p className="mt-1.5 text-sm text-muted">Fill this in and we’ll call you back {BRAND.replyTime}.</p>
      <div className="mt-5 space-y-4">
        <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={u('website')} className="absolute -left-[9999px] h-0 w-0 opacity-0" />
        {missing && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{missing}</p>}
        <div>
          <input type="text" {...field('name')} autoComplete="name" value={f.name} onChange={u('name')} placeholder="Your name *" className={`${input} ${errors.name ? bad : ''}`} />
          {err('name')}
        </div>
        <div>
          <input type="tel" {...field('phone')} autoComplete="tel" inputMode="tel" value={f.phone} onChange={u('phone')} placeholder="Phone number *" className={`${input} ${errors.phone ? bad : ''}`} />
          {err('phone')}
        </div>
        <div>
          <input type="email" {...field('email')} autoComplete="email" value={f.email} onChange={u('email')} placeholder="Email (optional)" className={`${input} ${errors.email ? bad : ''}`} />
          {err('email')}
        </div>
        {errors.contact && <p role="alert" className="text-sm text-red-600">{errors.contact}</p>}
        <textarea rows={3} value={f.message} onChange={u('message')} placeholder="What do you need? (optional)" className={`${input} resize-none`} />
        {errors.message && <p role="alert" className="text-sm text-red-600">{errors.message}</p>}
        {sendError && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{sendError}</p>}
        <button type="submit" disabled={!ready || status === 'sending'} className="btn-primary w-full disabled:opacity-70">
          {status === 'sending' ? 'Sending…' : BRAND.cta.submit}
        </button>
        <p className="text-center text-xs text-muted">No spam. Your details stay private.</p>
      </div>
    </form>
  );
}
