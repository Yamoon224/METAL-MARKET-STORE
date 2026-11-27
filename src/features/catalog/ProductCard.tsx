'use client'

import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { PriceTag } from '@/components/ui/PriceTag'
import { Button } from '@/components/ui/Button'
import { useCartStore } from '@/features/cart/useCartStore'
import type { Product } from './types'

export interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const activeVariants = product.variants.filter((variant) => variant.is_active)
  const singleVariant = activeVariants.length === 1 ? activeVariants[0] : null

  const cheapestVariant = activeVariants.reduce<(typeof activeVariants)[number] | null>(
    (cheapest, variant) =>
      !cheapest || variant.effective_price < cheapest.effective_price ? variant : cheapest,
    null,
  )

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
      1,
    )
  }

  return (
    <Card padding="sm" className="flex flex-col gap-3">
      <Link href={`/produits/${product.slug}`} className="flex flex-col gap-3">
        <div className="flex aspect-square items-center justify-center rounded-md bg-surface text-brand-700">
          {product.image_path ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image_path} alt={product.name} className="h-full w-full rounded-md object-cover" />
          ) : (
            <span aria-hidden className="text-3xl">
              🔩
            </span>
          )}
        </div>
        <div>
          <p className="text-xs text-brand-700">{product.category.name}</p>
          <h3 className="font-medium text-brand-900">{product.name}</h3>
        </div>
      </Link>
      {cheapestVariant && (
        <PriceTag
          price={cheapestVariant.effective_price}
          compareAtPrice={product.has_discount ? cheapestVariant.compare_at_price : null}
        />
      )}
      {singleVariant ? (
        <Button onClick={handleAddToCart}>Ajouter au panier</Button>
      ) : (
        <Link
          href={`/produits/${product.slug}`}
          className="inline-flex items-center justify-center rounded-md bg-accent-500 px-4 py-2 font-medium text-white transition-colors hover:bg-accent-600"
        >
          Voir les options
        </Link>
      )}
    </Card>
  )
}
