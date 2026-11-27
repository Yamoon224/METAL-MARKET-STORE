import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ApiError } from '@/lib/apiClient'
import { useCartStore } from '@/features/cart/useCartStore'
import { CheckoutForm } from './CheckoutForm'
import { useLastOrderStore } from './useLastOrderStore'
import { useCreateOrder } from './useCreateOrder'
import type { CreateOrderResponse } from './types'

const pushMock = vi.fn()

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: pushMock }),
}))

vi.mock('./useCreateOrder', () => ({
  useCreateOrder: vi.fn(),
}))

const cartItem = {
  productVariantId: 10,
  productName: 'Fer à béton haute adhérence',
  productSlug: 'fer-a-beton-haute-adherence',
  variantLabel: 'Ø12 — barre 12 m',
  unit: 'barre',
  unitPrice: 5000,
  quantity: 2,
}

function buildOrderResponse(): CreateOrderResponse {
  return {
    data: {
      id: 1,
      reference: 'CMD-ABC123',
      customer_name: 'Jean Kouassi',
      customer_phone: '0700000000',
      delivery_address: 'Cocody',
      commune: null,
      notes: null,
      status: 'pending',
      payment_method: 'cash_on_delivery',
      subtotal: 10000,
      total: 10000,
      items: [],
      created_at: new Date().toISOString(),
    },
    whatsapp_link: 'https://wa.me/2250700000000?text=hello',
  }
}

describe('CheckoutForm', () => {
  afterEach(() => {
    useCartStore.setState({ items: [] })
    useLastOrderStore.setState({ order: null, whatsappLink: null })
    pushMock.mockClear()
    vi.mocked(useCreateOrder).mockReset()
  })

  it('shows an empty-cart message and no form when the cart is empty', () => {
    render(<CheckoutForm />)

    expect(screen.getByText(/panier est vide/i)).toBeInTheDocument()
    expect(screen.queryByLabelText(/nom complet/i)).not.toBeInTheDocument()
  })

  it('submits the mapped cart items and navigates to the confirmation page on success', async () => {
    useCartStore.setState({ items: [cartItem] })
    const mutateAsync = vi.fn().mockResolvedValue(buildOrderResponse())
    vi.mocked(useCreateOrder).mockReturnValue({ mutateAsync, isPending: false } as never)

    const user = userEvent.setup()
    render(<CheckoutForm />)

    await user.type(screen.getByLabelText(/nom complet/i), 'Jean Kouassi')
    await user.type(screen.getByLabelText(/téléphone/i), '0700000000')
    await user.type(screen.getByLabelText(/adresse de livraison/i), 'Cocody')
    await user.click(screen.getByRole('button', { name: /confirmer la commande/i }))

    await waitFor(() => {
      expect(mutateAsync).toHaveBeenCalledWith({
        customer_name: 'Jean Kouassi',
        customer_phone: '0700000000',
        delivery_address: 'Cocody',
        commune: undefined,
        notes: undefined,
        items: [{ product_variant_id: 10, quantity: 2 }],
      })
      expect(pushMock).toHaveBeenCalledWith('/commande/confirmation/CMD-ABC123')
    })

    expect(useCartStore.getState().items).toEqual([])
    expect(useLastOrderStore.getState().whatsappLink).toBe('https://wa.me/2250700000000?text=hello')
  })

  it('shows field errors returned by a 422 response and does not navigate', async () => {
    useCartStore.setState({ items: [cartItem] })
    const mutateAsync = vi.fn().mockRejectedValue(
      new ApiError(422, {
        message: 'Erreur de validation.',
        errors: { customer_phone: ['Le téléphone est invalide.'] },
      }),
    )
    vi.mocked(useCreateOrder).mockReturnValue({ mutateAsync, isPending: false } as never)

    const user = userEvent.setup()
    render(<CheckoutForm />)

    await user.type(screen.getByLabelText(/nom complet/i), 'Jean Kouassi')
    await user.type(screen.getByLabelText(/téléphone/i), '0')
    await user.type(screen.getByLabelText(/adresse de livraison/i), 'Cocody')
    await user.click(screen.getByRole('button', { name: /confirmer la commande/i }))

    expect(await screen.findByText('Le téléphone est invalide.')).toBeInTheDocument()
    expect(pushMock).not.toHaveBeenCalled()
  })
})
