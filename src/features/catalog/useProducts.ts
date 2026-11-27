'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchProducts } from './api'
import type { ProductFilters } from './types'

export function useProducts(filters: ProductFilters) {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: () => fetchProducts(filters),
    placeholderData: (previousData) => previousData,
  })
}
