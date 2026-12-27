import { Fragment } from 'react'
import { FiDownload } from 'react-icons/fi'
import { buttonClass } from '../components/ui/Button.jsx'
import { projects } from '../data/projects.js'
import { education, profile } from '../data/site.js'
import { levels, skills } from '../data/skills.js'

// The address without https://. On narrow screens it may break after a slash, not inside a word.
const short = (url) => (
  <span>{url.replace(/^https:\/\/(www\.)?/, '').split('/').map((part, i) => <Fragment key={i}>{i > 0 && <>/<wbr /></>}{part}</Fragment>)}</span>
)
const listed = projects.filter((p) => ['my-clothing', 'shopzone', 'storly', 'bussathi'].includes(p.slug))

// This page is also the source of the PDF. The print: classes shape the A4 version.
export default function ResumePage() {
  const { name, headline, email, linkedin, github, resume } = profile
  return (
    <div className="wrap max-w-4xl py-10 sm:py-16 print:max-w-none print:p-0">
      {resume && <a href={resume} download className={`${buttonClass('sun')} mb-8 print:hidden`}><FiDownload aria-hidden="true" />Download resume (PDF)</a>}
      <article className="rounded-xl bg-white p-6 text-rock sm:p-12 print:rounded-none print:p-0 print:text-[10.5pt] print:leading-snug">
        <header>
          <h1 className="text-4xl sm:text-5xl print:text-3xl">{name}</h1>
          <p className="mt-2 text-xl font-semibold print:text-base">{headline}</p>
          <ul className="mt-4 flex flex-col gap-x-6 sm:flex-row sm:flex-wrap print:mt-2 print:flex-row print:flex-wrap">
            {email && <li><a href={`mailto:${email}`} className="resume-link">{email}</a></li>}
            {linkedin && <li><a href={linkedin} className="resume-link">{short(linkedin)}</a></li>}
            {github && <li><a href={github} className="resume-link">{short(github)}</a></li>}
          </ul>
        </header>

        <Section title="Profile">
          <p>Computer applications student working towards full-stack and backend development. Builds web apps with React, and is now learning server work with Node.js, Express and MongoDB through a multi-vendor marketplace. Looking for an internship.</p>
        </Section>

        <Section title="Education">
          <p className="font-bold">{education.degree}</p>
          <p>{education.college}, {education.university}. Studying now.</p>
        </Section>

        <Section title="Projects">
          <div className="space-y-5 print:space-y-2.5">
            {listed.map((p) => (
              <div key={p.slug} className="break-inside-avoid">
                <h3 className="text-lg text-wrap print:text-[11pt]">{p.name}, {p.kind.toLowerCase()}</h3>
                <p className="text-dusk">{p.status}. {p.date}. {p.stack.join(', ')}</p>
                <p className="mt-1">{p.summary}</p>
                {p.slug === 'my-clothing' && <p className="mt-1">Splits one checkout into an order for each seller, keeps stock correct in a database transaction, and calculates every price on the server. Demo project with sample data; payment is Cash on Delivery only.</p>}
                {p.slug === 'my-clothing' && <p><a href={p.live} className="resume-link">{short(p.live)}</a></p>}
                {p.code && <a href={p.code} className="resume-link">{short(p.code)}</a>}
              </div>
            ))}
          </div>
        </Section>

        <Section title="Technical skills">
          <dl className="space-y-3 print:space-y-1.5">
            {levels.map(([id, label]) => (
              <div key={id} className="grid gap-x-5 sm:grid-cols-[9rem_1fr] print:grid-cols-[8rem_1fr]">
                <dt className="text-dusk">{label}</dt>
                <dd>{skills.flatMap((s) => s[id] || []).join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </article>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <section className="mt-9 border-t-2 border-rock pt-5 text-lg leading-relaxed print:mt-4 print:pt-2.5 print:text-[10.5pt] print:leading-snug">
      <h2 className="mb-3 text-2xl print:mb-1.5 print:text-[13pt]">{title}</h2>
      {children}
    </section>
  )
}
