import { ProductRail, RailItem } from '@/features/catalog/ProductRail'
import { CountdownTimer } from './CountdownTimer'
import { FlashSaleItemCard } from './FlashSaleItemCard'
import type { FlashSale } from './types'

export interface FlashSaleSectionProps {
  flashSale: FlashSale
}

export function FlashSaleSection({ flashSale }: FlashSaleSectionProps) {
  return (
    <ProductRail
      title={`⚡ ${flashSale.name}`}
      action={
        <span className="flex items-center gap-2 text-sm">
          Fin dans
          <span className="rounded-md bg-black px-2 py-0.5">
            <CountdownTimer endsAt={flashSale.ends_at} />
          </span>
        </span>
      }
    >
      {flashSale.items.map((item) => (
        <RailItem key={item.id}>
          <FlashSaleItemCard item={item} />
        </RailItem>
      ))}
    </ProductRail>
  )
}
