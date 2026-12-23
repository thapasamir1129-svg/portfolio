import { BrainCircuit, Layers, Server, Rocket, BookOpen } from 'lucide-react'
import { Section, Reveal, tones } from './ui'

const interests = [
  [Layers, 'Full-Stack Web Development', 'pink'], [Server, 'Backend Development', 'amber'],
  [BrainCircuit, 'AI & Machine Learning', 'violet'], [Rocket, 'Real-world Applications', 'emerald'], [BookOpen, 'Technology & Continuous Learning', 'sky'],
]

export default function About() {
  return (
    <Section id="about" tone="pink" eyebrow="About me" title="Learning by building">
      <div className="grid gap-6 md:grid-cols-2">
        <Reveal className="glass space-y-4 p-6 leading-relaxed sm:p-8">
          <p>I'm a <span className="text-white">BCA student at Rajarshi Janak University, Nepal</span>, working towards becoming a full-stack developer and growing into AI development.</p>
          <p>I enjoy learning by building practical projects rather than only studying theory. Each project is a chance to work on a real problem, make mistakes and understand how the pieces fit together.</p>
          <p>I'm curious about technology and like to keep learning, especially on the backend and in AI and machine learning.</p>
        </Reveal>
        <ul className="grid content-start gap-3">
          {interests.map(([Icon, label, tone], i) => (
            <li key={label}>
              <Reveal delay={i * 0.06} className={`flex items-center gap-4 rounded-2xl border px-5 py-4 ${tones[tone]}`}>
                <Icon size={20} className="shrink-0" /><span className="text-zinc-200">{label}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
