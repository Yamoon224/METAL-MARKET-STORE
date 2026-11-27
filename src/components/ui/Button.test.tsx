import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './Button'

describe('Button', () => {
  it('renders its children', () => {
    render(<Button>Ajouter au panier</Button>)
    expect(screen.getByRole('button', { name: 'Ajouter au panier' })).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Valider</Button>)

    await userEvent.click(screen.getByRole('button', { name: 'Valider' }))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('does not call onClick when disabled', async () => {
    const onClick = vi.fn()
    render(
      <Button onClick={onClick} disabled>
        Valider
      </Button>,
    )

    await userEvent.click(screen.getByRole('button', { name: 'Valider' }))

    expect(onClick).not.toHaveBeenCalled()
  })

  it('applies the secondary variant class', () => {
    render(<Button variant="secondary">Annuler</Button>)
    expect(screen.getByRole('button', { name: 'Annuler' })).toHaveClass('bg-transparent')
  })
})
