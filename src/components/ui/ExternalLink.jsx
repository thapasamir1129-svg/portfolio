// Opens in a new tab. Renders nothing when href is empty, so unfilled fields stay hidden.
export default function ExternalLink({ href, children, className = 'link' }) {
  return href ? <a href={href} target="_blank" rel="noreferrer" className={className}>{children}<span className="sr-only"> (opens in a new tab)</span></a> : null
}
