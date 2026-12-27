import { ButtonLink } from '../components/ui/Button.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'

export default function NotFoundPage() {
  return (
    <div className="pb-24">
      <PageHeader title="This page doesn’t exist">The address may be mistyped, or the page has moved.</PageHeader>
      <div className="wrap flex flex-wrap gap-3">
        <ButtonLink to="/">Go to the home page</ButtonLink>
        <ButtonLink to="/projects" variant="line">See my projects</ButtonLink>
      </div>
    </div>
  )
}
