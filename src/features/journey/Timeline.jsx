import { Link } from 'react-router'
import { milestones } from '../../data/journey.js'
import { findProject } from '../../data/projects.js'

export default function Timeline() {
  return (
    <ol>
      {milestones.map(({ when, title, text, projects }, i) => (
        <li key={title} className="relative grid gap-x-10 pb-14 pl-9 last:pb-0 md:grid-cols-[10rem_1fr] md:pl-0">
          {i < milestones.length - 1 && <span aria-hidden="true" className="absolute top-3 bottom-[-0.75rem] left-[7px] w-0.5 bg-dusk/30 md:left-[calc(10rem+7px)]" />}
          <span aria-hidden="true" className="absolute top-2 left-0 size-4 rounded-full bg-dusk md:left-[10rem]" />
          <p className="text-lg text-dusk">{when}</p>
          <div className="md:pl-4">
            <h3 className="text-2xl">{title}</h3>
            <p className="mt-2 max-w-xl text-lg leading-relaxed">{text}</p>
            <p className="mt-1 flex flex-wrap gap-x-6">
              {projects.map((slug) => <Link key={slug} viewTransition to={`/projects/${slug}`} className="link-dark">See {findProject(slug).name}</Link>)}
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}
