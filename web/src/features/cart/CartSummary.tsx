import { formatFcfa } from '@/lib/currency'
import type { CartItem } from './types'
import { subtotal, totalQuantity } from './useCartStore'

export interface CartSummaryProps {
  items: CartItem[]
}

export function CartSummary({ items }: CartSummaryProps) {
  return (
    <div className="flex items-center justify-between py-2 text-brand-900">
      <span>{totalQuantity(items)} article(s)</span>
      <span className="font-semibold">{formatFcfa(subtotal(items))}</span>
    </div>
  )
}
