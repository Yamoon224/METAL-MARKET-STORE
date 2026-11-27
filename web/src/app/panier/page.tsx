'use client'

import Link from 'next/link'
import { CartItemRow } from '@/features/cart/CartItemRow'
import { CartSummary } from '@/features/cart/CartSummary'
import { Button } from '@/components/ui/Button'
import { useCartStore } from '@/features/cart/useCartStore'

export default function CartPage() {
  const items = useCartStore((state) => state.items)

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-8">
      <h1 className="text-2xl font-semibold text-brand-900">Votre panier</h1>

      {items.length === 0 ? (
        <div className="flex flex-col items-start gap-3">
          <p className="text-brand-700">Votre panier est vide.</p>
          <Link href="/" className="text-accent-600 underline">
            Retour à la boutique
          </Link>
        </div>
      ) : (
        <>
          <div className="flex flex-col">
            {items.map((item) => (
              <CartItemRow key={item.productVariantId} item={item} />
            ))}
          </div>
          <CartSummary items={items} />
          <Link href="/commande">
            <Button>Commander</Button>
          </Link>
        </>
      )}
    </main>
  )
}
