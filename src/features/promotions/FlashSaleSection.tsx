import { CountdownTimer } from './CountdownTimer'
import { FlashSaleItemCard } from './FlashSaleItemCard'
import type { FlashSale } from './types'

export interface FlashSaleSectionProps {
  flashSale: FlashSale
}

export function FlashSaleSection({ flashSale }: FlashSaleSectionProps) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-brand-900">⚡ {flashSale.name}</h2>
        <div className="flex items-center gap-2 text-brand-700">
          <span className="text-sm">Se termine dans</span>
          <CountdownTimer endsAt={flashSale.ends_at} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {flashSale.items.map((item) => (
          <FlashSaleItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
