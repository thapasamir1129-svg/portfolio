import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, Linkedin, Mail, User } from 'lucide-react'
import { profile, roles } from '../data/site'
import { Socials, go, tones } from './ui'

function Typing() {
  const reduced = useReducedMotion()
  const [i, setI] = useState(0)
  const [len, setLen] = useState(0)
  const [del, setDel] = useState(false)
  const word = roles[i % roles.length]
  useEffect(() => {
    if (reduced) return
    const full = !del && len === word.length
    const t = setTimeout(() => {
      if (full) setDel(true)
      else if (del && len === 0) { setDel(false); setI(i + 1) }
      else setLen(len + (del ? -1 : 1))
    }, full ? 1400 : del ? 40 : 80)
    return () => clearTimeout(t)
  }, [len, del, i, word, reduced])
  return (
    <p className="h-7 font-mono text-base text-blue-300">
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden="true">&gt; {reduced ? roles[0] : word.slice(0, len)}<span className="animate-pulse">▍</span></span>
    </p>
  )
}

export default function Hero() {
  const [note, setNote] = useState(false)
  const card = 'rounded-3xl border p-6'
  const contacts = [
    ['LinkedIn', Linkedin, profile.linkedin, 'Samir Thapa', 'sky'],
    ['Email', Mail, profile.email && `mailto:${profile.email}`, profile.email || 'Coming soon', 'amber'],
  ]
  return (
    <section id="home" className="mx-auto grid max-w-6xl gap-4 px-5 pt-24 pb-10 md:grid-cols-6">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className={`${card} border-violet-400/30 bg-gradient-to-br from-violet-600/25 via-fuchsia-600/10 to-transparent sm:p-10 md:col-span-4 md:row-span-2`}>
        <h1 className="font-display text-[2rem] leading-tight font-bold tracking-tight text-white sm:text-5xl">
          Hi, I'm <span className="bg-gradient-to-r from-amber-300 via-pink-400 to-violet-400 bg-clip-text text-transparent">Samir Thapa</span>&nbsp;👋
        </h1>
        <p className="mt-4 mb-3 text-lg text-zinc-200 sm:text-xl">Full-Stack Developer | Exploring Artificial Intelligence</p>
        <Typing />
        <p className="mt-4 text-zinc-400">"Turning ideas into practical digital experiences."</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#projects" onClick={go('projects')} className="btn bg-gradient-to-r from-pink-600 to-violet-600 text-white">
            View My Projects <ArrowRight size={17} />
          </a>
          {profile.cv
            ? <a href={profile.cv} download className="btn border border-white/20 text-white"><Download size={17} /> Download CV</a>
            : <button onClick={() => setNote(true)} className="btn border border-white/20 text-white"><Download size={17} /> Download CV</button>}
          <Socials />
        </div>
        {note && <p role="status" className="mt-3 text-sm text-amber-300">CV coming soon.</p>}
      </motion.div>
      <div className="relative min-h-72 overflow-hidden rounded-3xl border border-white/10 md:col-span-2 md:row-span-3">
        {profile.photo
          ? <img src={profile.photo} alt="Samir Thapa" width="800" height="800" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
          : <div className="grid h-full place-content-center text-zinc-500"><User size={72} strokeWidth={1} /></div>}
        <p className="absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-2xl bg-black/70 px-4 py-3 text-xs text-white backdrop-blur">
          <span className="size-2 shrink-0 rounded-full bg-emerald-400" /> Open to Internships &amp; Opportunities
        </p>
      </div>
      {contacts.map(([label, Icon, href, value, tone]) => {
        const Tag = href ? 'a' : 'div'
        return (
          <Tag key={label} href={href || undefined} target={href ? '_blank' : undefined} rel="noreferrer"
            className={`${card} ${tones[tone]} flex min-w-0 items-center gap-4 md:col-span-2`}>
            <Icon className="shrink-0" />
            <span className="min-w-0"><span className="block text-xs">{label}</span><span className="text-sm break-all text-white">{value}</span></span>
          </Tag>
        )
      })}
    </section>
  )
}
