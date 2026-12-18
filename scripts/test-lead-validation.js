#!/usr/bin/env node
/**
 * Lead-form validation, tested without a browser, a server or the network.
 *   node scripts/test-lead-validation.js
 * Part 1 tests lib/lead-validation.js (the rules shared by the forms and the API routes).
 * Part 2 loads the REAL /api/contact and /api/audit route handlers (their source, with the "@/" and "next/server" imports pointed at the project files) and calls POST
 * with a stand-in for fetch(). BREVO_API_KEY is set to a dummy value so that a request which passed validation WOULD be sent: the stand-in records every attempted
 * send and never contacts anything. Invalid input must give HTTP 400 and zero attempted sends; valid input must be sent exactly once.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');
const root = path.join(__dirname, '..');
let pass = 0, fail = 0;
const ok = (n, c, x = '') => { if (c) pass++; else { fail++; console.log('FAIL  ' + n + (x ? '  [' + String(x).slice(0, 240) + ']' : '')); } };
const url = (p) => pathToFileURL(path.join(root, p)).href;

(async () => {
  const V = await import(url('lib/lead-validation.js'));
  // ---- Part 1: the validator
  const good = { name: 'Asha Rao', email: 'asha@example.com', phone: '+91 90000 00000', message: 'Hello' };
  ok('valid lead passes', V.validateLead(good).ok);
  ok('blank object fails with name and contact errors', (() => { const r = V.validateLead({}); return !r.ok && r.errors.name && r.errors.contact; })());
  for (const v of ['', ' ', '   ', '\t\n', null, undefined, 5]) ok(`name ${JSON.stringify(v)} refused`, !V.validateLead({ ...good, name: v }).ok);
  ok('one-letter name refused', !V.validateLead({ ...good, name: 'A' }).ok);
  for (const v of ['abc', '123', '12345', '1234567890123456', '0000000', '1111111', '+', '++9190000', '90000a0000', '(((()))', ' ']) ok(`phone ${JSON.stringify(v)} refused when given`, v === ' ' ? V.validateLead({ ...good, email: '', phone: v }).errors.contact : !V.validPhone(v));
  for (const v of ['+91 90000 00000', '9000000000', '(011) 2345-6789', '+966 53 183 2629', '0091.90000.00000', '+٩٦٦ ٥٥ ٥٧٧ ٢٩٠٠', '1234567', '123456789012345']) ok(`phone ${v} accepted`, V.validPhone(v), v);
  for (const v of ['not provided', 'a@b', '@x.com', 'a b@c.com', 'plain']) ok(`email ${JSON.stringify(v)} refused`, !V.validEmail(v));
  ok('email with spaces around it is accepted (trimmed)', V.validEmail('  a@b.co  '));
  ok('no email and no phone is refused (contact)', V.validateLead({ name: 'Asha Rao', message: 'x' }).errors.contact === V.MESSAGES.contact);
  ok('phone only (no email) passes', V.validateLead({ name: 'Asha Rao', phone: '9000000000' }).ok);
  ok('email only (no phone) passes', V.validateLead({ name: 'Asha Rao', email: 'a@b.co' }).ok);
  ok('requirePhone: email only is refused with the phone message', V.validateLead({ name: 'Asha Rao', email: 'a@b.co' }, { requirePhone: true }).errors.phone === V.MESSAGES.phoneRequired);
  ok('requireEmail: phone only is refused with the email message', V.validateLead({ name: 'Asha Rao', phone: '9000000000' }, { requireEmail: true }).errors.email === V.MESSAGES.emailRequired);
  ok('requireMessage: whitespace message refused', V.validateLead({ ...good, message: '  ' }, { requireMessage: true }).errors.message === V.MESSAGES.message);
  ok('an invalid phone is refused even when a valid email is present', V.validateLead({ ...good, phone: 'abc' }).errors.phone === V.MESSAGES.phoneInvalid);

  // ---- Part 2: the real route handlers with a stand-in for fetch
  process.env.BREVO_API_KEY = 'dummy-key-for-test-never-used';
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ph-lead-test-'));
  const load = async (route) => {
    let src = fs.readFileSync(path.join(root, 'app', 'api', route, 'route.js'), 'utf8');
    src = src.replace("import { NextResponse } from 'next/server';", `import nextServer from '${url('node_modules/next/server.js')}'; const { NextResponse } = nextServer;`)
      .replace(/from '@\/lib\/([^']+)'/g, (m, f) => `from '${url('lib/' + f + '.js')}'`);
    const f = path.join(tmp, route + '.mjs'); fs.writeFileSync(f, src);
    return (await import(pathToFileURL(f).href)).POST;
  };
  const sends = [];
  globalThis.fetch = async (u, o) => { sends.push({ u: String(u), body: o && o.body ? JSON.parse(o.body) : null }); return { ok: true, status: 201, text: async () => '', json: async () => ({}) }; };
  const call = async (POST, body, raw) => { sends.length = 0; const req = new Request('http://localhost/api/x', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: raw !== undefined ? raw : JSON.stringify(body) }); const res = await POST(req); return { status: res.status, json: await res.json().catch(() => ({})), sends: sends.length, first: sends[0] }; };
  const origLog = console.warn; console.warn = () => {}; const origErr = console.error; console.error = () => {};
  for (const route of ['contact', 'audit']) {
    const POST = await load(route);
    const base = route === 'contact' ? { name: 'Asha Rao', email: 'asha@example.com', phone: '+91 90000 00000', company: '', projectType: 'SEO', budget: '', message: 'Hello there', website: '', path: '/contact' } : { name: 'Asha Rao', email: 'asha@example.com', phone: '', businessName: 'Rao Traders', service: 'SEO', message: '', website: '', path: '/contact' };
    const refuse = async (label, body, raw) => { const r = await call(POST, body, raw); ok(`${route}: ${label} -> 400 and nothing sent`, r.status === 400 && r.sends === 0 && r.json.ok === false && !!r.json.error, `status ${r.status}, sends ${r.sends}, ${JSON.stringify(r.json).slice(0, 120)}`); return r; };
    await refuse('empty object', {});
    await refuse('whitespace-only name', { ...base, name: '   ' });
    await refuse('whitespace-only email and phone', { ...base, name: 'Asha Rao', email: '   ', phone: '  ' });
    await refuse('invalid email', { ...base, email: 'not provided' });
    await refuse('invalid phone', { ...base, phone: 'abc123' });
    await refuse('phone too short', { ...base, phone: '12345' });
    await refuse('invalid phone even with a valid email', { ...base, phone: '0000000' });
    await refuse('non-text name', { ...base, name: { x: 1 } });
    await refuse('oversized name', { ...base, name: 'x'.repeat(300) });
    await refuse('array body', null, '[1,2]');
    await refuse('null body', null, 'null');
    if (route === 'contact') {
      await refuse('blank message', { ...base, message: '   ' });
      await refuse('neither email nor phone', { ...base, email: '', phone: '' });
      await refuse('India / global: email only (phone is required)', { ...base, phone: '' });
      const sa = await call(POST, { ...base, phone: '', path: '/sa/en/contact' });
      ok('contact: Saudi keeps phone-or-email (email only is accepted)', sa.status === 200 && sa.sends === 1, JSON.stringify(sa).slice(0, 160));
      const r = await call(POST, { ...base, email: '', phone: '+91 90000 00000' });
      ok('contact: phone only (no email) is accepted, sent once, and has no reply-to', r.status === 200 && r.sends === 1 && !r.first.body.replyTo && /Phone/.test(r.first.body.htmlContent) && /\+91 90000 00000/.test(r.first.body.htmlContent), JSON.stringify(r).slice(0, 200));
      const ar = await call(POST, { ...base, email: '', phone: '+٩٦٦ ٥٥ ٥٧٧ ٢٩٠٠' });
      ok('contact: Arabic-digit Saudi phone is accepted', ar.status === 200 && ar.sends === 1, JSON.stringify(ar).slice(0, 160));
    } else {
      await refuse('phone only (the audit report needs an email)', { ...base, email: '', phone: '9000000000' });
      await refuse('missing email', { ...base, email: '' });
    }
    const v = await call(POST, { ...base, email: ' asha@example.com ' });
    ok(`${route}: valid input is accepted and sent`, v.status === 200 && v.json.ok === true && v.sends >= 1 && v.first.u.includes('brevo'), JSON.stringify(v).slice(0, 200));
    ok(`${route}: the email address is trimmed before sending`, !v.first.body.replyTo || v.first.body.replyTo.email === 'asha@example.com', JSON.stringify(v.first.body.replyTo));
    const h = await call(POST, { ...base, website: 'http://spam.example' });
    ok(`${route}: honeypot filled -> accepted silently, nothing sent`, h.status === 200 && h.sends === 0, JSON.stringify(h).slice(0, 120));
  }
  console.warn = origLog; console.error = origErr;
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`\n${fail ? fail + ' FAILED, ' : 'all '}${pass} passed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error('ERR', e); process.exit(1); });
