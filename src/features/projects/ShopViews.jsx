import { useState } from 'react'
import { views } from './shopViews.js'
import Screenshot from '../../components/ui/Screenshot.jsx'

export default function ShopViews() {
  const [active, setActive] = useState(views[0].id)
  const view = views.find((v) => v.id === active)
  return (
    <div className="mt-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
        <div role="group" aria-label="Choose a side of the shop" className="flex max-w-full shrink-0 flex-wrap gap-1 self-start rounded-lg bg-ledge p-1">
          {views.map((v) => (
            <button key={v.id} type="button" aria-pressed={v.id === active} onClick={() => setActive(v.id)}
              className={`min-h-11 cursor-pointer rounded-md px-3 font-semibold transition-colors ${v.id === active ? 'bg-sun text-rock' : 'hover:bg-white/10'}`}>
              {v.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="min-h-12 leading-snug text-haze sm:flex sm:items-center">{view.text}</p>
      </div>
      {/* The columns give both pictures the same height. A phone shows only the phone picture, which it can read. */}
      <div className="mt-5 grid">
        {views.map((v) => (
          <div key={v.id} aria-hidden={v.id !== active}
            className={`col-start-1 row-start-1 grid items-start gap-4 transition-opacity duration-300 sm:grid-cols-[3.4625fr_1fr] ${v.id === active ? 'opacity-100' : 'opacity-0'}`}>
            <Screenshot src={v.image} alt={v.alt} className="hidden rounded-xl sm:block" />
            <img src={v.image.replace('.webp', '-phone.webp')} alt={`${v.alt}, on a phone`} width="585" height="1266" loading="lazy" className="mx-auto h-auto w-full max-w-72 rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  )
}
