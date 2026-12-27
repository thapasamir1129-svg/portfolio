// The checkout rule from My Clothing (placeOrder in src/store/actions.js), cut down for the demo.
export const items = [
  { id: 'tee', name: 'Heavy cotton crew tee', price: 850, seller: 1 },
  { id: 'scarf', name: 'Woven winter scarf', price: 900, seller: 1 },
  { id: 'dress', name: 'Flared day dress', price: 2450, seller: 2 },
  { id: 'joggers', name: 'Tapered joggers', price: 2000, seller: 2 },
]
export const sellers = { 1: 'Kathmandu Closet', 2: 'Pokhara Style House' }
const COUPON = { percent: 10, min: 1000 }
const DELIVERY = 100, FREE_FROM = 5000

export function splitCart(ids) {
  const cart = items.filter((i) => ids.includes(i.id))
  const sum = (list) => list.reduce((s, i) => s + i.price, 0)
  const subtotal = sum(cart)
  const discount = subtotal >= COUPON.min ? Math.round((subtotal * COUPON.percent) / 100) : 0
  const delivery = !cart.length || subtotal >= FREE_FROM ? 0 : DELIVERY
  let left = discount
  return [...new Set(cart.map((i) => i.seller))].map((seller, n) => {
    const lines = cart.filter((i) => i.seller === seller)
    const share = Math.min(left, Math.round((discount * sum(lines)) / subtotal))
    left -= share
    const fee = n === 0 ? delivery : 0 // delivery is charged once, on the first order
    return { seller, lines, subtotal: sum(lines), discount: share, delivery: fee, total: sum(lines) - share + fee }
  })
}
