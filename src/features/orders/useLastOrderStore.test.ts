import { uuid } from '@/test/uuid'
import { afterEach, describe, expect, it } from 'vitest'
import { LAST_ORDER_STORAGE_KEY, useLastOrderStore } from './useLastOrderStore'
import type { Order } from './types'

const order: Order = {
  id: uuid(1),
  reference: 'CMD-ABC123',
  customer_name: 'Jean',
  customer_phone: '0700000000',
  delivery_address: 'Cocody',
  commune: null,
  notes: null,
  status: 'pending',
  payment_method: 'cash_on_delivery',
  subtotal: 5000,
  total: 5000,
  items: [],
  created_at: '2026-01-01T00:00:00Z',
}

afterEach(() => {
  useLastOrderStore.getState().clear()
  sessionStorage.clear()
})

describe('useLastOrderStore persistence', () => {
  it('writes the last order to sessionStorage', () => {
    useLastOrderStore.getState().setLastOrder(order, 'https://wa.me/1')

    const stored = JSON.parse(sessionStorage.getItem(LAST_ORDER_STORAGE_KEY) as string)
    expect(stored.state.order.reference).toBe('CMD-ABC123')
    expect(stored.state.whatsappLink).toBe('https://wa.me/1')
  })

  it('restores the order on rehydrate (simulated reload)', async () => {
    sessionStorage.setItem(
      LAST_ORDER_STORAGE_KEY,
      JSON.stringify({ state: { order, whatsappLink: 'https://wa.me/1' }, version: 0 }),
    )
    expect(useLastOrderStore.getState().order).toBeNull()

    await useLastOrderStore.persist.rehydrate()

    expect(useLastOrderStore.getState().order?.reference).toBe('CMD-ABC123')
    expect(useLastOrderStore.getState().whatsappLink).toBe('https://wa.me/1')
  })
})
