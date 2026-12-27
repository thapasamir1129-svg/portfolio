import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { FiMenu, FiX } from 'react-icons/fi'
import { profile } from '../../data/site.js'
import { nav } from './nav.js'

const linkClass = ({ isActive }) =>
  `flex min-h-11 items-center rounded-md px-3 font-semibold transition-colors hover:text-sun ${isActive ? 'text-sun' : ''}`

export default function Navbar() {
  const { pathname } = useLocation()
  // The menu is open only for the page it was opened on, so any navigation closes it.
  const [openOn, setOpenOn] = useState(null)
  const open = openOn === pathname
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpenOn(null)
      toggle.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-30 bg-rock print:hidden">
      <div className="wrap flex min-h-16 flex-wrap items-center justify-between gap-x-4">
        <Link viewTransition to="/" className="flex min-h-11 items-center text-lg font-bold tracking-tight">{profile.name}</Link>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpenOn(open ? null : pathname)}
          className="-mr-3 flex min-h-11 cursor-pointer items-center gap-2 px-3 font-semibold lg:hidden">
          {open ? <FiX aria-hidden="true" className="size-5" /> : <FiMenu aria-hidden="true" className="size-5" />}Menu
        </button>
        <nav id="menu" aria-label="Main" className={`${open ? 'grid' : 'hidden'} -mx-3 w-full grid-cols-2 pb-4 lg:mx-0 lg:-mr-3 lg:flex lg:w-auto lg:pb-0`}>
          {nav.map(([to, label]) => <NavLink key={to} viewTransition to={to} end={to === '/'} className={linkClass}>{label}</NavLink>)}
        </nav>
      </div>
    </header>
  )
}
