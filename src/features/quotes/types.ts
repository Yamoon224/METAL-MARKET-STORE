export interface QuoteRequestPayload {
  customer_name: string
  customer_phone: string
  project_description: string
  desired_items?: string
}

export interface QuoteRequest {
  id: string
  reference: string
  customer_name: string
  customer_phone: string
  project_description: string
  desired_items: string | null
  status: string
  created_at: string
}

export interface CreateQuoteRequestResponse {
  quote_request: QuoteRequest
  whatsapp_link: string
}
