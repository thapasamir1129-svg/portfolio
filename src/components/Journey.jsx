import { BrainCircuit, Clapperboard, Code2, Compass, GraduationCap } from 'lucide-react'
import { journey, experience } from '../data/site'
import { Section, Reveal, tones } from './ui'

const icons = { BrainCircuit, Clapperboard, Code2, Compass }

const colors = ['sky', 'emerald', 'amber', 'pink', 'violet', 'rose']

export function Learning() {
  return (
    <Section id="learning" tone="violet" eyebrow="Currently learning" title="My learning journey">
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {journey.map(([title, text], i) => (
          <li key={title}>
            <Reveal delay={(i % 3) * 0.06} className={`h-full rounded-3xl border p-6 ${tones[colors[i]]}`}>
              <span className="font-display text-3xl font-bold">0{i + 1}</span>
              <h3 className="mt-3 font-display font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" tone="rose" eyebrow="Academics" title="Education">
      <Reveal className="glass flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white"><GraduationCap /></span>
        <div>
          <h3 className="font-display text-xl font-semibold text-white">Bachelor of Computer Applications (BCA)</h3>
          <p className="mt-1">Rajarshi Janak University (RJU)</p>
          <p className="text-sm text-zinc-400">College: Ambition Guru College</p>
        </div>
      </Reveal>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" tone="sky" eyebrow="Beyond the classroom" title="Experience & achievements">
      <div className="grid gap-5 sm:grid-cols-2">
        {experience.map(([icon, title, text], i) => {
          const Icon = icons[icon]
          return (
            <Reveal key={title} delay={i * 0.06} className={`rounded-3xl border p-6 ${tones[colors[i]]}`}>
              <Icon className="mb-4" />
              <h3 className="font-display font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm text-zinc-400">{text}</p>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
