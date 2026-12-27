import { useState } from 'react'
import { views } from './shopViews.js'
import Screenshot from '../../components/ui/Screenshot.jsx'

export default function ShopViews() {
  const [active, setActive] = useState('customer')
  const view = views.find((v) => v.id === active)
  return (
    <div className="mt-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
        <div role="group" aria-label="Choose a side of the shop" className="flex shrink-0 gap-1 self-start rounded-lg bg-ledge p-1">
          {views.map((v) => (
            <button key={v.id} type="button" aria-pressed={v.id === active} onClick={() => setActive(v.id)}
              className={`min-h-11 cursor-pointer rounded-md px-4 font-semibold transition-colors ${v.id === active ? 'bg-sun text-rock' : 'hover:bg-white/10'}`}>
              {v.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="min-h-12 leading-snug text-haze sm:flex sm:items-center">{view.text}</p>
      </div>
      <div className="mt-5 grid overflow-hidden rounded-xl bg-white">
        {views.map((v) => (
          <Screenshot key={v.id} src={v.image} alt={v.alt} aria-hidden={v.id !== active}
            className={`col-start-1 row-start-1 transition-opacity duration-300 ${v.id === active ? 'opacity-100' : 'opacity-0'}`} />
        ))}
      </div>
    </div>
  )
}
