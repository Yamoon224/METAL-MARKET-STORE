'use client'

import { clsx } from 'clsx'
import { PriceTag } from '@/components/ui/PriceTag'
import type { ProductVariant } from './types'

export interface VariantPickerProps {
  variants: ProductVariant[]
  value: number | null
  onChange: (variantId: number) => void
}

export function VariantPicker({ variants, value, onChange }: VariantPickerProps) {
  return (
    <div role="radiogroup" aria-label="Choix de la variante" className="flex flex-col gap-2">
      {variants.map((variant) => {
        const outOfStock = !variant.is_active || variant.stock_quantity <= 0
        const selected = value === variant.id

        return (
          <label
            key={variant.id}
            className={clsx(
              'flex cursor-pointer items-center justify-between gap-3 rounded-md border px-3 py-2 transition-colors',
              selected ? 'border-accent-500 bg-surface' : 'border-border bg-background',
              outOfStock && 'cursor-not-allowed opacity-50',
            )}
          >
            <span className="flex items-center gap-2">
              <input
                type="radio"
                name="variant"
                value={variant.id}
                checked={selected}
                disabled={outOfStock}
                onChange={() => onChange(variant.id)}
              />
              <span className="text-sm text-brand-900">
                {variant.label} <span className="text-brand-700">({variant.unit})</span>
              </span>
            </span>
            {outOfStock ? (
              <span className="text-xs font-medium text-brand-700">Rupture de stock</span>
            ) : (
              <PriceTag price={variant.effective_price} compareAtPrice={variant.compare_at_price} />
            )}
          </label>
        )
      })}
    </div>
  )
}
