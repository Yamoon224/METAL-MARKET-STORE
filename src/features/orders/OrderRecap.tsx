import { formatFcfa } from '@/lib/currency'
import { Badge } from '@/components/ui/Badge'
import { orderStatusLabel } from './orderStatus'
import type { Order } from './types'

export interface OrderRecapProps {
  order: Order
  showStatus?: boolean
}

export function OrderRecap({ order, showStatus = false }: OrderRecapProps) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-brand-700">
        Référence : <span className="font-medium text-brand-900">{order.reference}</span>
        {showStatus && (
          <>
            {' '}
            <Badge tone={order.status === 'cancelled' ? 'danger' : 'neutral'}>
              {orderStatusLabel(order.status)}
            </Badge>
          </>
        )}
      </p>

      <div className="flex flex-col divide-y divide-border">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center justify-between py-2">
            <span>
              {item.quantity} × {item.product_name} ({item.variant_label})
            </span>
            <span className="font-medium">{formatFcfa(item.line_total)}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-border pt-2 text-lg font-semibold text-brand-900">
        <span>Total</span>
        <span>{formatFcfa(order.total)}</span>
      </div>
    </div>
  )
}
