import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Card } from './Card'

describe('Card', () => {
  it('renders its children inside a bordered container', () => {
    render(<Card>Contenu</Card>)
    const card = screen.getByText('Contenu')
    expect(card).toBeInTheDocument()
    expect(card).toHaveClass('border-border')
  })

  it('applies no padding class when padding="none"', () => {
    render(<Card padding="none">Sans marge</Card>)
    expect(screen.getByText('Sans marge')).not.toHaveClass('p-3', 'p-4')
  })
})
