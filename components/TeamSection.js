import SectionHeader from '@/components/SectionHeader';
import Reveal from '@/components/Reveal';
import Icon from '@/components/Icons';
import { Sec } from '@/components/service/Sections';
import { PersonSchema } from '@/components/Schema';
import TEAM from '@/lib/team';
import fs from 'fs';
import path from 'path';

// public/team/<slug>.webp is picked up automatically once the file exists; until then the monogram tile shows.
const photoOf = (m) => m.photo || (fs.existsSync(path.join(process.cwd(), 'public', 'team', `${m.slug}.webp`)) ? `/team/${m.slug}.webp` : '');

// About page "The team": 3-column grid (2 tablet, 1 mobile). Portrait 4:5 with a soft coral backplate offset behind it, or a monogram tile when there is no photo.
// Renders nothing until lib/team.js lists at least one member. Person schema (jobTitle, worksFor Pride Hire) is added for every member.
// Saudi pages pass `t` = { eyebrow, title, accent, lead, linkedin, members: { slug: { role, bio } } } (Arabic, DRAFT); names stay as they are.
export default function TeamSection({ tone = 'white', t = null }) {
  const members = TEAM.visibleMembers().map((m) => ({ ...m, ...((t && t.members && t.members[m.slug]) || {}), photo: photoOf(m) })); // sample members only outside production (lib/team.js)
  if (!members.length) return null;
  return (
    <Sec tone={tone} id="team" labelledby="team-title">
      <SectionHeader id="team-title" align="split" eyebrow={t ? t.eyebrow : 'The team'} title={t ? t.title : <>The people<br /></>} accent={t ? t.accent : 'behind the work.'} lead={t ? t.lead : 'A small team, so you always talk to the person doing the work.'} />
      <ul data-team className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((m, i) => (
          <Reveal as="li" key={m.slug} delay={(i % 3) * 80} className="group">
            <div className="relative">
              <span aria-hidden className="absolute bottom-0 left-3 right-0 top-3 rounded-lg bg-accent/25" />
              <div className="relative mb-3 mr-3 aspect-[4/5] overflow-hidden rounded-lg bg-accent-soft ring-1 ring-accent/20 transition-transform duration-300 ease-out group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                {m.photo
                  ? <img src={m.photo} alt={m.name} width="800" height="1000" loading="lazy" className="h-full w-full object-cover" />
                  : <div className="grid h-full w-full place-items-center bg-accent-soft"><span aria-hidden className="text-8xl font-bold text-accent-ink">{TEAM.initials(m.name)}</span></div>}
              </div>
            </div>
            {m.sample && <p data-sample className="mt-6 inline-block rounded-pill border border-dashed border-accent px-3 py-1 text-xs font-semibold text-accent-ink">Sample — replace before launch</p>}
            <h3 className="mt-6 text-xl font-bold text-ink">{m.name}</h3>
            <p className="mt-1 text-sm font-semibold text-accent-ink">{m.role}</p>
            {m.bio && <p className="mt-3 text-sm text-muted">{m.bio}</p>}
            {m.linkedin && <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} ${(t && t.linkedin) || 'on LinkedIn'}`} className="mt-4 grid h-8 w-8 place-items-center rounded-pill border border-line-warm text-ink transition-colors hover:bg-ink hover:text-white"><Icon name="linkedin" className="h-3.5 w-3.5" /></a>}
          </Reveal>
        ))}
      </ul>
      {members.filter((m) => !m.sample).map((m) => <PersonSchema key={m.slug} member={m} />)}
    </Sec>
  );
}
