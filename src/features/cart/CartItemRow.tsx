'use client'

import { formatFcfa } from '@/lib/currency'
import { Button } from '@/components/ui/Button'
import { useCartStore } from './useCartStore'
import type { CartItem } from './types'

export interface CartItemRowProps {
  item: CartItem
}

export function CartItemRow({ item }: CartItemRowProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  return (
    <div className="flex items-center justify-between gap-4 border-b border-border py-3">
      <div>
        <p className="font-medium text-brand-900">{item.productName}</p>
        <p className="text-sm text-brand-700">
          {item.variantLabel} · {formatFcfa(item.unitPrice)} / {item.unit}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          aria-label="Diminuer la quantité"
          onClick={() => updateQuantity(item.productVariantId, item.quantity - 1)}
        >
          -
        </Button>
        <span aria-label="Quantité" className="w-6 text-center">
          {item.quantity}
        </span>
        <Button
          variant="secondary"
          size="sm"
          aria-label="Augmenter la quantité"
          onClick={() => updateQuantity(item.productVariantId, item.quantity + 1)}
        >
          +
        </Button>
        <Button
          variant="secondary"
          size="sm"
          aria-label="Retirer l'article"
          onClick={() => removeItem(item.productVariantId)}
        >
          ✕
        </Button>
      </div>
    </div>
  )
}
