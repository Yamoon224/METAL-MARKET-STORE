import { apiFetch } from '@/lib/apiClient'
import type { CreateQuoteRequestResponse, QuoteRequestPayload } from './types'

export async function createQuoteRequest(
  payload: QuoteRequestPayload,
): Promise<CreateQuoteRequestResponse> {
  return apiFetch<CreateQuoteRequestResponse>('/quote-requests', {
    method: 'POST',
    body: payload,
  })
}
