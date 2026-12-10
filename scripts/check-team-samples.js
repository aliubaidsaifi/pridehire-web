// BUILD GUARD (runs in `npm run build` via "prebuild"): the site must never go live with sample team members.
// lib/team.js marks placeholder people with `sample: true`; they may render only outside production. This check fails the build when
//   1. a sample member would still be visible with NODE_ENV=production (visibleMembers() must filter them out), or
//   2. any file other than lib/team.js reads TEAM.MEMBERS / MEMBERS directly (that would bypass the filter), or
//   3. the About page / TeamSection do not go through visibleMembers().
// The section hides itself when no real member remains; add real people to lib/team.js without `sample: true`.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const root = path.join(__dirname, '..');
const problems = [];

try {
  const out = execFileSync(process.execPath, ['-e', "const t=require('./lib/team');console.log(JSON.stringify(t.visibleMembers().filter((m)=>m.sample).map((m)=>m.name)))"], { cwd: root, env: { ...process.env, NODE_ENV: 'production' } }).toString().trim();
  const leaked = JSON.parse(out || '[]');
  if (leaked.length) problems.push('sample team members would render in production: ' + leaked.join(', '));
} catch (e) {
  problems.push('could not evaluate lib/team.js: ' + String(e.message).split('\n')[0]);
}

const walk = (d, acc = []) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (['node_modules', '.next', '.git', 'scripts', 'graphify-out', 'latest-run', 'docs'].includes(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, acc); else if (/\.(js|jsx|mjs)$/.test(e.name)) acc.push(p);
  }
  return acc;
};
for (const f of walk(root)) {
  const rel = path.relative(root, f).replace(/\\/g, '/');
  if (rel === 'lib/team.js') continue;
  if (/\bTEAM\.MEMBERS\b|\blib\/team['"][^;]*\.MEMBERS\b/.test(fs.readFileSync(f, 'utf8'))) problems.push(rel + ' reads TEAM.MEMBERS directly (use TEAM.visibleMembers())');
}
for (const rel of ['components/TeamSection.js', 'app/(global)/about/page.js']) {
  const f = path.join(root, rel);
  if (fs.existsSync(f) && !fs.readFileSync(f, 'utf8').includes('visibleMembers()')) problems.push(rel + ' does not use TEAM.visibleMembers()');
}

if (problems.length) {
  console.error('[team-samples] BUILD BLOCKED:\n - ' + problems.join('\n - '));
  process.exit(1);
}
console.log('[team-samples] ok: no sample team member can render in production');
