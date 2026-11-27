'use client'

import { CheckoutForm } from '@/features/orders/CheckoutForm'
import { OrderSummary } from '@/features/orders/OrderSummary'
import { useCartStore } from '@/features/cart/useCartStore'

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items)

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-8 md:flex-row">
      <section className="flex-1">
        <h1 className="mb-4 text-2xl font-semibold text-brand-900">Finaliser la commande</h1>
        <CheckoutForm />
      </section>
      {items.length > 0 && (
        <aside className="w-full md:w-80">
          <OrderSummary items={items} />
        </aside>
      )}
    </main>
  )
}
