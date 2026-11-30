import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProductDetail } from './ProductDetail'
import { useCartStore } from '@/features/cart/useCartStore'
import * as useProductModule from './useProduct'
import type { Product } from './types'

vi.mock('./useProduct', () => ({
  useProduct: vi.fn(),
}))

vi.mock('@/features/settings/useSiteSettings', () => ({
  useSiteSettings: () => ({ data: { whatsapp_number: '2250700000000' } }),
}))

const category = { id: 1, name: 'Fer & acier', slug: 'fer-acier', icon: '🔩', sort_order: 0, is_active: true }

function buildProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: 1,
    name: 'Fer à béton haute adhérence',
    slug: 'fer-a-beton-haute-adherence',
    description: 'Un fer à béton de qualité pour vos fondations.',
    image_path: null,
    is_featured: false,
    is_active: true,
    category,
    price_from: 5000,
    has_discount: false,
    variants: [
      {
        id: 10,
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

function mockUseProduct(partial: Partial<ReturnType<typeof useProductModule.useProduct>>) {
  vi.mocked(useProductModule.useProduct).mockReturnValue({
    data: undefined,
    isLoading: false,
    isError: false,
    ...partial,
  } as ReturnType<typeof useProductModule.useProduct>)
}

afterEach(() => {
  useCartStore.setState({ items: [] })
  vi.mocked(useProductModule.useProduct).mockReset()
})

describe('ProductDetail', () => {
  it('shows a loading state', () => {
    mockUseProduct({ isLoading: true })

    render(<ProductDetail slug="fer-a-beton-haute-adherence" />)

    expect(screen.getByText(/chargement/i)).toBeInTheDocument()
  })

  it('shows a not-found message when the product is missing', () => {
    mockUseProduct({ isError: true })

    render(<ProductDetail slug="inconnu" />)

    expect(screen.getByText(/produit introuvable/i)).toBeInTheDocument()
  })

  it('adds the selected variant and quantity to the cart', async () => {
    mockUseProduct({ data: buildProduct() })
    const user = userEvent.setup()

    render(<ProductDetail slug="fer-a-beton-haute-adherence" />)

    await user.click(screen.getByRole('button', { name: /augmenter la quantité/i }))
    await user.click(screen.getByRole('button', { name: /ajouter au panier/i }))

    expect(useCartStore.getState().items).toEqual([
      expect.objectContaining({ productVariantId: 10, quantity: 2, unitPrice: 5000 }),
    ])
    expect(await screen.findByRole('button', { name: /ajouté/i })).toBeInTheDocument()
  })

  it('shows a thumbnail gallery and switches the main photo', async () => {
    mockUseProduct({ data: buildProduct({ image_path: 'http://x/a.png', images: ['http://x/a.png', 'http://x/b.png'] }) })
    const user = userEvent.setup()
    render(<ProductDetail slug="fer-a-beton-haute-adherence" />)

    expect(screen.getByAltText('Fer à béton haute adhérence')).toHaveAttribute('src', 'http://x/a.png')
    await user.click(screen.getByRole('button', { name: 'Voir la photo 2' }))

    expect(screen.getByAltText('Fer à béton haute adhérence')).toHaveAttribute('src', 'http://x/b.png')
  })

  it('falls back to the cover image when no gallery is provided', () => {
    mockUseProduct({ data: buildProduct({ image_path: 'http://x/a.png' }) })
    render(<ProductDetail slug="fer-a-beton-haute-adherence" />)

    expect(screen.getByAltText('Fer à béton haute adhérence')).toHaveAttribute('src', 'http://x/a.png')
    expect(screen.queryByRole('list', { name: 'Photos du produit' })).not.toBeInTheDocument()
  })
})
