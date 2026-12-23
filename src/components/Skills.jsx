import { skills } from '../data/site'
import { Section, Reveal, tones } from './ui'

const colors = ['sky', 'emerald', 'amber', 'pink', 'violet', 'rose']
const note = { 2: 'Academic', 1: 'Learning' }

export default function Skills() {
  return (
    <Section id="skills" tone="sky" eyebrow="Toolbox" title="Technical skills">
      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(skills).map(([group, list], i) => (
          <Reveal key={group} delay={(i % 2) * 0.08} className={`rounded-3xl border p-6 ${tones[colors[i]]}`}>
            <h3 className="mb-4 font-display text-lg font-semibold">{group}</h3>
            <ul className="flex flex-wrap gap-2">
              {list.map(({ name, level }) => (
                <li key={name} className={`rounded-xl px-3 py-2 text-sm text-white ${level === 3 ? 'bg-black/40' : 'border border-dashed border-white/25'}`}>
                  {name}{note[level] && <span className="ml-2 text-xs text-zinc-400">{note[level]}</span>}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
