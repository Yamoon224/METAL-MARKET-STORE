import { uuid } from '@/test/uuid'
import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CategoryBar } from './CategoryBar'

const categories = [
  { id: uuid(1), name: 'Fer & acier', slug: 'fer-acier', icon: '🔩', sort_order: 0, is_active: true },
  { id: uuid(2), name: 'Tôles & couverture', slug: 'toles-couverture', icon: '🏠', sort_order: 1, is_active: true },
]

describe('CategoryBar', () => {
  it('renders every category plus a "Tout voir" option', () => {
    render(<CategoryBar categories={categories} onSelect={vi.fn()} />)

    expect(screen.getByText('Tout voir')).toBeInTheDocument()
    expect(screen.getByText('Fer & acier')).toBeInTheDocument()
    expect(screen.getByText('Tôles & couverture')).toBeInTheDocument()
  })

  it('calls onSelect with the category slug when clicked', async () => {
    const onSelect = vi.fn()
    const user = userEvent.setup()
    render(<CategoryBar categories={categories} onSelect={onSelect} />)

    await user.click(screen.getByText('Tôles & couverture'))

    expect(onSelect).toHaveBeenCalledWith('toles-couverture')
  })

  it('calls onSelect with null when "Tout voir" is clicked', async () => {
    const onSelect = vi.fn()
    const user = userEvent.setup()
    render(<CategoryBar categories={categories} selectedSlug="fer-acier" onSelect={onSelect} />)

    await user.click(screen.getByText('Tout voir'))

    expect(onSelect).toHaveBeenCalledWith(null)
  })
})
