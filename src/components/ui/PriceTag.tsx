import { formatFcfa } from '@/lib/currency'
import { Badge } from './Badge'

export interface PriceTagProps {
  price: number
  compareAtPrice?: number | null
  className?: string
}

export function PriceTag({ price, compareAtPrice, className }: PriceTagProps) {
  const hasDiscount = typeof compareAtPrice === 'number' && compareAtPrice > price
  const discountPercent = hasDiscount
    ? Math.round(((compareAtPrice! - price) / compareAtPrice!) * 100)
    : null

  return (
    <div className={className}>
      <div className="flex items-baseline gap-2">
        <span className="text-lg font-bold text-price">{formatFcfa(price)}</span>
        {hasDiscount && (
          <span className="text-sm text-brand-700 line-through">{formatFcfa(compareAtPrice!)}</span>
        )}
      </div>
      {hasDiscount && <Badge tone="accent">{`-${discountPercent}%`}</Badge>}
    </div>
  )
}
