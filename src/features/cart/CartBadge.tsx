'use client'

import Link from 'next/link'
import { useCartStore, totalQuantity } from './useCartStore'

export function CartBadge() {
  const items = useCartStore((state) => state.items)
  const count = totalQuantity(items)

  return (
    <Link
      href="/panier"
      className="flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm font-medium text-brand-900 hover:bg-surface"
    >
      <span aria-hidden>🛒</span>
      <span>Panier ({count})</span>
    </Link>
  )
}
