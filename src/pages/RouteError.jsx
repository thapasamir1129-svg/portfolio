import Button from '../components/ui/Button.jsx'

// Shown when a page fails, for example when its file cannot be fetched after an update.
export default function RouteError() {
  return (
    <main className="wrap grid min-h-dvh content-center justify-items-start gap-6">
      <h1 className="text-4xl sm:text-5xl">This page could not be opened</h1>
      <p className="max-w-lg text-lg leading-relaxed text-haze">Check your connection, then load the page again.</p>
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => window.location.reload()}>Load again</Button>
        <a href="/" className="link px-3">Go to the home page</a>
      </div>
    </main>
  )
}
