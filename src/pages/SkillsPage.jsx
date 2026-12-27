import { ButtonLink } from '../components/ui/Button.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { skills } from '../data/skills.js'
import SkillCard from '../features/skills/SkillCard.jsx'

export default function SkillsPage() {
  return (
    <>
      <PageHeader title="What I can do, and what I’m still learning">No percentages here. Each skill is listed by how I use it today: in my projects, in practice, or next on my list.</PageHeader>
      <section className="bg-cloud py-16 text-rock sm:py-24">
        <div className="wrap grid gap-x-16 gap-y-16 md:grid-cols-2">
          {skills.map((s) => <SkillCard key={s.group} skill={s} />)}
          <div className="self-end"><ButtonLink to="/projects" variant="rock">See them in projects</ButtonLink></div>
        </div>
      </section>
    </>
  )
}
