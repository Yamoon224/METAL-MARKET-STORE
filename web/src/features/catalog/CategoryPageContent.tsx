'use client'

import { useCategory } from './useCategory'
import { CategoryCatalogueSection } from './CategoryCatalogueSection'

export interface CategoryPageContentProps {
  slug: string
}

export function CategoryPageContent({ slug }: CategoryPageContentProps) {
  const { category, isLoading, notFound } = useCategory(slug)

  if (isLoading) {
    return <p className="text-brand-700">Chargement...</p>
  }

  if (notFound) {
    return <p className="text-brand-700">Catégorie introuvable.</p>
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="flex items-center gap-2 text-2xl font-semibold text-brand-900">
        {category?.icon && <span aria-hidden>{category.icon}</span>}
        {category?.name}
      </h1>
      <CategoryCatalogueSection categorySlug={slug} />
    </div>
  )
}
