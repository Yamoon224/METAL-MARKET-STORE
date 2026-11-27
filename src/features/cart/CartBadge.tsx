'use client'

import Link from 'next/link'
import { useCartStore, totalQuantity } from './useCartStore'

export function CartBadge() {
  const items = useCartStore((state) => state.items)
  const count = totalQuantity(items)

  return (
    <Link
      href="/panier"
      className="flex items-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
    >
      <span aria-hidden>🛒</span>
      <span>Panier</span>
      <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-header">
        {count}
      </span>
    </Link>
  )
}
