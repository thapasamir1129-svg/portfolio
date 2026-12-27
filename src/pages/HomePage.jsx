import { Link } from 'react-router'
import ContactBand from '../components/layout/ContactBand.jsx'
import { ButtonLink, buttonClass } from '../components/ui/Button.jsx'
import ExternalLink from '../components/ui/ExternalLink.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import SocialLinks from '../components/ui/SocialLinks.jsx'
import { findProject, projects } from '../data/projects.js'
import { profile } from '../data/site.js'
import { learningNow, skills } from '../data/skills.js'
import ProjectCard from '../features/projects/ProjectCard.jsx'
import ProjectCover from '../features/projects/ProjectCover.jsx'
import StatusBadge from '../features/projects/StatusBadge.jsx'

const main = findProject('my-clothing')
const others = projects.filter((p) => p.featured && p !== main)

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="wrap pt-14 pb-24 sm:pb-32">
        <h2 className="sr-only">Featured projects</h2>
        <article className="group relative">
          <div className="overflow-hidden rounded-xl"><ProjectCover project={main} alt="" className="transition-transform duration-500 group-hover:scale-[1.01]" /></div>
          <div className="mt-7 grid gap-x-14 gap-y-4 md:grid-cols-2">
            <div>
              <h3 className="text-4xl leading-tight sm:text-5xl"><Link viewTransition to={`/projects/${main.slug}`} className="transition-colors group-hover:text-sun after:absolute after:inset-0">{main.name}</Link></h3>
              <p className="mt-3 flex flex-wrap items-center gap-x-4 text-haze">{main.kind}<StatusBadge status={main.status} /></p>
            </div>
            <div>
              <p className="text-lg leading-relaxed">{main.summary}</p>
              <p className="mt-3 text-haze">{main.stack.join(', ')}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ExternalLink href={main.live} className={`${buttonClass('sun')} relative z-10`}>{main.liveLabel}</ExternalLink>
                <ExternalLink href={main.code} className={`${buttonClass('line')} relative z-10`}>Code</ExternalLink>
              </div>
              <p className="mt-3 text-haze">{main.liveNote}</p>
            </div>
          </div>
        </article>
        <div className="mt-20 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {others.map((p) => <ProjectCard key={p.slug} project={p} as="h3" />)}
        </div>
        <ButtonLink to="/projects" variant="line" className="mt-14">All projects</ButtonLink>
      </section>

      <section className="bg-cloud py-20 text-rock sm:py-28">
        <div className="wrap grid gap-x-16 gap-y-16 lg:grid-cols-2">
          <div>
            <SectionHeading title="What I work with" />
            <dl className="mt-8 space-y-5">
              {skills.map((s) => (
                <div key={s.group} className="grid gap-x-5 sm:grid-cols-[7rem_1fr]">
                  <dt className="text-dusk">{s.group}</dt>
                  <dd className="text-lg leading-snug font-bold">{[...(s.use || []), ...(s.practise || [])].join(', ')}</dd>
                </div>
              ))}
            </dl>
            <Link viewTransition to="/skills" className="link-dark mt-6">How well I know each one</Link>
          </div>
          <div>
            <SectionHeading title="What I’m learning now" />
            <ul className="mt-8 space-y-6">
              {learningNow.map(([title, text]) => <li key={title}><h3 className="text-xl">{title}</h3><p className="mt-1 max-w-md text-lg leading-relaxed">{text}</p></li>)}
            </ul>
            <Link viewTransition to="/journey" className="link-dark mt-6">My journey so far</Link>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  )
}

function Hero() {
  return (
    <section className="hero relative overflow-hidden lg:h-[clamp(34rem,calc(100svh-8rem),50rem)]">
      <div className="wrap relative z-10 flex flex-col justify-center pt-14 lg:h-full lg:pt-0 lg:pb-24">
        <h1 className="text-[clamp(3.2rem,8vw,6.5rem)] leading-[0.95] tracking-[-0.04em]">{profile.name}</h1>
        <p className="mt-5 max-w-lg text-2xl leading-snug font-semibold text-balance sm:text-3xl">{profile.headline}</p>
        <p className="mt-4 max-w-md text-lg leading-relaxed">
          I’m building a clothing marketplace for many sellers, from the shop pages to the server behind them. I’m looking for an internship where I can help build real products.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <ButtonLink to="/projects">See my projects</ButtonLink>
          <ButtonLink to="/contact" variant="line">Get in touch</ButtonLink>
          <SocialLinks />
        </div>
      </div>
      <div className="relative -mt-10 aspect-square w-full sm:mx-auto sm:max-w-xl lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-full lg:w-auto lg:max-w-none">
        <img src="/samir.webp" width="800" height="800" fetchPriority="high" className="hero-photo size-full"
          alt="Samir in silhouette, sitting on a rock ledge with a guitar case against a bright evening sky" />
        <svg viewBox="0 0 800 800" aria-hidden="true" className="absolute inset-0 size-full overflow-visible fill-rock">
          <path d="M280 524 262 523 240 530 222 541 200 549 172 566 140 583 116 588 90 598 60 618 28 634 0 648-90 670-170 706-300 716-420 742-600 748-760 772-1000 776-1300 790-1700 794V802H400L360 760Z" />
          <path d="M330 802C450 790 560 796 640 786 700 776 760 752 800 748 900 738 1000 760 1300 770V802Z" />
        </svg>
      </div>
    </section>
  )
}
