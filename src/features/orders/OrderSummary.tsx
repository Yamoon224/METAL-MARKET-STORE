import { CartItemRow } from '@/features/cart/CartItemRow'
import { CartSummary } from '@/features/cart/CartSummary'
import type { CartItem } from '@/features/cart/types'

export interface OrderSummaryProps {
  items: CartItem[]
}

export function OrderSummary({ items }: OrderSummaryProps) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-lg font-semibold text-brand-900">Votre commande</h2>
      {items.map((item) => (
        <CartItemRow key={item.productVariantId} item={item} />
      ))}
      <CartSummary items={items} />
    </div>
  )
}
