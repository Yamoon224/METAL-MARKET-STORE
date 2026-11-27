import { ProductCard } from './ProductCard'
import type { Product } from './types'

export interface ProductGridProps {
  products: Product[]
  isLoading?: boolean
  emptyMessage?: string
}

export function ProductGrid({
  products,
  isLoading = false,
  emptyMessage = 'Aucun produit pour le moment.',
}: ProductGridProps) {
  if (isLoading) {
    return <p className="py-8 text-center text-brand-700">Chargement des produits…</p>
  }

  if (products.length === 0) {
    return <p className="py-8 text-center text-brand-700">{emptyMessage}</p>
  }

  return (
    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-[repeat(auto-fill,minmax(210px,1fr))]">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
