export default function SectionHeading({ as: Tag = 'h2', title, children, className = '' }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <Tag className="text-3xl leading-tight sm:text-4xl">{title}</Tag>
      {children && <p className="mt-4 text-lg leading-relaxed opacity-80">{children}</p>}
    </div>
  )
}
