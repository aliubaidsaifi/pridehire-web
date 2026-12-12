import ProjectCard from '@/components/page/ProjectCard';
import { PORTFOLIO_PROJECTS } from '@/lib/site';

/** The project cards of the home "Selected work" and of /portfolio (which wraps the same cards in category filter chips): one card component, so both always look the same. */
export default function ProjectGrid({ projects = PORTFOLIO_PROJECTS, className = 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3', t = null }) {
  return (
    <ul data-projects className={className}>
      {projects.map((p, i) => <ProjectCard key={p.slug || p.name} p={p} i={i} t={t} />)}
    </ul>
  );
}
