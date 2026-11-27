'use client'

import { useCartStore } from '@/features/cart/useCartStore'
import { useToastStore } from '@/features/toast/useToastStore'
import { ProductTile, categoryHue } from './ProductTile'
import type { Product } from './types'

export interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const showToast = useToastStore((state) => state.show)
  const activeVariants = product.variants.filter((variant) => variant.is_active)
  const singleVariant = activeVariants.length === 1 ? activeVariants[0] : null

  const cheapestVariant = activeVariants.reduce<(typeof activeVariants)[number] | null>(
    (cheapest, variant) =>
      !cheapest || variant.effective_price < cheapest.effective_price ? variant : cheapest,
    null,
  )
  const hasPrice = !!cheapestVariant && cheapestVariant.effective_price > 0
  const href = `/produits/${product.slug}`

  function handleAdd(quantity: number) {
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
    showToast(`${quantity} × ${product.name} ajouté au panier`)
  }

  return (
    <ProductTile
      href={href}
      name={product.name}
      unitLabel={singleVariant?.label ?? product.category.name}
      imageUrl={product.image_path}
      icon={product.category.icon}
      hue={categoryHue(product.category.id)}
      discountPercent={cheapestVariant?.discount_percent ?? null}
      price={hasPrice ? cheapestVariant.effective_price : null}
      compareAtPrice={product.has_discount ? cheapestVariant?.compare_at_price : null}
      ratingSeed={product.id}
      onAdd={singleVariant && hasPrice ? handleAdd : undefined}
      maxQuantity={singleVariant?.stock_quantity || undefined}
      whatsappLine={
        singleVariant && hasPrice
          ? {
              productName: product.name,
              variantLabel: singleVariant.label,
              quantity: 1,
              unitPrice: singleVariant.effective_price,
            }
          : undefined
      }
      fallbackCta={{
        href: hasPrice ? href : '/devis',
        label: hasPrice ? 'Voir les options' : 'Demander un devis',
      }}
    />
  )
}
