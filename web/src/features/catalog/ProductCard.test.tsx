import { afterEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProductCard } from './ProductCard'
import { useCartStore } from '@/features/cart/useCartStore'
import type { Product } from './types'

const category = { id: 1, name: 'Fer & acier', slug: 'fer-acier', icon: '🔩', sort_order: 0, is_active: true }

function buildProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: 1,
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
        id: 10,
        label: 'Ø12 — barre 12 m',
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

    await user.click(screen.getByRole('button', { name: /ajouter au panier/i }))

    expect(useCartStore.getState().items).toEqual([
      expect.objectContaining({ productVariantId: 10, quantity: 1 }),
    ])
  })

  it('links to the product detail page instead of adding directly when there are multiple variants', () => {
    const product = buildProduct({
      variants: [
        {
          id: 10,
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
          id: 11,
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

    expect(screen.queryByRole('button', { name: /ajouter au panier/i })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: /voir les options/i })).toHaveAttribute(
      'href',
      '/produits/fer-a-beton-haute-adherence',
    )
  })
})
