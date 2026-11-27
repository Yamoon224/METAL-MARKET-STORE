import { create } from 'zustand'
import type { Order } from './types'

interface LastOrderState {
  order: Order | null
  whatsappLink: string | null
  setLastOrder: (order: Order, whatsappLink: string) => void
  clear: () => void
}

/**
 * Holds the just-created order in memory only (no persistence) so the
 * confirmation page can render it right after checkout without re-fetching.
 * Lost on a hard refresh by design — the confirmation page falls back
 * gracefully when `order.reference` doesn't match what's in the URL.
 */
export const useLastOrderStore = create<LastOrderState>()((set) => ({
  order: null,
  whatsappLink: null,
  setLastOrder: (order, whatsappLink) => set({ order, whatsappLink }),
  clear: () => set({ order: null, whatsappLink: null }),
}))
