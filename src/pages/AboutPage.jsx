import { Link } from 'react-router'
import ContactBand from '../components/layout/ContactBand.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { education } from '../data/site.js'

const STORY = [
  ['Why I started', <>I wanted to make apps that solve problems I and the people around me really have. Waiting for a local bus without knowing when it will come is one of them, and it became my first app design, <Link viewTransition to="/projects/bussathi" className="link-inline">BusSathi</Link>.</>],
  ['How I got here', <>I started with single pages in Tailwind CSS, then moved to React when I wanted the pages to do something. Each project was a little larger than the last. <Link viewTransition to="/projects/my-clothing" className="link-inline">My Clothing</Link> is where I learned how much of an app the visitor never sees.</>],
  ['Why the backend', 'Building a checkout changed what interests me. The page is the easy half. Deciding who may see an order, or what happens when two people buy the last shirt, is the part I want to get good at.'],
  ['And AI', 'I already use AI tools while I code, and I check what they give me. Next I want to understand how they work, and find out where AI is useful inside an ordinary web app.'],
  ['How I work', 'I learn best by building. A real problem, mistakes included, teaches me more than another tutorial. I would also rather say that something is unfinished than pretend that it works.'],
  ['What I’m aiming for', 'First an internship, where I can work on real products beside people with more experience. After that, a job as a full-stack or backend developer.'],
]

export default function AboutPage() {
  return (
    <>
      <PageHeader title="I learn best by building">I’m Samir, a computer applications student in Nepal. I’m working towards full-stack and backend development, one real project at a time.</PageHeader>
      <section className="bg-cloud py-16 text-rock sm:py-24">
        <div className="wrap grid gap-x-16 gap-y-14 lg:grid-cols-[1fr_19rem]">
          <aside aria-label="Photo and education" className="grid gap-x-10 gap-y-8 self-start sm:grid-cols-[16rem_1fr] lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1 lg:grid-cols-1">
            {/* A cut-out photo: the panel starts lower than the picture, so the head rises above it. */}
            <div className="relative">
              <div aria-hidden="true" className="absolute inset-x-0 top-[17%] bottom-0 rounded-2xl bg-sun" />
              <img src="/samir-portrait.webp" width="800" height="890" alt="Samir Thapa, wearing glasses and a brown jacket" className="relative h-auto w-full rounded-b-2xl" />
            </div>
            <div className="self-start border-t-2 border-rock pt-6">
              <h2 className="text-2xl">Education</h2>
              <p className="mt-4 text-lg leading-snug font-bold">{education.degree}</p>
              <p className="mt-2 leading-relaxed">{education.college}<br />{education.university}</p>
              <p className="mt-2 text-dusk">Studying now</p>
            </div>
          </aside>
          <div className="space-y-12 lg:col-start-1 lg:row-start-1">
            {STORY.map(([title, text]) => (
              <div key={title}>
                <h2 className="text-2xl sm:text-3xl">{title}</h2>
                <p className="mt-3 max-w-2xl text-lg leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  )
}
