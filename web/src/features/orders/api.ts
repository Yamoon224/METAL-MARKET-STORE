import { apiFetch } from '@/lib/apiClient'
import type { CheckoutPayload, CreateOrderResponse, LookupOrderResponse } from './types'

export async function createOrder(payload: CheckoutPayload): Promise<CreateOrderResponse> {
  return apiFetch<CreateOrderResponse>('/orders', {
    method: 'POST',
    body: payload,
  })
}

export async function lookupOrder(reference: string, phone: string): Promise<LookupOrderResponse> {
  const query = new URLSearchParams({ reference, phone })

  return apiFetch<LookupOrderResponse>(`/orders/lookup?${query.toString()}`)
}
