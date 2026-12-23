import { ExternalLink, Github, Image } from 'lucide-react'
import { projects } from '../data/site'
import { Section, Reveal } from './ui'

const Link = ({ href, icon: Icon, label }) => href
  ? <a href={href} target="_blank" rel="noreferrer" className="btn border border-white/15 !py-2 text-white hover:bg-white/10"><Icon size={16} /> {label}</a>
  : <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/10 px-4 py-2 text-sm text-zinc-500"><Icon size={16} /> {label} soon</span>

export default function Projects() {
  return (
    <Section id="projects" tone="amber" eyebrow="Selected work" title="Featured projects">
      <div className="space-y-6">
        {projects.map((p, i) => (
          <Reveal key={p.title}>
            <article className={`group flex flex-col overflow-hidden rounded-3xl border bg-white/[0.03] ${i % 2 ? 'md:flex-row-reverse' : 'md:flex-row'}`} style={{ borderColor: `hsl(${p.hue} 70% 60% / 0.4)` }}>
              <div className={`relative aspect-video overflow-hidden md:aspect-auto md:w-1/2`}>
                {p.screenshot
                  ? <img src={p.screenshot} alt={`${p.title} screenshot`} loading="lazy" width="960" height="540" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                  : <div className="grid size-full min-h-44 place-content-center justify-items-center gap-2 transition duration-500 group-hover:scale-105"
                      style={{ background: `linear-gradient(135deg, hsl(${p.hue} 70% 35%), #0d0e15)` }}>
                      <Image size={30} className="text-white/40" />
                      <span className="text-xs text-white/50">Screenshot coming soon</span>
                    </div>}
              </div>
              <div className={`flex flex-1 flex-col p-6 md:w-1/2 md:p-8`}>
                <p className="text-xs" style={{ color: `hsl(${p.hue} 85% 72%)` }}>{p.kind}</p>
                <h3 className="mt-1 mb-3 font-display text-2xl font-semibold text-white">{p.title}</h3>
                <p className="text-sm leading-relaxed">{p.overview}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400"><span className="font-medium text-zinc-200">Problem: </span>{p.problem}</p>
                <ul className="my-4 list-disc space-y-1 pl-4 text-sm text-zinc-400 marker:text-indigo-400">
                  {p.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <ul className="mt-auto mb-5 flex flex-wrap gap-2" aria-label="Technologies">
                  {(p.tech.length ? p.tech : ['Tech stack to be added']).map((t) => <li key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs">{t}</li>)}
                </ul>
                <div className="flex flex-wrap gap-3">
                  <Link href={p.github} icon={Github} label="GitHub" />
                  <Link href={p.live} icon={ExternalLink} label="Live demo" />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
