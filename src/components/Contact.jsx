import { useState } from 'react'
import { Send, Mail, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/site'
import { Section, Reveal } from './ui'

const KEY = import.meta.env.VITE_WEB3FORMS_KEY

export default function Contact() {
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (!KEY) {
      if (!profile.email) return setStatus('The contact form is not set up yet. Please reach out on GitHub.')
      const body = `${data.message}\n\nFrom: ${data.name} <${data.email}>`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`
      return setStatus(`Opening your email app. If nothing happens, write to ${profile.email}.`)
    }
    setBusy(true)
    setStatus('')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: KEY, ...data }),
      })
      const json = await res.json()
      if (!json.success) throw new Error()
      form.reset()
      setStatus('Thanks! Your message has been sent.')
    } catch {
      setStatus('Something went wrong. Please try again later.')
    } finally {
      setBusy(false)
    }
  }

  const rows = [
    [Mail, 'Email', profile.email || 'thapasamir1129@gmail.com', profile.email && `mailto:${profile.email}`],
    [Github, 'GitHub', 'thapasamir1129-svg', profile.github],
    [Linkedin, 'LinkedIn', 'Samir Thapa', profile.linkedin],
  ]

  return (
    <Section id="contact" tone="emerald" eyebrow="Get in touch" title="Let's work together">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-3">
          <p className="mb-5 text-zinc-400">I'm open to internships, freelance work and conversations about web development and AI.</p>
          {rows.map(([Icon, label, value, href]) => {
            const Tag = href ? 'a' : 'div'
            return (
              <Tag key={label} href={href || undefined} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                className="glass flex items-center gap-4 p-4 transition-colors hover:border-indigo-400/40">
                <Icon size={20} className="shrink-0 text-indigo-400" />
                <span className="min-w-0"><span className="block text-xs text-zinc-500">{label}</span><span className="text-sm break-all text-white">{value}</span></span>
              </Tag>
            )
          })}
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} className="glass grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
            <label className="text-sm">Name<input name="name" required autoComplete="name" className="field mt-1" /></label>
            <label className="text-sm">Email<input name="email" type="email" required autoComplete="email" className="field mt-1" /></label>
            <label className="text-sm sm:col-span-2">Subject<input name="subject" required className="field mt-1" /></label>
            <label className="text-sm sm:col-span-2">Message<textarea name="message" rows="5" required className="field mt-1 resize-y" /></label>
            <button disabled={busy} className="btn bg-gradient-to-r from-blue-600 to-purple-600 text-white disabled:opacity-60 sm:col-span-2">
              <Send size={16} /> {busy ? 'Sending…' : 'Send message'}
            </button>
            <p role="status" className="text-sm text-zinc-400 sm:col-span-2">{status}</p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
