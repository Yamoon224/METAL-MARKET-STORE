import { uuid } from '@/test/uuid'
import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { VariantPicker } from './VariantPicker'
import type { ProductVariant } from './types'

function buildVariant(overrides: Partial<ProductVariant> = {}): ProductVariant {
  return {
    id: uuid(1),
    label: 'Ø12 - barre 12 m',
    sku: 'FB-12',
    unit: 'barre',
    price: 5000,
    compare_at_price: null,
    effective_price: 5000,
    discount_percent: null,
    stock_quantity: 20,
    is_active: true,
    ...overrides,
  }
}

describe('VariantPicker', () => {
  it('renders every variant with its label and price', () => {
    const variants = [buildVariant({ id: uuid(1) }), buildVariant({ id: uuid(2), label: 'Ø10', price: 4000, effective_price: 4000 })]

    render(<VariantPicker variants={variants} value={uuid(1)} onChange={vi.fn()} />)

    expect(screen.getByText(/Ø12 - barre 12 m/)).toBeInTheDocument()
    expect(screen.getByText(/Ø10/)).toBeInTheDocument()
  })

  it('disables an out-of-stock variant and does not call onChange when clicked', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    const variants = [buildVariant({ id: uuid(1), stock_quantity: 0 }), buildVariant({ id: uuid(2) })]

    render(<VariantPicker variants={variants} value={uuid(2)} onChange={onChange} />)

    expect(screen.getByText('Rupture de stock')).toBeInTheDocument()
    const radios = screen.getAllByRole('radio')
    expect(radios[0]).toBeDisabled()

    await user.click(radios[0])
    expect(onChange).not.toHaveBeenCalled()
  })

  it('calls onChange with the clicked variant id', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    const variants = [buildVariant({ id: uuid(1) }), buildVariant({ id: uuid(2), label: 'Ø10' })]

    render(<VariantPicker variants={variants} value={uuid(1)} onChange={onChange} />)

    await user.click(screen.getAllByRole('radio')[1])
    expect(onChange).toHaveBeenCalledWith(uuid(2))
  })

  it('shows the option name and one chip per value, with the selected price', async () => {
    const onChange = vi.fn()
    const variants = [
      buildVariant({ id: uuid(1), label: '38', effective_price: 45000 }),
      buildVariant({ id: uuid(2), label: '40', effective_price: 47000 }),
      buildVariant({ id: uuid(3), label: '41', stock_quantity: 0 }),
    ]

    render(<VariantPicker variants={variants} value={uuid(2)} onChange={onChange} optionName="Pointure" />)

    expect(screen.getByText('Pointure : 40')).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: '38' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: /41/ })).toBeDisabled()

    await userEvent.click(screen.getByRole('radio', { name: '38' }))
    expect(onChange).toHaveBeenCalledWith(uuid(1))
  })
})
