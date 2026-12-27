import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Button from '../../components/ui/Button.jsx'
import { profile } from '../../data/site.js'
import Field from './Field.jsx'
import { sendMessage } from './sendMessage.js'

const text = (what, max, min = 1) => ({
  setValueAs: (v) => v.trim(),
  validate: (v) => {
    const { length } = v.trim()
    if (length < min) return length ? `Write at least ${min} characters.` : `Enter ${what}.`
    return length <= max || `Use ${max} characters or fewer. This has ${length}.`
  },
})
const email = { setValueAs: (v) => v.trim(), validate: (v) => (!v.trim() ? 'Enter your email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Enter an address like name@example.com.') }

export default function ContactForm({ onSent }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
  const [failed, setFailed] = useState(false)

  async function submit(values) {
    setFailed(false)
    try {
      await sendMessage(values)
      onSent()
    } catch {
      setFailed(true) // everything typed stays in the form
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="grid gap-5">
      <Field label="Full name" autoComplete="name" error={errors.name} {...register('name', text('your name', 80, 2))} />
      <Field label="Email" type="email" autoComplete="email" error={errors.email} {...register('email', email)} />
      <Field label="Subject" error={errors.subject} {...register('subject', text('a subject', 120))} />
      <Field label="Message" multiline rows={6} error={errors.message} {...register('message', text('your message', 3000, 10))} />
      {/* People never see this field. Programs that fill in everything do. */}
      <div aria-hidden="true" className="hidden"><label>Website<input tabIndex={-1} autoComplete="off" {...register('website')} /></label></div>
      {failed && (
        <p role="alert" className="rounded-lg border-2 border-error bg-white p-4">
          Your message was not sent. Check your connection and try again{profile.email && <>, or write to <a href={`mailto:${profile.email}`} className="font-semibold">{profile.email}</a></>}.
        </p>
      )}
      <Button type="submit" variant="rock" loading={isSubmitting} className="justify-self-start">{isSubmitting ? 'Sending' : 'Send message'}</Button>
      <p className="text-dusk">Web3Forms delivers your message to my inbox. I use your details only to answer you.</p>
    </form>
  )
}
