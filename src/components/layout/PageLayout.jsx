import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { usePageMeta } from '../../lib/usePageMeta.js'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'

export default function PageLayout() {
  const { pathname } = useLocation()
  const main = useRef(null), last = useRef(pathname)
  usePageMeta(pathname)
  // After a link is followed, screen readers and the Tab key continue from the new page.
  useEffect(() => {
    if (last.current !== pathname) main.current?.focus({ preventScroll: true })
    last.current = pathname
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="absolute top-2 left-2 z-40 -translate-y-20 rounded-lg bg-sun px-5 py-3 font-semibold text-rock focus:translate-y-0">Skip to content</a>
      <Navbar />
      <main ref={main} id="main" tabIndex={-1} className="flex-1 outline-none"><Outlet /></main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}
