import { ButtonLink } from '../components/ui/Button.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { goals } from '../data/journey.js'
import { learningNow } from '../data/skills.js'
import Timeline from '../features/journey/Timeline.jsx'

export default function JourneyPage() {
  return (
    <>
      <PageHeader title="From first layouts to a full app">Every step here is a project you can open. The dates come from the first time I saved its code.</PageHeader>
      <section className="bg-cloud py-16 text-rock sm:py-24">
        <div className="wrap"><h2 className="sr-only">So far</h2><Timeline /></div>
      </section>
      <section className="wrap grid gap-x-16 gap-y-16 py-20 sm:py-28 md:grid-cols-2">
        <div>
          <SectionHeading title="Learning now" />
          <ul className="mt-7 space-y-6">
            {learningNow.map(([title, text]) => <li key={title}><h3 className="text-xl">{title}</h3><p className="mt-1 max-w-md text-lg leading-relaxed text-haze">{text}</p></li>)}
          </ul>
        </div>
        <div>
          <SectionHeading title="Next goals" />
          <ol className="mt-7 list-decimal space-y-4 pl-6 text-lg leading-relaxed marker:font-bold marker:text-sun">{goals.map((g) => <li key={g} className="pl-2">{g}</li>)}</ol>
        </div>
      </section>
      <section className="bg-dusk py-16 sm:py-24">
        <div className="wrap">
          <SectionHeading title="Where this is going">I want to work as a full-stack or backend developer, on products people use every day. An internship is the next step.</SectionHeading>
          <ButtonLink to="/contact" className="mt-8">Get in touch</ButtonLink>
        </div>
      </section>
    </>
  )
}
