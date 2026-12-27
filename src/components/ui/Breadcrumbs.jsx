import { Link } from 'react-router'

// items: [{ label, to }]. The last one is the current page and has no link.
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 text-haze">
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            {item.to ? <><Link viewTransition to={item.to} className="link">{item.label}</Link><span aria-hidden="true">/</span></>
              : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
