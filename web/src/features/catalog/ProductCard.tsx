'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { PriceTag } from '@/components/ui/PriceTag'
import { Button } from '@/components/ui/Button'
import { useCartStore } from '@/features/cart/useCartStore'
import { QuantityStepper } from './QuantityStepper'
import { WhatsappOrderButton } from './WhatsappOrderButton'
import type { Product } from './types'

export interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const [quantity, setQuantity] = useState(1)
  const activeVariants = product.variants.filter((variant) => variant.is_active)
  const singleVariant = activeVariants.length === 1 ? activeVariants[0] : null

  const cheapestVariant = activeVariants.reduce<(typeof activeVariants)[number] | null>(
    (cheapest, variant) =>
      !cheapest || variant.effective_price < cheapest.effective_price ? variant : cheapest,
    null,
  )
  const hasPrice = !!cheapestVariant && cheapestVariant.effective_price > 0
  const discountPercent = cheapestVariant?.discount_percent ?? null

  function handleAddToCart() {
    if (!singleVariant) return

    addItem(
      {
        productVariantId: singleVariant.id,
        productName: product.name,
        productSlug: product.slug,
        variantLabel: singleVariant.label,
        unit: singleVariant.unit,
        unitPrice: singleVariant.effective_price,
      },
      quantity,
    )
  }

  return (
    <Card padding="sm" className="flex flex-col gap-3 transition-transform hover:-translate-y-1">
      <Link href={`/produits/${product.slug}`} className="flex flex-col gap-3">
        <div className="relative flex aspect-[4/3] items-center justify-center rounded-xl bg-surface text-brand-700">
          {discountPercent ? (
            <span className="absolute left-2 top-2 rounded-lg bg-accent-500 px-2 py-0.5 text-sm font-bold text-white">
              {`-${discountPercent}%`}
            </span>
          ) : null}
          {product.image_path ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image_path} alt={product.name} className="h-full w-full rounded-xl object-cover" />
          ) : (
            <span aria-hidden className="text-4xl">
              🔩
            </span>
          )}
        </div>
        <div>
          <p className="text-xs text-brand-700">{product.category.name}</p>
          <h3 className="font-semibold text-brand-900">{product.name}</h3>
          {singleVariant && <p className="text-xs text-brand-700">{singleVariant.label}</p>}
        </div>
      </Link>

      {hasPrice ? (
        <PriceTag
          price={cheapestVariant.effective_price}
          compareAtPrice={product.has_discount ? cheapestVariant.compare_at_price : null}
        />
      ) : (
        <p className="text-lg font-bold text-price">Sur devis</p>
      )}

      {singleVariant && hasPrice ? (
        <div className="mt-auto flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <QuantityStepper value={quantity} onChange={setQuantity} max={singleVariant.stock_quantity || undefined} />
            <Button onClick={handleAddToCart} className="flex-1 rounded-xl">
              Ajouter au panier
            </Button>
          </div>
          <WhatsappOrderButton
            line={{
              productName: product.name,
              variantLabel: singleVariant.label,
              quantity,
              unitPrice: singleVariant.effective_price,
            }}
          />
        </div>
      ) : (
        <Link
          href={hasPrice ? `/produits/${product.slug}` : '/devis'}
          className="mt-auto inline-flex items-center justify-center rounded-xl bg-accent-500 px-4 py-2 font-medium text-white transition-colors hover:bg-accent-600"
        >
          {hasPrice ? 'Voir les options' : 'Demander un devis'}
        </Link>
      )}
    </Card>
  )
}
