import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { WhatsappOrderButton } from './WhatsappOrderButton'
import { useSiteSettings } from '@/features/settings/useSiteSettings'

vi.mock('@/features/settings/useSiteSettings', () => ({ useSiteSettings: vi.fn() }))

const line = { productName: 'Fer', variantLabel: 'Ø12', quantity: 2, unitPrice: 1000 }

describe('WhatsappOrderButton', () => {
  it('links to wa.me with the configured number and message', () => {
    vi.mocked(useSiteSettings).mockReturnValue({ data: { whatsapp_number: '+225 07' } } as never)
    render(<WhatsappOrderButton line={line} />)

    const link = screen.getByRole('link', { name: /commander sur whatsapp/i })
    expect(link.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/22507\?text=/)
    expect(decodeURIComponent(link.getAttribute('href')!)).toContain('2 × Fer (Ø12)')
  })

  it('renders nothing without a number', () => {
    vi.mocked(useSiteSettings).mockReturnValue({ data: {} } as never)
    render(<WhatsappOrderButton line={line} />)

    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
