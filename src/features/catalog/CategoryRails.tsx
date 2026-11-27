'use client'

import Link from 'next/link'
import { useCategories } from './useCategories'
import { useProducts } from './useProducts'
import { ProductCard } from './ProductCard'
import { ProductRail, RailItem } from './ProductRail'
import { categoryHue } from './ProductTile'
import type { Category } from './types'

function CategoryRail({ category }: { category: Category }) {
  const { data } = useProducts({ category: category.slug })
  const products = data?.data ?? []

  if (products.length === 0) {
    return null
  }

  return (
    <ProductRail
      id={`categorie-${category.slug}`}
      title={`${category.icon ?? ''} ${category.name}`.trim()}
      color={`hsl(${categoryHue(category.id)} 68% 36%)`}
      action={
        <Link
          href={`/categories/${category.slug}`}
          className="rounded-full bg-white/20 px-3.5 py-1 text-sm font-semibold hover:bg-white/30"
        >
          Voir tout ›
        </Link>
      }
    >
      {products.map((product) => (
        <RailItem key={product.id}>
          <ProductCard product={product} />
        </RailItem>
      ))}
    </ProductRail>
  )
}

export function CategoryRails() {
  const { data: categories } = useCategories()

  return (
    <>
      {(categories ?? []).map((category) => (
        <CategoryRail key={category.id} category={category} />
      ))}
    </>
  )
}
