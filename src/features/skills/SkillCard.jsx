import { levels } from '../../data/skills.js'

export default function SkillCard({ skill }) {
  return (
    <section className="border-t-2 border-rock pt-6">
      <h2 className="text-3xl">{skill.group}</h2>
      <p className="mt-2 leading-relaxed text-dusk">{skill.note}</p>
      <dl className="mt-6 space-y-5">
        {levels.filter(([id]) => skill[id]).map(([id, label]) => (
          <div key={id}>
            <dt className="text-dusk">{label}</dt>
            <dd className="mt-1 text-xl leading-snug font-bold">{skill[id].join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
