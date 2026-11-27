'use client'

import { useBestSellers } from './useBestSellers'
import { ProductGrid } from './ProductGrid'

export function BestSellersSection() {
  const { data, isLoading } = useBestSellers()

  if (!isLoading && (!data || data.length === 0)) {
    return null
  }

  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold text-brand-900">🏆 Meilleures ventes</h2>
      <ProductGrid products={data ?? []} isLoading={isLoading} />
    </section>
  )
}
