'use client'

import { clsx } from 'clsx'
import { PriceTag } from '@/components/ui/PriceTag'
import type { ProductVariant } from './types'

export interface VariantPickerProps {
  variants: ProductVariant[]
  value: string | null
  onChange: (variantId: string) => void
  /** Name of the option the variants represent (e.g. "Pointure"). */
  optionName?: string | null
}

export function VariantPicker({ variants, value, onChange, optionName }: VariantPickerProps) {
  const selectedVariant = variants.find((variant) => variant.id === value)

  if (optionName) {
    return (
      <div role="radiogroup" aria-label={optionName} className="flex flex-col gap-2">
        <p className="text-sm font-medium text-brand-900">
          {optionName}
          {selectedVariant ? ` : ${selectedVariant.label}` : ''}
        </p>
        <div className="flex flex-wrap gap-2">
          {variants.map((variant) => {
            const outOfStock = !variant.is_active || variant.stock_quantity <= 0
            const selected = value === variant.id

            return (
              <label
                key={variant.id}
                className={clsx(
                  'min-w-12 cursor-pointer rounded-md border px-3 py-2 text-center text-sm transition-colors',
                  selected ? 'border-accent-500 bg-accent-500 text-white' : 'border-border bg-background text-brand-900 hover:border-accent-500',
                  outOfStock && 'cursor-not-allowed line-through opacity-40 hover:border-border',
                )}
              >
                <input
                  type="radio"
                  name="variant"
                  className="sr-only"
                  value={variant.id}
                  checked={selected}
                  disabled={outOfStock}
                  aria-label={outOfStock ? `${variant.label} (rupture de stock)` : variant.label}
                  onChange={() => onChange(variant.id)}
                />
                {variant.label}
              </label>
            )
          })}
        </div>
        {selectedVariant && (
          <PriceTag price={selectedVariant.effective_price} compareAtPrice={selectedVariant.compare_at_price} />
        )}
      </div>
    )
  }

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
