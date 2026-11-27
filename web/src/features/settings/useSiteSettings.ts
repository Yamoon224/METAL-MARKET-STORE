'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchPublicSettings } from './api'

export function useSiteSettings() {
  return useQuery({
    queryKey: ['settings', 'public'],
    queryFn: fetchPublicSettings,
    staleTime: 5 * 60_000,
  })
}
