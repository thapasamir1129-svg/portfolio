import { ButtonLink } from '../ui/Button.jsx'

export default function ContactBand() {
  return (
    <section className="bg-sun py-20 text-rock sm:py-28">
      <div className="wrap">
        <h2 className="max-w-3xl text-4xl leading-tight sm:text-6xl">Have an internship open? I’d like to hear about it.</h2>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink to="/contact" variant="rock">Get in touch</ButtonLink>
          <ButtonLink to="/resume" variant="line">See my resume</ButtonLink>
        </div>
      </div>
    </section>
  )
}
