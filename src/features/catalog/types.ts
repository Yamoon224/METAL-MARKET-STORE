export interface Category {
  id: string
  name: string
  slug: string
  icon: string | null
  sort_order: number
  is_active: boolean
  products_count?: number
}

export interface ProductVariant {
  id: string
  label: string
  sku: string
  unit: string
  price: number
  compare_at_price: number | null
  effective_price: number
  discount_percent: number | null
  stock_quantity: number
  is_active: boolean
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  /** What the variants differ by (e.g. "Pointure"); null when unset. */
  option_name?: string | null
  image_path: string | null
  /** Ordered gallery (the first image is the cover); absent on older API responses. */
  images?: string[]
  is_featured: boolean
  is_active: boolean
  category: Category
  price_from: number | null
  has_discount: boolean
  variants: ProductVariant[]
}

export interface PaginationMeta {
  current_page: number
  last_page: number
  per_page: number
  total: number
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: PaginationMeta
}

export type ProductSort = 'price_asc' | 'price_desc' | 'newest'

export interface ProductFilters {
  category?: string
  q?: string
  sort?: ProductSort
  onSale?: boolean
  page?: number
}
