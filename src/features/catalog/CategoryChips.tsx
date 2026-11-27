'use client'

import Link from 'next/link'
import { useCategories } from './useCategories'

const CHIP = 'flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold'

export function CategoryChips() {
  const { data: categories } = useCategories()

  if (!categories || categories.length === 0) {
    return null
  }

  const total = categories.reduce((sum, category) => sum + (category.products_count ?? 0), 0)

  return (
    <nav aria-label="Catégories" className="flex gap-2 overflow-x-auto pb-1">
      <Link href="/#produits" className={`${CHIP} border-transparent bg-white text-header`}>
        Tout
        {total > 0 && <span className="text-xs text-header/50">{total}</span>}
      </Link>
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/categories/${category.slug}`}
          className={`${CHIP} border-border bg-background text-brand-900 hover:bg-surface`}
        >
          {category.name}
          {category.products_count !== undefined && (
            <span className="text-xs text-brand-700">{category.products_count}</span>
          )}
        </Link>
      ))}
    </nav>
  )
}
