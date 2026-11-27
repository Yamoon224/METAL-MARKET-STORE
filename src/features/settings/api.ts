import { apiFetch } from '@/lib/apiClient'

export interface PublicSettings {
  phone?: string
  whatsapp_number?: string
  address?: string
  opening_hours?: string
}

export async function fetchPublicSettings(): Promise<PublicSettings> {
  return apiFetch<PublicSettings>('/settings/public')
}
