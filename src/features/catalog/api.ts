import { apiFetch } from '@/lib/apiClient'
import type { Category, PaginatedResponse, Product, ProductFilters } from './types'

interface ApiCollection<T> {
  data: T[]
}

interface ApiSingle<T> {
  data: T
}

function buildProductsQuery(filters: ProductFilters): string {
  const params = new URLSearchParams()

  if (filters.category) params.set('category', filters.category)
  if (filters.q) params.set('q', filters.q)
  if (filters.sort) params.set('sort', filters.sort)
  if (filters.onSale) params.set('on_sale', '1')
  if (filters.page && filters.page > 1) params.set('page', String(filters.page))

  const query = params.toString()

  return query ? `?${query}` : ''
}

export async function fetchCategories(): Promise<Category[]> {
  const { data } = await apiFetch<ApiCollection<Category>>('/categories')

  return data
}

export async function fetchProducts(filters: ProductFilters = {}): Promise<PaginatedResponse<Product>> {
  const response = await apiFetch<PaginatedResponse<Product>>(`/products${buildProductsQuery(filters)}`)

  return response
}

export async function fetchProductBySlug(slug: string): Promise<Product> {
  const { data } = await apiFetch<ApiSingle<Product>>(`/products/${slug}`)

  return data
}

export async function fetchBestSellers(): Promise<Product[]> {
  const { data } = await apiFetch<ApiCollection<Product>>('/best-sellers')

  return data
}
