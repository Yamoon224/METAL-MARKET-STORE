import { uuid } from '@/test/uuid'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ApiError } from '@/lib/apiClient'
import { TrackOrderForm } from './TrackOrderForm'
import * as api from './api'

vi.mock('./api', () => ({ lookupOrder: vi.fn() }))

const response = {
  data: {
    id: uuid(1),
    reference: 'CMD-ABC123',
    customer_name: 'Jean',
    customer_phone: '0700000000',
    delivery_address: 'Cocody',
    commune: null,
    notes: null,
    status: 'confirmed',
    payment_method: 'cash_on_delivery',
    subtotal: 10000,
    total: 10000,
    items: [
      {
        id: uuid(1),
        product_variant_id: uuid(10),
        product_name: 'Fer à béton',
        variant_label: 'Ø12',
        unit_price: 5000,
        quantity: 2,
        line_total: 10000,
      },
    ],
    created_at: '2026-01-01T00:00:00Z',
  },
  whatsapp_link: 'https://wa.me/225?text=x',
}

describe('TrackOrderForm', () => {
  beforeEach(() => {
    vi.mocked(api.lookupOrder).mockReset()
  })

  it('prefills the reference and shows the order with its status on success', async () => {
    vi.mocked(api.lookupOrder).mockResolvedValueOnce(response)
    const user = userEvent.setup()
    render(<TrackOrderForm initialReference="CMD-ABC123" />)

    expect(screen.getByLabelText(/référence/i)).toHaveValue('CMD-ABC123')
    await user.type(screen.getByLabelText(/téléphone/i), '0700000000')
    await user.click(screen.getByRole('button', { name: /suivre ma commande/i }))

    expect(api.lookupOrder).toHaveBeenCalledWith('CMD-ABC123', '0700000000')
    expect(await screen.findByText('Confirmée')).toBeInTheDocument()
    expect(screen.getByText(/2 × Fer à béton \(Ø12\)/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /continuer sur whatsapp/i })).toBeInTheDocument()
  })

  it('shows a generic not-found message on 404', async () => {
    vi.mocked(api.lookupOrder).mockRejectedValueOnce(new ApiError(404, { message: 'Introuvable' }))
    const user = userEvent.setup()
    render(<TrackOrderForm />)

    await user.type(screen.getByLabelText(/référence/i), 'X')
    await user.type(screen.getByLabelText(/téléphone/i), '1')
    await user.click(screen.getByRole('button', { name: /suivre ma commande/i }))

    expect(await screen.findByRole('alert')).toHaveTextContent(/commande introuvable/i)
  })

  it('shows field errors on 422', async () => {
    vi.mocked(api.lookupOrder).mockRejectedValueOnce(
      new ApiError(422, { message: 'Invalide', errors: { phone: ['Le téléphone est requis.'] } }),
    )
    const user = userEvent.setup()
    render(<TrackOrderForm initialReference="CMD-1" />)

    await user.click(screen.getByRole('button', { name: /suivre ma commande/i }))

    expect(await screen.findByText('Le téléphone est requis.')).toBeInTheDocument()
  })
})
