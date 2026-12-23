import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import { Learning, Education, Experience } from './components/Journey'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(60rem_40rem_at_10%_-10%,rgba(59,130,246,0.14),transparent),radial-gradient(50rem_40rem_at_100%_40%,rgba(168,85,247,0.12),transparent)]" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Learning />
        <Education />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
