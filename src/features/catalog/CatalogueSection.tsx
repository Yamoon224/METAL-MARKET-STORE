'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { useCategories } from './useCategories'
import { useProducts } from './useProducts'
import { CategoryBar } from './CategoryBar'
import { SortFilterBar } from './SortFilterBar'
import { ProductGrid } from './ProductGrid'
import { Button } from '@/components/ui/Button'
import type { ProductSort } from './types'

export function CatalogueSection() {
  const [category, setCategory] = useState<string | null>(null)
  const [sort, setSort] = useState<ProductSort>('newest')
  const [onSale, setOnSale] = useState(false)
  const [page, setPage] = useState(1)

  const categoriesQuery = useCategories()
  const search = useSearchParams().get('q') ?? undefined
  const productsQuery = useProducts({ category: category ?? undefined, q: search, sort, onSale, page })

  function handleSelectCategory(slug: string | null) {
    setCategory(slug)
    setPage(1)
  }

  function handleFilterChange(next: { sort: ProductSort; onSale: boolean }) {
    setSort(next.sort)
    setOnSale(next.onSale)
    setPage(1)
  }

  const meta = productsQuery.data?.meta

  return (
    <section id="produits" className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-brand-900">
        {search ? `Résultats pour « ${search} »` : 'Tous les produits'}
      </h2>
      <CategoryBar
        categories={categoriesQuery.data ?? []}
        selectedSlug={category}
        onSelect={handleSelectCategory}
      />
      <SortFilterBar sort={sort} onSale={onSale} onChange={handleFilterChange} />
      <ProductGrid
        products={productsQuery.data?.data ?? []}
        isLoading={productsQuery.isLoading}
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
