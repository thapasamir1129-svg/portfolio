import { useParams } from 'react-router'
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx'
import { buttonClass } from '../components/ui/Button.jsx'
import ExternalLink from '../components/ui/ExternalLink.jsx'
import { findProject, relatedProjects } from '../data/projects.js'
import MarketplaceDemo from '../features/projects/MarketplaceDemo.jsx'
import ProjectCard from '../features/projects/ProjectCard.jsx'
import ProjectCover from '../features/projects/ProjectCover.jsx'
import ShopViews from '../features/projects/ShopViews.jsx'
import StatusBadge from '../features/projects/StatusBadge.jsx'
import NotFoundPage from './NotFoundPage.jsx'

export default function ProjectDetailsPage() {
  const project = findProject(useParams().slug)
  if (!project) return <NotFoundPage />
  const { slug, name, kind, status, date, summary, note, stack, code, live, liveLabel, liveNote, image } = project
  const marketplace = slug === 'my-clothing'

  return (
    <article key={slug}>
      <header className="wrap pt-8 sm:pt-12">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Projects', to: '/projects' }, { label: name }]} />
        <h1 className="mt-6 text-[clamp(2.6rem,6.5vw,5rem)] leading-[1.02] tracking-[-0.03em]">{name}</h1>
        <div className="mt-6 grid gap-x-14 gap-y-8 md:grid-cols-[3fr_2fr]">
          <div>
            <p className="max-w-2xl text-xl leading-relaxed sm:text-2xl">{summary}</p>
            {(live || code) && (
              <div className="mt-7 flex flex-wrap gap-3">
                <ExternalLink href={live} className={buttonClass('sun')}>{liveLabel}</ExternalLink>
                <ExternalLink href={code} className={buttonClass('line')}>Code</ExternalLink>
              </div>
            )}
            {liveNote && <p className="mt-3 text-haze">{liveNote}</p>}
          </div>
          <dl className="grid grid-cols-[auto_1fr] content-start gap-x-6 gap-y-3">
            <dt className="text-haze">Type</dt><dd>{kind}</dd>
            <dt className="text-haze">Status</dt><dd><StatusBadge status={status} /></dd>
            <dt className="text-haze">When</dt><dd>{date}</dd>
            {stack.length > 0 && <><dt className="text-haze">Made with</dt><dd>{stack.join(', ')}</dd></>}
          </dl>
        </div>
        {note && <p className="mt-10 max-w-3xl rounded-lg bg-ledge p-5 text-lg leading-relaxed sm:p-6">{note}</p>}
        {marketplace ? <ShopViews /> : <ProjectCover project={project} loading="eager" className={`mt-10 rounded-xl ${image ? '' : 'sm:aspect-[3/1]'}`} />}
      </header>

      <div className="wrap mt-16 grid gap-x-14 gap-y-14 sm:mt-24 md:grid-cols-2">
        <Text title="The problem" text={project.problem} />
        <List title="What I wanted from it" items={project.objectives} />
        <List title="What it does" items={project.features} />
        <List title="What it would do" items={project.planned} />
        <Text title="My part" text={project.contribution} />
      </div>

      {project.roles && (
        <div className="wrap mt-14 grid gap-x-10 gap-y-14 md:grid-cols-3">
          {project.roles.map(([title, items]) => <List key={title} title={title} items={items} />)}
        </div>
      )}

      {marketplace && <MarketplaceDemo />}

      {project.technology && (
        <section className="wrap mt-20 sm:mt-28">
          <h2 className="text-3xl sm:text-4xl">Technology</h2>
          <dl className="mt-8 max-w-3xl space-y-4 text-lg leading-relaxed">
            {project.technology.map(([part, tools]) => <div key={part} className="grid gap-x-6 sm:grid-cols-[8rem_1fr]"><dt className="text-haze">{part}</dt><dd>{tools}</dd></div>)}
          </dl>
        </section>
      )}

      {project.learned && <Points title="What I learned" points={project.learned} />}
      {project.challenges && <Points title="What was difficult" points={project.challenges} />}

      <section className="mt-24 bg-ledge py-16 sm:mt-32 sm:py-24">
        <div className="wrap">
          <h2 className="text-3xl sm:text-4xl">More projects</h2>
          <div className="mt-9 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {relatedProjects(project).map((p) => <ProjectCard key={p.slug} project={p} as="h3" />)}
          </div>
        </div>
      </section>
    </article>
  )
}

function Points({ title, points }) {
  return (
    <section className="wrap mt-20 sm:mt-28">
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      <dl className={`mt-8 grid gap-x-14 gap-y-8 ${points.length > 1 ? 'md:grid-cols-2' : 'max-w-2xl'}`}>
        {points.map(([name, text]) => <div key={name}><dt className="text-xl font-bold">{name}</dt><dd className="mt-2 text-lg leading-relaxed text-haze">{text}</dd></div>)}
      </dl>
    </section>
  )
}

function Text({ title, text }) {
  return text ? <section><h2 className="text-2xl sm:text-3xl">{title}</h2><p className="mt-4 text-lg leading-relaxed text-haze">{text}</p></section> : null
}

function List({ title, items }) {
  return items ? (
    <section>
      <h2 className="text-2xl sm:text-3xl">{title}</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed text-haze marker:text-sun">{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </section>
  ) : null
}
