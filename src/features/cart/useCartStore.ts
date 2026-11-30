import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem } from './types'

export function subtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
}

export function totalQuantity(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0)
}

interface CartState {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void
  removeItem: (productVariantId: string) => void
  updateQuantity: (productVariantId: string, quantity: number) => void
  clear: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.productVariantId === item.productVariantId)

          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productVariantId === item.productVariantId
                  ? { ...i, quantity: i.quantity + quantity }
                  : i,
              ),
            }
          }

          return { items: [...state.items, { ...item, quantity }] }
        }),
      removeItem: (productVariantId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productVariantId !== productVariantId),
        })),
      updateQuantity: (productVariantId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.productVariantId !== productVariantId)
              : state.items.map((i) =>
                  i.productVariantId === productVariantId ? { ...i, quantity } : i,
                ),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: 'metal-market-cart',
      // v1: variant ids became UUIDs, so carts saved with numeric ids are dropped.
      version: 1,
      migrate: (persisted, version) => (version < 1 ? { items: [] } : (persisted as CartState)),
    },
  ),
)
