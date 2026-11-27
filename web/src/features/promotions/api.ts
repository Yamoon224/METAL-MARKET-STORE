import { apiFetch } from '@/lib/apiClient'
import type { Banner, FlashSale } from './types'

interface ApiCollection<T> {
  data: T[]
}

export async function fetchBanners(): Promise<Banner[]> {
  const { data } = await apiFetch<ApiCollection<Banner>>('/banners')

  return data
}

export async function fetchActiveFlashSales(): Promise<FlashSale[]> {
  const { data } = await apiFetch<ApiCollection<FlashSale>>('/flash-sales/active')

  return data
}
