import { uuid } from '@/test/uuid'
import { afterEach, describe, expect, it } from 'vitest'
import { subtotal, totalQuantity, useCartStore } from './useCartStore'
import type { CartItem } from './types'

const baseItem: Omit<CartItem, 'quantity'> = {
  productVariantId: uuid(1),
  productName: 'Fer à béton haute adhérence',
  productSlug: 'fer-a-beton-haute-adherence',
  variantLabel: 'Ø12 - barre 12 m',
  unit: 'barre',
  unitPrice: 5000,
}

afterEach(() => {
  useCartStore.setState({ items: [] })
})

describe('useCartStore', () => {
  it('adds a new item', () => {
    useCartStore.getState().addItem(baseItem, 2)

    expect(useCartStore.getState().items).toEqual([{ ...baseItem, quantity: 2 }])
  })

  it('merges quantity when the same variant is added again', () => {
    useCartStore.getState().addItem(baseItem, 2)
    useCartStore.getState().addItem(baseItem, 3)

    expect(useCartStore.getState().items).toHaveLength(1)
    expect(useCartStore.getState().items[0].quantity).toBe(5)
  })

  it('updates quantity, removing the item when it drops to 0', () => {
    useCartStore.getState().addItem(baseItem, 2)

    useCartStore.getState().updateQuantity(uuid(1), 5)
    expect(useCartStore.getState().items[0].quantity).toBe(5)

    useCartStore.getState().updateQuantity(uuid(1), 0)
    expect(useCartStore.getState().items).toHaveLength(0)
  })

  it('removes an item', () => {
    useCartStore.getState().addItem(baseItem, 1)
    useCartStore.getState().removeItem(uuid(1))

    expect(useCartStore.getState().items).toHaveLength(0)
  })

  it('clears the cart', () => {
    useCartStore.getState().addItem(baseItem, 1)
    useCartStore.getState().addItem({ ...baseItem, productVariantId: uuid(2) }, 1)

    useCartStore.getState().clear()

    expect(useCartStore.getState().items).toHaveLength(0)
  })

  it('computes subtotal and total quantity from a list of items', () => {
    const items: CartItem[] = [
      { ...baseItem, quantity: 2 },
      { ...baseItem, productVariantId: uuid(2), unitPrice: 1000, quantity: 3 },
    ]

    expect(subtotal(items)).toBe(5000 * 2 + 1000 * 3)
    expect(totalQuantity(items)).toBe(5)
  })
})
