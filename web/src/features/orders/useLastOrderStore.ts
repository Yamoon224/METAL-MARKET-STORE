import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { Order } from './types'

interface LastOrderState {
  order: Order | null
  whatsappLink: string | null
  setLastOrder: (order: Order, whatsappLink: string) => void
  clear: () => void
}

export const LAST_ORDER_STORAGE_KEY = 'mm-last-order'

/**
 * Keeps the just-created order for the confirmation page. Persisted to
 * sessionStorage so a hard refresh still works; hydration is manual
 * (`useLastOrderStore.persist.rehydrate()`) to avoid an SSR/client mismatch.
 */
export const useLastOrderStore = create<LastOrderState>()(
  persist(
    (set) => ({
      order: null,
      whatsappLink: null,
      setLastOrder: (order, whatsappLink) => set({ order, whatsappLink }),
      clear: () => set({ order: null, whatsappLink: null }),
    }),
    {
      name: LAST_ORDER_STORAGE_KEY,
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({ order: state.order, whatsappLink: state.whatsappLink }),
      skipHydration: true,
    },
  ),
)
