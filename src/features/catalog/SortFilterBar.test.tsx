import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SortFilterBar } from './SortFilterBar'

describe('SortFilterBar', () => {
  it('calls onChange with the new sort value when changed', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<SortFilterBar sort="newest" onSale={false} onChange={onChange} />)

    await user.selectOptions(screen.getByLabelText(/trier par/i), 'price_asc')

    expect(onChange).toHaveBeenCalledWith({ sort: 'price_asc', onSale: false })
  })

  it('toggles the "en promotion" filter', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(<SortFilterBar sort="newest" onSale={false} onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: /en promotion/i }))

    expect(onChange).toHaveBeenCalledWith({ sort: 'newest', onSale: true })
  })
})
