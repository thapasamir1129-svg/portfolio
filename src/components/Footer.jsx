import { ArrowUp } from 'lucide-react'
import { Socials, go } from './ui'

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-10 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="text-white">Designed &amp; Built by Samir Thapa</p>
          <p className="text-sm text-zinc-500">Building today. Innovating tomorrow.</p>
        </div>
        <Socials mail />
        <button onClick={go('home')} className="btn border border-white/10 text-white"><ArrowUp size={16} /> Back to top</button>
      </div>
    </footer>
  )
}
