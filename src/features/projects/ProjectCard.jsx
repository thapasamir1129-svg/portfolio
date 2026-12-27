import { Link } from 'react-router'
import ExternalLink from '../../components/ui/ExternalLink.jsx'
import ProjectCover from './ProjectCover.jsx'
import StatusBadge from './StatusBadge.jsx'

// The whole card opens the project. Code and demo links stay clickable above that link.
export default function ProjectCard({ project, as: Heading = 'h2' }) {
  const { slug, name, kind, status, summary, stack, code, live, liveNote } = project
  return (
    <article className="group relative flex h-full flex-col">
      <div className="overflow-hidden rounded-lg">
        <ProjectCover project={project} alt="" className="transition-transform duration-500 group-hover:scale-[1.02]" />
      </div>
      <Heading className="mt-5 text-2xl">
        <Link viewTransition to={`/projects/${slug}`} className="transition-colors group-hover:text-sun after:absolute after:inset-0">{name}</Link>
      </Heading>
      <p className="mt-1 flex flex-wrap items-center gap-x-4 text-haze">{kind}<StatusBadge status={status} /></p>
      <p className="mt-3 leading-relaxed">{summary}</p>
      {stack.length > 0 && <p className="mt-3 text-haze">{stack.join(', ')}</p>}
      <div className="mt-auto flex flex-wrap items-center gap-x-6 pt-2">
        <span aria-hidden="true" className="link group-hover:text-cloud">View details</span>
        <ExternalLink href={live} className="link relative z-10">Live demo<span className="sr-only"> of {name}</span></ExternalLink>
        <ExternalLink href={code} className="link relative z-10">Code<span className="sr-only"> of {name} on GitHub</span></ExternalLink>
      </div>
      {liveNote && <p className="text-sm leading-snug text-haze">{liveNote}</p>}
    </article>
  )
}
