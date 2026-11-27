import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QuantityStepper } from './QuantityStepper'

describe('QuantityStepper', () => {
  it('increments and decrements but never below 1', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup()
    const { rerender } = render(<QuantityStepper value={2} onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: /augmenter/i }))
    expect(onChange).toHaveBeenLastCalledWith(3)

    await user.click(screen.getByRole('button', { name: /diminuer/i }))
    expect(onChange).toHaveBeenLastCalledWith(1)

    rerender(<QuantityStepper value={1} onChange={onChange} />)
    expect(screen.getByRole('button', { name: /diminuer/i })).toBeDisabled()
  })

  it('disables increase at max', () => {
    render(<QuantityStepper value={5} max={5} onChange={() => {}} />)

    expect(screen.getByRole('button', { name: /augmenter/i })).toBeDisabled()
  })
})
