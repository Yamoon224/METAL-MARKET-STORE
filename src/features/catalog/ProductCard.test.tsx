import { uuid } from '@/test/uuid'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProductCard } from './ProductCard'
import { useCartStore } from '@/features/cart/useCartStore'
import type { Product } from './types'

vi.mock('@/features/settings/useSiteSettings', () => ({
  useSiteSettings: () => ({ data: { whatsapp_number: '2250700000000' } }),
}))

const category = { id: uuid(1), name: 'Fer & acier', slug: 'fer-acier', icon: '🔩', sort_order: 0, is_active: true }

function buildProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: uuid(1),
    name: 'Fer à béton haute adhérence',
    slug: 'fer-a-beton-haute-adherence',
    description: null,
    image_path: null,
    is_featured: false,
    is_active: true,
    category,
    price_from: 5000,
    has_discount: false,
    variants: [
      {
        id: uuid(10),
        label: 'Ø12 - barre 12 m',
        sku: 'FB-12',
        unit: 'barre',
        price: 5000,
        compare_at_price: null,
        effective_price: 5000,
        discount_percent: null,
        stock_quantity: 20,
        is_active: true,
      },
    ],
    ...overrides,
  }
}

afterEach(() => {
  useCartStore.setState({ items: [] })
})

describe('ProductCard', () => {
  it('renders the product name and price', () => {
    render(<ProductCard product={buildProduct()} />)

    expect(screen.getByText('Fer à béton haute adhérence')).toBeInTheDocument()
    expect(screen.getByText(/5\s?000\s?FCFA/)).toBeInTheDocument()
  })

  it('adds the single variant directly to the cart', async () => {
    const user = userEvent.setup()
    render(<ProductCard product={buildProduct()} />)

    await user.click(screen.getByRole('button', { name: /^ajouter$/i }))

    expect(useCartStore.getState().items).toEqual([
      expect.objectContaining({ productVariantId: uuid(10), quantity: 1 }),
    ])
  })

  it('links to the product detail page instead of adding directly when there are multiple variants', () => {
    const product = buildProduct({
      variants: [
        {
          id: uuid(10),
          label: 'Ø10',
          sku: 'FB-10',
          unit: 'barre',
          price: 4000,
          compare_at_price: null,
          effective_price: 4000,
          discount_percent: null,
          stock_quantity: 20,
          is_active: true,
        },
        {
          id: uuid(11),
          label: 'Ø12',
          sku: 'FB-12',
          unit: 'barre',
          price: 5000,
          compare_at_price: null,
          effective_price: 5000,
          discount_percent: null,
          stock_quantity: 20,
          is_active: true,
        },
      ],
    })

    render(<ProductCard product={product} />)

    expect(screen.queryByRole('button', { name: /^ajouter$/i })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: /voir les options/i })).toHaveAttribute(
      'href',
      '/produits/fer-a-beton-haute-adherence',
    )
  })

  it('adds the chosen quantity with the stepper', async () => {
    const user = userEvent.setup()
    render(<ProductCard product={buildProduct()} />)

    await user.click(screen.getByRole('button', { name: /augmenter/i }))
    await user.click(screen.getByRole('button', { name: /augmenter/i }))
    await user.click(screen.getByRole('button', { name: /^ajouter$/i }))

    expect(useCartStore.getState().items).toEqual([
      expect.objectContaining({ productVariantId: uuid(10), quantity: 3 }),
    ])
  })

  it('shows a WhatsApp order link reflecting the quantity', async () => {
    const user = userEvent.setup()
    render(<ProductCard product={buildProduct()} />)

    await user.click(screen.getByRole('button', { name: /augmenter/i }))

    const link = screen.getByRole('link', { name: /commander sur whatsapp/i })
    expect(link.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/2250700000000\?text=/)
    expect(decodeURIComponent(link.getAttribute('href')!)).toContain('2 × Fer à béton haute adhérence')
  })

  it('shows "Sur devis" and a quote link when the product has no price', () => {
    const base = buildProduct()
    const product = buildProduct({ variants: [{ ...base.variants[0], price: 0, effective_price: 0 }] })

    render(<ProductCard product={product} />)

    expect(screen.getByText('Sur devis')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /demander un devis/i })).toHaveAttribute('href', '/devis')
    expect(screen.queryByRole('button', { name: /^ajouter$/i })).not.toBeInTheDocument()
  })

  it('shows the discount badge from the variant', () => {
    const base = buildProduct()
    const product = buildProduct({
      has_discount: true,
      variants: [{ ...base.variants[0], compare_at_price: 6000, discount_percent: 17 }],
    })

    render(<ProductCard product={product} />)

    expect(screen.getAllByText('-17%').length).toBeGreaterThan(0)
  })
})
