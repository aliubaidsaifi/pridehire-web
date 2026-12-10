// TEAM DATA (India About page, "The team" section). The section is hidden until at least one member is listed here.
//
// HOW TO ADD SOMEONE: add one object to MEMBERS, in the order they should appear:
//   { name: 'Full Name', slug: 'full-name', role: 'Founder', bio: 'One honest sentence about what they do.', linkedin: 'https://www.linkedin.com/in/...', photo: '/team/full-name.webp' }
//   name      shown as the card heading
//   slug      lowercase-with-dashes; also the photo file name
//   role      job title (also goes into the Person schema as jobTitle)
//   bio       ONE line, no claims or numbers we cannot prove
//   linkedin  profile URL ('' = no icon)
//   photo     leave '' : the site uses public/team/<slug>.webp automatically as soon as that file exists (portrait 4:5, e.g. 800x1000, under 150 KB); until then a large monogram tile with the initials is shown
//   sample    true = placeholder person for design work. Sample members render ONLY outside production (NODE_ENV !== 'production'): a production build filters them out,
//             hides the section if no real member remains, and never emits Person schema for them. scripts/test-owner-updates.js fails if a sample is rendered in production.
//             To go live: delete the sample entries (or replace them with real people and remove `sample: true`).
// Do not add a member who has not agreed to be listed. CommonJS, no Node modules, so pages and the Node tests can load it.

const MEMBERS = [
  // { name: 'Full Name', slug: 'full-name', role: 'Role', bio: 'One line.', linkedin: '', photo: '' },
  { name: 'Ubaid Saifi', slug: 'ubaid-saifi', role: 'Founder & Lead Developer', bio: 'Builds the websites and automation, and is your main point of contact.', linkedin: '', photo: '' },
  { name: 'Muhammad Suhail', slug: 'muhammad-suhail', role: 'Design & Branding Lead', bio: 'Designs logos, brand identities, print and ad creatives.', linkedin: '', photo: '' },
];

/** Members to render: sample members only outside production. Always use this, never MEMBERS directly. */
const visibleMembers = () => MEMBERS.filter((m) => !m.sample || process.env.NODE_ENV !== 'production');

const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');

module.exports = { MEMBERS, visibleMembers, initials };
