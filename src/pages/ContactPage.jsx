import { useEffect, useRef, useState } from 'react'
import Button from '../components/ui/Button.jsx'
import ExternalLink from '../components/ui/ExternalLink.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { profile } from '../data/site.js'
import ContactForm from '../features/contact/ContactForm.jsx'
import { formReady } from '../features/contact/sendMessage.js'

export default function ContactPage() {
  const { email, linkedin, github } = profile
  return (
    <>
      <PageHeader title="Let’s talk">An internship, a project, or a question about something I built: all are welcome.</PageHeader>
      <section className="bg-cloud py-16 text-rock sm:py-24">
        <div className={`wrap grid gap-x-16 gap-y-14 ${formReady ? 'lg:grid-cols-[1fr_22rem]' : ''}`}>
          {formReady && <FormOrThanks />}
          <div>
            <h2 className="text-3xl">{formReady ? 'Or reach me directly' : 'Reach me directly'}</h2>
            <dl className="mt-6 space-y-5">
              {email && <div><dt className="text-dusk">Email</dt><dd><a href={`mailto:${email}`} className="link-dark text-lg break-all">{email}</a></dd></div>}
              {linkedin && <div><dt className="text-dusk">LinkedIn</dt><dd><ExternalLink href={linkedin} className="link-dark text-lg">Samir Thapa on LinkedIn</ExternalLink></dd></div>}
              {github && <div><dt className="text-dusk">GitHub</dt><dd><ExternalLink href={github} className="link-dark text-lg">thapasamir1129-svg</ExternalLink></dd></div>}
            </dl>
          </div>
        </div>
      </section>
    </>
  )
}

function FormOrThanks() {
  const [sent, setSent] = useState(false), thanks = useRef(null)
  useEffect(() => { if (sent) thanks.current?.focus() }, [sent])
  if (!sent) return <div><h2 className="mb-6 text-3xl">Send a message</h2><ContactForm onSent={() => setSent(true)} /></div>
  return (
    <div role="status">
      <h2 ref={thanks} tabIndex={-1} className="text-3xl outline-none">Thank you, your message is sent</h2>
      <p className="mt-4 mb-7 max-w-lg text-lg leading-relaxed">I’ll answer to the email address you gave.</p>
      <Button variant="line" onClick={() => setSent(false)}>Write another message</Button>
    </div>
  )
}
