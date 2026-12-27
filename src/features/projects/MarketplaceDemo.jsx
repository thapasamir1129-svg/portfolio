import SectionHeading from '../../components/ui/SectionHeading.jsx'
import OrderSplit from './OrderSplit.jsx'

export default function MarketplaceDemo() {
  return (
    <section className="wrap mt-20 sm:mt-28">
      <SectionHeading title="One cart, several sellers" className="mb-8">
        A customer pays once, but each seller should only see their own items. So checkout creates one order per seller and shares the coupon between them. Change the cart to try that rule.
      </SectionHeading>
      <OrderSplit />
    </section>
  )
}
