'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchBestSellers } from './api'

export function useBestSellers() {
  return useQuery({
    queryKey: ['best-sellers'],
    queryFn: fetchBestSellers,
  })
}
