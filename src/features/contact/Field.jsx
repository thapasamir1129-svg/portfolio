import { useId } from 'react'

const control = 'w-full rounded-lg border-2 border-dusk/50 bg-white px-4 text-base text-rock aria-invalid:border-error'

export default function Field({ label, error, multiline, ...props }) {
  const id = useId(), Tag = multiline ? 'textarea' : 'input'
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="font-semibold">{label}</label>
      <Tag id={id} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined}
        className={`${control} ${multiline ? 'py-3' : 'min-h-12'}`} {...props} />
      {error && <p id={`${id}-error`} className="font-semibold text-error">{error.message}</p>}
    </div>
  )
}
