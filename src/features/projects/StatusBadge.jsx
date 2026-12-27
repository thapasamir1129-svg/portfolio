const dots = { 'In progress': 'bg-sun', 'Finished practice': 'bg-haze', Concept: 'border-2 border-haze' }

export default function StatusBadge({ status }) {
  return <span className="inline-flex items-center gap-2 font-semibold"><span aria-hidden="true" className={`size-2.5 rounded-full ${dots[status]}`} />{status}</span>
}
