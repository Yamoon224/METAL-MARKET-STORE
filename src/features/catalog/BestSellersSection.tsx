'use client'

import { useBestSellers } from './useBestSellers'
import { ProductCard } from './ProductCard'
import { ProductRail, RailItem } from './ProductRail'

export function BestSellersSection() {
  const { data, isLoading } = useBestSellers()

  if (!isLoading && (!data || data.length === 0)) {
    return null
  }

  return (
    <ProductRail id="meilleures-ventes" title="🔥 Meilleures ventes" color="dark">
      {isLoading ? (
        <p className="p-4 text-brand-700">Chargement des produits…</p>
      ) : (
        (data ?? []).map((product) => (
          <RailItem key={product.id}>
            <ProductCard product={product} />
          </RailItem>
        ))
      )}
    </ProductRail>
  )
}
