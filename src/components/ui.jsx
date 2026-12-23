import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/site'

export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay }}>
    {children}
  </motion.div>
)

// one accent color per area
export const tones = {
  pink: 'border-pink-400/30 bg-pink-500/10 text-pink-300',
  amber: 'border-amber-400/30 bg-amber-500/10 text-amber-300',
  emerald: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300',
  sky: 'border-sky-400/30 bg-sky-500/10 text-sky-300',
  violet: 'border-violet-400/30 bg-violet-500/10 text-violet-300',
  rose: 'border-rose-400/30 bg-rose-500/10 text-rose-300',
}

export const Section = ({ id, eyebrow, title, tone = 'violet', children }) => (
  <section id={id} className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
    <Reveal className="mb-10">
      <p className={`mb-3 inline-block rounded-full border px-4 py-1 text-sm font-medium ${tones[tone]}`}>{eyebrow}</p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
    </Reveal>
    {children}
  </section>
)

export const go = (id) => (e) => {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView()
}

export function Socials({ mail = false }) {
  const items = [
    ['GitHub', Github, profile.github],
    ['LinkedIn', Linkedin, profile.linkedin],
    ...(mail ? [['Email', Mail, profile.email && `mailto:${profile.email}`]] : []),
  ]
  return (
    <div className="flex gap-3">
      {items.map(([label, Icon, href]) => href ? (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
          className="glass grid size-11 place-items-center !rounded-full text-zinc-300 transition hover:-translate-y-0.5 hover:text-white">
          <Icon size={19} />
        </a>
      ) : (
        <span key={label} role="img" title={`${label} link coming soon`} aria-label={`${label} link coming soon`}
          className="glass grid size-11 place-items-center !rounded-full text-zinc-600">
          <Icon size={19} />
        </span>
      ))}
    </div>
  )
}
