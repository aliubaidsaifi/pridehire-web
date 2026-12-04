// Lead-form validation shared by the forms (browser) and the API routes (server), so both apply exactly the same rules.
// Pure functions, no imports: also loaded directly by scripts/test-lead-validation.js.
//   name      required, not blank or whitespace-only, at least 2 characters
//   email     optional unless a form requires it; when given it must be a valid address
//   phone     optional unless a form requires it; when given it must look like a phone number (7 to 15 digits, optional leading +, spaces . - ( ) allowed)
//   contact   at least one of email / phone must be given
//   message   required only where a form asks for it
// Every error message is plain English text meant to be shown inline next to the field.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isBlank = (v) => typeof v !== 'string' || v.trim() === '';

export function validEmail(v) {
  return typeof v === 'string' && v.trim().length <= 254 && EMAIL_RE.test(v.trim());
}

// Arabic-Indic (٠-٩) and Persian (۰-۹) digits are accepted as digits, because Saudi visitors may type their number that way.
const toAsciiDigits = (s) => s.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));

export function validPhone(v) {
  if (typeof v !== 'string') return false;
  const s = toAsciiDigits(v.trim());
  if (!/^\+?[0-9\s().-]+$/.test(s)) return false; // digits and common separators only (no letters)
  const digits = s.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15 && !/^(\d)\1+$/.test(digits); // 7-15 digits (E.164 maximum); not 0000000 or 1111111
}

export const MESSAGES = {
  name: 'Please enter your name.',
  nameShort: 'Please enter your full name.',
  phoneRequired: 'Please enter your phone number.',
  phoneInvalid: 'That phone number doesn’t look right. Use 7 to 15 digits; a leading + is fine.',
  emailRequired: 'Please enter your email address.',
  emailInvalid: 'That email address doesn’t look right.',
  contact: 'Please add a phone number or an email address.',
  message: 'Please add a short message.',
};

// Draft Arabic wording for the one new Saudi-form message (needs the native reviewer, like all Arabic text).
export const MESSAGES_AR = { phoneInvalid: 'رقم الهاتف غير صحيح. استخدم من 7 إلى 15 رقمًا، ويمكن أن يبدأ بعلامة +.' };

/**
 * @param {{name?:any,email?:any,phone?:any,message?:any}} input
 * @param {{requirePhone?:boolean,requireEmail?:boolean,requireMessage?:boolean}} rules
 * @returns {{ok:boolean, errors:Record<string,string>}}  errors is keyed by field: name, email, phone, contact, message
 */
export function validateLead(input, rules = {}) {
  const { name, email, phone, message } = input || {};
  const errors = {};
  if (isBlank(name)) errors.name = MESSAGES.name;
  else if (name.trim().length < 2) errors.name = MESSAGES.nameShort;
  const hasEmail = !isBlank(email);
  const hasPhone = !isBlank(phone);
  if (hasEmail && !validEmail(email)) errors.email = MESSAGES.emailInvalid;
  if (hasPhone && !validPhone(phone)) errors.phone = MESSAGES.phoneInvalid;
  if (rules.requirePhone && !hasPhone) errors.phone = MESSAGES.phoneRequired;
  if (rules.requireEmail && !hasEmail) errors.email = MESSAGES.emailRequired;
  if (!hasEmail && !hasPhone && !errors.phone && !errors.email) errors.contact = MESSAGES.contact;
  if (rules.requireMessage && isBlank(message)) errors.message = MESSAGES.message;
  return { ok: Object.keys(errors).length === 0, errors };
}

/** The first error in a fixed field order, for APIs that return a single message. */
export function firstError(errors) {
  for (const k of ['name', 'email', 'phone', 'contact', 'message']) if (errors[k]) return errors[k];
  return 'Please check the details and try again.';
}
