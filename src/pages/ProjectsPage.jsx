import { useSearchParams } from 'react-router'
import ContactBand from '../components/layout/ContactBand.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { filters, projects } from '../data/projects.js'
import ProjectCard from '../features/projects/ProjectCard.jsx'

export default function ProjectsPage() {
  const [params, setParams] = useSearchParams()
  const type = filters.some(([id]) => id === params.get('type')) ? params.get('type') : ''
  const shown = projects.filter((p) => !type || p.type === type)

  return (
    <>
      <PageHeader title="Projects">One large project in progress, the practice behind it, and ideas I have not built yet. Each one says which it is.</PageHeader>
      <section className="wrap pb-24 sm:pb-32">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div role="group" aria-label="Filter projects" className="flex max-w-full flex-wrap gap-1 rounded-lg bg-ledge p-1">
            {filters.map(([id, label]) => (
              <button key={label} type="button" aria-pressed={id === type} onClick={() => setParams(id ? { type: id } : {}, { preventScrollReset: true })}
                className={`min-h-11 cursor-pointer rounded-md px-4 font-semibold transition-colors ${id === type ? 'bg-sun text-rock' : 'hover:bg-white/10'}`}>{label}</button>
            ))}
          </div>
          <p role="status" className="text-haze">{shown.length} {shown.length === 1 ? 'project' : 'projects'}</p>
        </div>
        <ul className="mt-10 grid gap-x-10 gap-y-16 md:grid-cols-2">
          {shown.map((p) => <li key={p.slug}><ProjectCard project={p} /></li>)}
        </ul>
      </section>
      <ContactBand />
    </>
  )
}
