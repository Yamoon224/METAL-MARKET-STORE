import { uuid } from '@/test/uuid'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createTestQueryWrapper } from '@/test/queryClientWrapper'
import * as ordersApi from '@/features/orders/api'
import { CartDrawer } from './CartDrawer'
import { useCartStore } from './useCartStore'
import { useCartDrawerStore } from './useCartDrawerStore'

vi.mock('@/features/settings/useSiteSettings', () => ({
  useSiteSettings: () => ({ data: { phone: '+225 07 07 20 97 79', whatsapp_number: '2250707209779' } }),
}))
vi.mock('@/features/orders/api', () => ({ createOrder: vi.fn() }))

const ITEM = {
  productVariantId: uuid(10),
  productName: 'Fer à béton Ø 12',
  productSlug: 'fer-a-beton',
  variantLabel: 'barre de 12 m',
  unit: 'barre',
  unitPrice: 5000,
}

function renderDrawer() {
  const { Wrapper } = createTestQueryWrapper()

  return render(<CartDrawer />, { wrapper: Wrapper })
}

beforeEach(() => {
  useCartStore.setState({ items: [{ ...ITEM, quantity: 2 }] })
  useCartDrawerStore.setState({ isOpen: true, step: 1 })
})

afterEach(() => {
  useCartStore.setState({ items: [] })
  useCartDrawerStore.setState({ isOpen: false, step: 1 })
  vi.restoreAllMocks()
})

describe('CartDrawer', () => {
  it('shows the cart lines and the estimated total', () => {
    renderDrawer()

    expect(screen.getByText('Fer à béton Ø 12')).toBeInTheDocument()
    expect(screen.getByText(/10\s?000\s?FCFA/)).toBeInTheDocument()
  })

  it('updates quantities from the drawer', async () => {
    const user = userEvent.setup()
    renderDrawer()

    await user.click(screen.getByRole('button', { name: /augmenter/i }))

    expect(useCartStore.getState().items[0].quantity).toBe(3)
  })

  it('shows an empty state when there are no items', () => {
    useCartStore.setState({ items: [] })
    renderDrawer()

    expect(screen.getByText(/votre panier est vide/i)).toBeInTheDocument()
  })

  it('blocks the delivery step until required fields are filled', async () => {
    const user = userEvent.setup()
    renderDrawer()

    await user.click(screen.getByRole('button', { name: /continuer/i }))
    await user.click(screen.getByRole('button', { name: /vérifier ma commande/i }))

    expect(screen.getAllByText(/ce champ est obligatoire|numéro valide|choisissez votre commune/i).length).toBeGreaterThan(0)
    expect(useCartDrawerStore.getState().step).toBe(2)
  })

  it('creates the order and shows the confirmation step', async () => {
    const user = userEvent.setup()
    vi.spyOn(window, 'open').mockReturnValue(null)
    vi.mocked(ordersApi.createOrder).mockResolvedValue({
      data: {
        id: uuid(1),
        reference: 'CMD-ABC123',
        customer_name: 'Jean Kouassi',
        customer_phone: '0707209779',
        delivery_address: 'Retrait au dépôt',
        commune: null,
        notes: null,
        status: 'pending',
        payment_method: 'cash_on_delivery',
        subtotal: 10000,
        total: 10000,
        items: [],
        created_at: '2026-11-27T10:00:00Z',
      },
      whatsapp_link: 'https://wa.me/2250707209779?text=x',
    })
    renderDrawer()

    await user.click(screen.getByRole('button', { name: /continuer/i }))
    await user.click(screen.getByRole('button', { name: /retrait au dépôt/i }))
    await user.type(screen.getByPlaceholderText(/jean kouassi/i), 'Jean Kouassi')
    await user.type(screen.getByPlaceholderText(/07 07 20 97 79/), '0707209779')
    await user.click(screen.getByRole('button', { name: /vérifier ma commande/i }))
    await user.click(screen.getByRole('button', { name: /commander sur whatsapp/i }))

    expect(await screen.findByText(/CMD-ABC123/)).toBeInTheDocument()
    expect(useCartStore.getState().items).toEqual([])
    expect(window.open).toHaveBeenCalled()
  })
})
