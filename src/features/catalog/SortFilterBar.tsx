'use client'

import { clsx } from 'clsx'
import type { ProductSort } from './types'

export interface SortFilterBarProps {
  sort: ProductSort
  onSale: boolean
  onChange: (next: { sort: ProductSort; onSale: boolean }) => void
}

const SORT_OPTIONS: { value: ProductSort; label: string }[] = [
  { value: 'newest', label: 'Par catégorie' },
  { value: 'price_asc', label: 'Prix croissant' },
  { value: 'price_desc', label: 'Prix décroissant' },
]

export function SortFilterBar({ sort, onSale, onChange }: SortFilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="sr-only" htmlFor="product-sort">
        Trier par
      </label>
      <select
        id="product-sort"
        value={sort}
        onChange={(event) => onChange({ sort: event.target.value as ProductSort, onSale })}
        className="rounded-md border border-border bg-background px-3 py-1.5 text-sm text-brand-900"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <button
        type="button"
        aria-pressed={onSale}
        onClick={() => onChange({ sort, onSale: !onSale })}
        className={clsx(
          'rounded-full border border-border px-3 py-1.5 text-sm font-medium transition-colors',
          onSale ? 'bg-accent-500 text-white' : 'bg-background text-brand-900 hover:bg-surface',
        )}
      >
        En promotion
      </button>
    </div>
  )
}
