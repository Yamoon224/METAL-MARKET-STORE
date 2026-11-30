import { uuid } from '@/test/uuid'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ApiError } from '@/lib/apiClient'
import { QuoteForm } from './QuoteForm'
import { useCreateQuoteRequest } from './useCreateQuoteRequest'
import type { CreateQuoteRequestResponse } from './types'

vi.mock('./useCreateQuoteRequest', () => ({
  useCreateQuoteRequest: vi.fn(),
}))

function buildResponse(): CreateQuoteRequestResponse {
  return {
    quote_request: {
      id: uuid(1),
      reference: 'DEV-ABC123',
      customer_name: 'Jean Kouassi',
      customer_phone: '0700000000',
      project_description: 'Construction d’un hangar',
      desired_items: null,
      status: 'new',
      created_at: new Date().toISOString(),
    },
    whatsapp_link: 'https://wa.me/2250700000000?text=hello',
  }
}

describe('QuoteForm', () => {
  afterEach(() => {
    vi.mocked(useCreateQuoteRequest).mockReset()
  })

  it('submits the typed values and shows the WhatsApp link on success', async () => {
    const mutateAsync = vi.fn().mockResolvedValue(buildResponse())
    vi.mocked(useCreateQuoteRequest).mockReturnValue({ mutateAsync, isPending: false } as never)

    const user = userEvent.setup()
    render(<QuoteForm />)

    await user.type(screen.getByLabelText(/nom complet/i), 'Jean Kouassi')
    await user.type(screen.getByLabelText(/téléphone/i), '0700000000')
    await user.type(screen.getByLabelText(/décrivez votre projet/i), 'Construction d’un hangar')
    await user.click(screen.getByRole('button', { name: /demander un devis/i }))

    expect(mutateAsync).toHaveBeenCalledWith({
      customer_name: 'Jean Kouassi',
      customer_phone: '0700000000',
      project_description: 'Construction d’un hangar',
      desired_items: undefined,
    })

    expect(await screen.findByRole('button', { name: /continuer sur whatsapp/i })).toBeInTheDocument()
  })

  it('shows field errors returned by a 422 response', async () => {
    const mutateAsync = vi.fn().mockRejectedValue(
      new ApiError(422, {
        message: 'Erreur de validation.',
        errors: { project_description: ['La description est requise.'] },
      }),
    )
    vi.mocked(useCreateQuoteRequest).mockReturnValue({ mutateAsync, isPending: false } as never)

    const user = userEvent.setup()
    render(<QuoteForm />)

    await user.type(screen.getByLabelText(/nom complet/i), 'Jean Kouassi')
    await user.type(screen.getByLabelText(/téléphone/i), '0700000000')
    await user.click(screen.getByRole('button', { name: /demander un devis/i }))

    expect(await screen.findByText('La description est requise.')).toBeInTheDocument()
  })
})
