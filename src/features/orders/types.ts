export interface CheckoutItemPayload {
  product_variant_id: number
  quantity: number
}

export interface CheckoutPayload {
  customer_name: string
  customer_phone: string
  delivery_address: string
  commune?: string
  notes?: string
  items: CheckoutItemPayload[]
}

export interface OrderItem {
  id: number
  product_variant_id: number
  product_name: string
  variant_label: string
  unit_price: number
  quantity: number
  line_total: number
}

export interface Order {
  id: number
  reference: string
  customer_name: string
  customer_phone: string
  delivery_address: string
  commune: string | null
  notes: string | null
  status: string
  payment_method: string
  subtotal: number
  total: number
  items: OrderItem[]
  created_at: string
}

export interface CreateOrderResponse {
  data: Order
  whatsapp_link: string
}

export type LookupOrderResponse = CreateOrderResponse
