import { useState } from 'react'
import { items, sellers, splitCart } from './splitCart.js'

const rs = (n) => `Rs. ${n.toLocaleString('en-IN')}`

export default function OrderSplit() {
  const [ids, setIds] = useState(['tee', 'dress', 'joggers'])
  const orders = splitCart(ids)
  const toggle = (id) => setIds((now) => (now.includes(id) ? now.filter((x) => x !== id) : [...now, id]))
  const total = orders.reduce((s, o) => s + o.total, 0)

  return (
    <div className="grid overflow-hidden rounded-xl bg-ledge lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <fieldset className="p-5 sm:p-8">
        <legend className="float-left mb-4 w-full text-lg font-bold">One cart</legend>
        <ul className="clear-both space-y-2">
          {items.map((i) => (
            <li key={i.id}>
              <label className="flex min-h-14 cursor-pointer items-center gap-3 rounded-lg bg-white/5 px-4 py-2 transition-colors hover:bg-white/10">
                <input id={`cart-${i.id}`} type="checkbox" checked={ids.includes(i.id)} onChange={() => toggle(i.id)} className="size-5 shrink-0 accent-sun" />
                <span className="min-w-0 flex-1 leading-snug">{i.name}<span className="block text-sm text-haze">{sellers[i.seller]}</span></span>
                <span className="shrink-0">{rs(i.price)}</span>
              </label>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-haze">Coupon WELCOME10 takes 10% off carts of Rs. 1,000 or more. Delivery in Kathmandu Valley is Rs. 100, and free from Rs. 5,000.</p>
      </fieldset>

      <div aria-live="polite" className="flex flex-col bg-cloud p-5 text-rock sm:p-8">
        <p className="mb-4 text-lg font-bold">
          {orders.length === 0 ? 'No orders yet' : orders.length === 1 ? 'One order' : 'Two orders, one for each seller'}
        </p>
        {orders.length === 0 && <p>Add something to the cart to see how it splits.</p>}
        <div className="grid gap-4 sm:grid-cols-2">
          {orders.map((o) => (
            <section key={o.seller} className="flex flex-col rounded-lg bg-white p-5">
              <h3 className="font-bold">{sellers[o.seller]}</h3>
              <ul className="mt-2 mb-4 flex-1 text-sm leading-relaxed">{o.lines.map((l) => <li key={l.id}>{l.name}</li>)}</ul>
              <dl className="grid grid-cols-[1fr_auto] gap-y-1 text-sm [&>dd]:text-right">
                <dt>Items</dt><dd>{rs(o.subtotal)}</dd>
                <dt>Share of coupon</dt><dd>{o.discount ? `− ${rs(o.discount)}` : rs(0)}</dd>
                <dt>Delivery</dt><dd>{o.delivery ? rs(o.delivery) : 'Free'}</dd>
                <dt className="pt-2 text-base font-bold">Total</dt><dd className="pt-2 text-base font-bold">{rs(o.total)}</dd>
              </dl>
            </section>
          ))}
        </div>
        {orders.length > 0 && <p className="mt-auto pt-5 font-semibold">The customer pays {rs(total)} in all.</p>}
      </div>
    </div>
  )
}
