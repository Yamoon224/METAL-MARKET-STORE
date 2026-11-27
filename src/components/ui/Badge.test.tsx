import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Badge } from './Badge'

describe('Badge', () => {
  it('renders its content', () => {
    render(<Badge>-15%</Badge>)
    expect(screen.getByText('-15%')).toBeInTheDocument()
  })

  it('applies the accent tone class', () => {
    render(<Badge tone="accent">Vente flash</Badge>)
    expect(screen.getByText('Vente flash')).toHaveClass('bg-accent-500')
  })

  it('applies the neutral tone class by default', () => {
    render(<Badge>En stock</Badge>)
    expect(screen.getByText('En stock')).toHaveClass('bg-surface')
  })
})
