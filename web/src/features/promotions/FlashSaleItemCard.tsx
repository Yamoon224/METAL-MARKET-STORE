'use client'

import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { PriceTag } from '@/components/ui/PriceTag'
import { Button } from '@/components/ui/Button'
import { useCartStore } from '@/features/cart/useCartStore'
import type { FlashSaleItem } from './types'

export interface FlashSaleItemCardProps {
  item: FlashSaleItem
}

export function FlashSaleItemCard({ item }: FlashSaleItemCardProps) {
  const addItem = useCartStore((state) => state.addItem)

  function handleAddToCart() {
    addItem(
      {
        productVariantId: item.product_variant_id,
        productName: item.product_name ?? '',
        productSlug: item.product_slug ?? '',
        variantLabel: item.variant_label ?? '',
        unit: item.unit ?? '',
        unitPrice: item.sale_price,
      },
      1,
    )
  }

  return (
    <Card padding="sm" className="flex flex-col gap-2">
      <Link href={`/produits/${item.product_slug}`} className="flex flex-col gap-2">
        <div className="flex aspect-square items-center justify-center rounded-md bg-surface text-3xl">
          {item.product_image_path ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.product_image_path}
              alt={item.product_name ?? ''}
              className="h-full w-full rounded-md object-cover"
            />
          ) : (
            <span aria-hidden>🔩</span>
          )}
        </div>
        <div>
          <p className="font-medium text-brand-900">{item.product_name}</p>
          <p className="text-xs text-brand-700">{item.variant_label}</p>
        </div>
      </Link>
      <PriceTag price={item.sale_price} compareAtPrice={item.original_price} />
      <Button onClick={handleAddToCart}>Ajouter au panier</Button>
    </Card>
  )
}
