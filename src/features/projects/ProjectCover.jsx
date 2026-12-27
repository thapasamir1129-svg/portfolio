import Screenshot from '../../components/ui/Screenshot.jsx'

// A real screenshot, or a plain cover for concepts. Concepts never get a picture that looks like a finished product.
export default function ProjectCover({ project, className = '', ...rest }) {
  if (project.image) return <Screenshot src={project.image} alt={project.alt} className={className} {...rest} />
  return (
    <div aria-hidden="true" className={`@container flex aspect-[16/10] items-end bg-dusk text-cloud ${className}`}>
      <p className="box-content max-w-[12ch] p-[clamp(1rem,8cqw,2rem)] text-[clamp(1.25rem,9cqw,2.25rem)] leading-tight font-bold tracking-tight">{project.cover}</p>
    </div>
  )
}
