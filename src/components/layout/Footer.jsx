import { Link } from 'react-router'
import { profile } from '../../data/site.js'
import SocialLinks from '../ui/SocialLinks.jsx'
import { nav } from './nav.js'

export default function Footer() {
  return (
    <footer className="bg-ledge py-10 print:hidden">
      <div className="wrap flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Footer" className="-mx-3 flex flex-wrap">
          {nav.map(([to, label]) => <Link key={to} viewTransition to={to} className="flex min-h-11 items-center px-3 transition-colors hover:text-sun">{label}</Link>)}
        </nav>
        <div className="flex items-center justify-between gap-6">
          <p className="text-haze">© {new Date().getFullYear()} {profile.name}</p>
          <SocialLinks className="-mr-3" />
        </div>
      </div>
    </footer>
  )
}
