export interface Banner {
  id: string
  title: string
  subtitle: string | null
  discount_label: string | null
  image_path: string | null
  cta_label: string | null
  cta_link: string | null
  sort_order: number
  is_active: boolean
}

export interface FlashSaleItem {
  id: string
  product_variant_id: string
  sale_price: number
  variant_label: string | null
  unit: string | null
  original_price: number | null
  discount_percent: number | null
  product_name: string | null
  product_slug: string | null
  product_image_path: string | null
}

export interface FlashSale {
  id: string
  name: string
  starts_at: string
  ends_at: string
  is_active: boolean
  items: FlashSaleItem[]
}
