'use client'

import { useCartStore, totalQuantity } from './useCartStore'
import { useCartDrawerStore } from './useCartDrawerStore'

export function CartBadge() {
  const items = useCartStore((state) => state.items)
  const openDrawer = useCartDrawerStore((state) => state.open)
  const count = totalQuantity(items)

  return (
    <button
      type="button"
      onClick={() => openDrawer()}
      aria-label="Ouvrir le panier"
      className="flex items-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
    >
      <span aria-hidden>🛒</span>
      <span>Panier</span>
      <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-header">
        {count}
      </span>
    </button>
  )
}
