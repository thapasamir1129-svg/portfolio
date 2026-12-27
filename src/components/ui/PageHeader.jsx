export default function PageHeader({ title, children }) {
  return (
    <header className="wrap pt-14 pb-12 sm:pt-24 sm:pb-16">
      <h1 className="max-w-4xl text-[clamp(2.6rem,6.5vw,5rem)] leading-[1.02] tracking-[-0.03em]">{title}</h1>
      {children && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-haze sm:text-xl">{children}</p>}
    </header>
  )
}
