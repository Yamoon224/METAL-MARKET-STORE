'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchActiveFlashSales } from './api'

export function useActiveFlashSales() {
  return useQuery({
    queryKey: ['flash-sales', 'active'],
    queryFn: fetchActiveFlashSales,
    refetchInterval: 60_000,
  })
}
