'use client'

import { useCartStore } from '@/features/cart/useCartStore'
import { ProductTile } from '@/features/catalog/ProductTile'
import { useToastStore } from '@/features/toast/useToastStore'
import type { FlashSaleItem } from './types'

export interface FlashSaleItemCardProps {
  item: FlashSaleItem
}

export function FlashSaleItemCard({ item }: FlashSaleItemCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const showToast = useToastStore((state) => state.show)
  const name = item.product_name ?? ''

  function handleAdd(quantity: number) {
    addItem(
      {
        productVariantId: item.product_variant_id,
        productName: name,
        productSlug: item.product_slug ?? '',
        variantLabel: item.variant_label ?? '',
        unit: item.unit ?? '',
        unitPrice: item.sale_price,
      },
      quantity,
    )
    showToast(`${quantity} × ${name} ajouté au panier`)
  }

  return (
    <ProductTile
      href={`/produits/${item.product_slug}`}
      name={name}
      unitLabel={item.variant_label}
      imageUrl={item.product_image_path}
      discountPercent={item.discount_percent}
      price={item.sale_price}
      compareAtPrice={item.original_price}
      ratingSeed={item.product_variant_id}
      onAdd={handleAdd}
      whatsappLine={{
        productName: name,
        variantLabel: item.variant_label ?? '',
        quantity: 1,
        unitPrice: item.sale_price,
      }}
    />
  )
}
