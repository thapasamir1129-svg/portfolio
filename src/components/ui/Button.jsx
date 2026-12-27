import { Link } from 'react-router'
import { FiLoader } from 'react-icons/fi'

const styles = {
  sun: 'bg-sun text-rock hover:bg-cloud',
  line: 'border-2 border-current hover:bg-current/10',
  rock: 'bg-rock text-cloud hover:bg-dusk',
}
export const buttonClass = (variant = 'sun') =>
  `inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg px-6 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${styles[variant]}`

export function ButtonLink({ variant, className = '', ...props }) {
  return <Link viewTransition className={`${buttonClass(variant)} ${className}`} {...props} />
}

export default function Button({ variant, loading, type = 'button', className = '', children, ...props }) {
  return (
    <button type={type} disabled={loading} aria-busy={loading || undefined} className={`${buttonClass(variant)} ${className}`} {...props}>
      {loading && <FiLoader aria-hidden="true" className="animate-spin" />}
      {children}
    </button>
  )
}
