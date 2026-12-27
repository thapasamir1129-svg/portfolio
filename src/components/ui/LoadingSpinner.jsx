import { FiLoader } from 'react-icons/fi'

export default function LoadingSpinner() {
  return (
    <div role="status" className="appear-late grid min-h-dvh place-items-center">
      <span className="flex items-center gap-3 text-haze"><FiLoader aria-hidden="true" className="size-6 animate-spin" />Loading</span>
    </div>
  )
}
