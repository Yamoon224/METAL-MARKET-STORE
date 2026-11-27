'use client'

import { useCategories } from './useCategories'

export function useCategory(slug: string) {
  const categoriesQuery = useCategories()
  const category = categoriesQuery.data?.find((item) => item.slug === slug) ?? null

  return {
    category,
    isLoading: categoriesQuery.isLoading,
    notFound: !categoriesQuery.isLoading && categoriesQuery.data !== undefined && category === null,
  }
}
