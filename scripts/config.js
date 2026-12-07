// One place for the base URL every test script talks to.
//   default:  http://localhost:3134   (the release-candidate preview: bash scripts/rc-preview.sh)
//   override: PREVIEW_URL=http://localhost:3000 node scripts/test-xxx.js      or      node scripts/test-xxx.js --url=http://localhost:3000
const PREVIEW_URL = (process.env.PREVIEW_URL || 'http://localhost:3134').replace(/\/$/, '');
module.exports = { PREVIEW_URL };
