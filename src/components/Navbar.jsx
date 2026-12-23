import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, useScroll } from 'framer-motion'
import { nav } from '../data/site'
import { go } from './ui'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const link = ([id, label]) => (
    <a key={id} href={`#${id}`} onClick={(e) => { go(id)(e); setOpen(false) }}
      className="rounded-lg px-3 py-2 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white">{label}</a>
  )
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/80 backdrop-blur-xl">
      <motion.div style={{ scaleX: scrollYProgress }} className="h-0.5 origin-left bg-gradient-to-r from-blue-500 to-purple-500" />
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#home" onClick={go('home')} className="font-display text-lg font-semibold text-white">Samir<span className="text-gradient">.dev</span></a>
        <div className="hidden gap-1 md:flex">{nav.map(link)}</div>
        <button className="p-2 text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && <div className="flex flex-col border-t border-white/5 px-5 py-3 md:hidden">{nav.map(link)}</div>}
    </header>
  )
}
