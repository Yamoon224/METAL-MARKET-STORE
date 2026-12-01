'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { useCartStore } from '@/features/cart/useCartStore'
import { useProduct } from './useProduct'
import { ZoomImage } from './ZoomImage'
import { VariantPicker } from './VariantPicker'
import { WhatsappOrderButton } from './WhatsappOrderButton'
import type { ProductVariant } from './types'

export interface ProductDetailProps {
  slug: string
}

function pickDefaultVariant(variants: ProductVariant[]): ProductVariant | null {
  const inStock = variants.find((variant) => variant.is_active && variant.stock_quantity > 0)
  if (inStock) return inStock

  return variants.find((variant) => variant.is_active) ?? variants[0] ?? null
}

export function ProductDetail({ slug }: ProductDetailProps) {
  const { data: product, isLoading, isError } = useProduct(slug)
  const addItem = useCartStore((state) => state.addItem)

  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [justAdded, setJustAdded] = useState(false)
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    if (!justAdded) return
    const timeout = setTimeout(() => setJustAdded(false), 2000)
    return () => clearTimeout(timeout)
  }, [justAdded])

  if (isLoading) {
    return <p className="text-brand-700">Chargement du produit...</p>
  }

  if (isError || !product) {
    return <p className="text-brand-700">Produit introuvable.</p>
  }

  const currentProduct = product
  const gallery = product.images?.length ? product.images : product.image_path ? [product.image_path] : []
  const shownImage = Math.min(activeImage, Math.max(0, gallery.length - 1))
  const defaultVariant = pickDefaultVariant(currentProduct.variants)
  const selectedVariant =
    currentProduct.variants.find((variant) => variant.id === selectedVariantId) ?? defaultVariant
  const canAddToCart = Boolean(selectedVariant) && !!selectedVariant && selectedVariant.stock_quantity > 0

  const fullVariantLabel = selectedVariant
    ? currentProduct.option_name
      ? `${currentProduct.option_name} ${selectedVariant.label}`
      : selectedVariant.label
    : ''

  function handleAddToCart() {
    if (!selectedVariant || !canAddToCart) return

    addItem(
      {
        productVariantId: selectedVariant.id,
        productName: currentProduct.name,
        productSlug: currentProduct.slug,
        variantLabel: fullVariantLabel,
        unit: selectedVariant.unit,
        unitPrice: selectedVariant.effective_price,
      },
      quantity,
    )
    setJustAdded(true)
  }

  return (
    <div className="flex flex-col gap-6 md:flex-row">
      <div className="flex flex-col gap-3 md:w-1/2">
        <div className="flex aspect-square items-center justify-center rounded-md bg-surface text-brand-700">
          {gallery.length > 0 ? (
            <ZoomImage src={gallery[shownImage]} alt={product.name} className="h-full w-full rounded-md" />
          ) : (
            <span aria-hidden className="text-6xl">
              🔩
            </span>
          )}
        </div>

        {gallery.length > 1 && (
          <ul aria-label="Photos du produit" className="flex flex-wrap gap-2">
            {gallery.map((src, index) => (
              <li key={src}>
                <button
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Voir la photo ${index + 1}`}
                  aria-current={index === shownImage}
                  className={`h-16 w-16 overflow-hidden rounded-md border-2 ${index === shownImage ? 'border-accent-500' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-col gap-4 md:w-1/2">
        <nav aria-label="Fil d'Ariane" className="text-xs text-brand-700">
          <Link href="/">Accueil</Link>
          {' / '}
          <Link href={`/categories/${product.category.slug}`}>{product.category.name}</Link>
        </nav>

        <h1 className="text-2xl font-semibold text-brand-900">{product.name}</h1>

        {product.description && <p className="text-brand-700">{product.description}</p>}

        <VariantPicker
          variants={product.variants}
          optionName={product.option_name}
          value={selectedVariant?.id ?? null}
          onChange={setSelectedVariantId}
        />

        <div className="flex items-center gap-3">
          <label htmlFor="quantity" className="text-sm text-brand-900">
            Quantité
          </label>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Diminuer la quantité"
            >
              −
            </Button>
            <span id="quantity" className="w-8 text-center">
              {quantity}
            </span>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Augmenter la quantité"
            >
              +
            </Button>
          </div>
        </div>

        <Button onClick={handleAddToCart} disabled={!canAddToCart}>
          {justAdded ? 'Ajouté ✓' : 'Ajouter au panier'}
        </Button>

        {selectedVariant && canAddToCart && (
          <WhatsappOrderButton
            line={{
              productName: product.name,
              variantLabel: fullVariantLabel,
              quantity,
              unitPrice: selectedVariant.effective_price,
            }}
          />
        )}
      </div>
    </div>
  )
}
