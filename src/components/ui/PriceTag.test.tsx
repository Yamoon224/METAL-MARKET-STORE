import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PriceTag } from './PriceTag'
import { formatFcfa } from '@/lib/currency'

// testing-library normalizes whitespace runs in DOM text to a plain space,
// so the expected string must be normalized the same way (Intl.NumberFormat
// can use a narrow no-break space as its group separator).
const money = (amount: number) => formatFcfa(amount).replace(/\s/g, ' ')

describe('PriceTag', () => {
  it('renders only the price when there is no discount', () => {
    render(<PriceTag price={12500} />)
    expect(screen.getByText(money(12500))).toBeInTheDocument()
    expect(screen.queryByText(/-\d+%/)).not.toBeInTheDocument()
  })

  it('renders the struck-through compare-at price and a correct discount badge', () => {
    render(<PriceTag price={8500} compareAtPrice={10000} />)

    expect(screen.getByText(money(8500))).toBeInTheDocument()
    expect(screen.getByText(money(10000))).toHaveClass('line-through')
    expect(screen.getByText('-15%')).toBeInTheDocument()
  })

  it('ignores a compareAtPrice that is not actually higher than price', () => {
    render(<PriceTag price={10000} compareAtPrice={9000} />)

    expect(screen.queryByText(money(9000))).not.toBeInTheDocument()
    expect(screen.queryByText(/-\d+%/)).not.toBeInTheDocument()
  })
})
