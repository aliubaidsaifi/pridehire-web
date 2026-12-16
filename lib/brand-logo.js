// Per-locale logo. /sa/ar uses public/brand/logo-ar.png when that file exists; every other page keeps the current logo (public/logo.png).
// Server-only (reads the file once). With no file the function returns null and nothing changes, so a missing file never breaks a page.
import fs from 'fs';
import path from 'path';

const FILE = '/brand/logo-ar.png';
let cached;

/** { src, width, height } of the Arabic logo, or null when the file is not there. Width and height come from the PNG header, so the layout never shifts. */
export function arabicLogo() {
  if (cached !== undefined) return cached;
  cached = null;
  try {
    const buf = fs.readFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), 'public', FILE));
    if (buf.length > 24 && buf.toString('ascii', 1, 4) === 'PNG') cached = { src: FILE, width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  } catch { /* no Arabic logo yet: keep the current one */ }
  return cached;
}

