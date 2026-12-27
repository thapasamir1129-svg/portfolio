import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { profile } from '../../data/site.js'

const LINKS = [
  ['GitHub', profile.github, FiGithub],
  ['LinkedIn', profile.linkedin, FiLinkedin],
  ['Email', profile.email && `mailto:${profile.email}`, FiMail],
].filter(([, href]) => href)

export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex gap-1 ${className}`}>
      {LINKS.map(([label, href, Icon]) => (
        <li key={label}>
          <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })} aria-label={label} title={label}
            className="grid size-11 place-items-center rounded-md transition-colors hover:bg-current/10"><Icon aria-hidden="true" className="size-5" /></a>
        </li>
      ))}
    </ul>
  )
}
