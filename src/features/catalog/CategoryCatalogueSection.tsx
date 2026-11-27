'use client'

import { useState } from 'react'
import { useProducts } from './useProducts'
import { SortFilterBar } from './SortFilterBar'
import { ProductGrid } from './ProductGrid'
import { Button } from '@/components/ui/Button'
import type { ProductSort } from './types'

export interface CategoryCatalogueSectionProps {
  categorySlug: string
}

export function CategoryCatalogueSection({ categorySlug }: CategoryCatalogueSectionProps) {
  const [sort, setSort] = useState<ProductSort>('newest')
  const [onSale, setOnSale] = useState(false)
  const [page, setPage] = useState(1)

  const productsQuery = useProducts({ category: categorySlug, sort, onSale, page })

  function handleFilterChange(next: { sort: ProductSort; onSale: boolean }) {
    setSort(next.sort)
    setOnSale(next.onSale)
    setPage(1)
  }

  const meta = productsQuery.data?.meta

  return (
    <section className="flex flex-col gap-4">
      <SortFilterBar sort={sort} onSale={onSale} onChange={handleFilterChange} />
      <ProductGrid
        products={productsQuery.data?.data ?? []}
        isLoading={productsQuery.isLoading}
        emptyMessage="Aucun produit dans cette catégorie pour le moment."
      />
      {meta && meta.last_page > 1 && (
        <div className="flex items-center justify-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            disabled={meta.current_page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Précédent
          </Button>
          <span className="text-sm text-brand-700">
            Page {meta.current_page} / {meta.last_page}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={meta.current_page >= meta.last_page}
            onClick={() => setPage((p) => p + 1)}
          >
            Suivant
          </Button>
        </div>
      )}
    </section>
  )
}
