import { apiFetch } from '@/lib/apiClient'
import type { CheckoutPayload, CreateOrderResponse } from './types'

export async function createOrder(payload: CheckoutPayload): Promise<CreateOrderResponse> {
  return apiFetch<CreateOrderResponse>('/orders', {
    method: 'POST',
    body: payload,
  })
}
