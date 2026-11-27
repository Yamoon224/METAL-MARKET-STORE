'use client'

import { clsx } from 'clsx'
import type { Category } from './types'

export interface CategoryBarProps {
  categories: Category[]
  selectedSlug?: string | null
  onSelect: (slug: string | null) => void
}

export function CategoryBar({ categories, selectedSlug, onSelect }: CategoryBarProps) {
  return (
    <nav
      aria-label="Catégories"
      className="flex gap-2 overflow-x-auto pb-2"
    >
      <button
        type="button"
        onClick={() => onSelect(null)}
        aria-pressed={!selectedSlug}
        className={clsx(
          'shrink-0 rounded-full border border-border px-3 py-1.5 text-sm font-medium transition-colors',
          !selectedSlug ? 'bg-brand-900 text-background' : 'bg-background text-brand-900 hover:bg-surface',
        )}
      >
        Tout voir
      </button>
      {categories.map((category) => {
        const isSelected = category.slug === selectedSlug

        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onSelect(category.slug)}
            aria-pressed={isSelected}
            className={clsx(
              'shrink-0 rounded-full border border-border px-3 py-1.5 text-sm font-medium transition-colors',
              isSelected ? 'bg-brand-900 text-background' : 'bg-background text-brand-900 hover:bg-surface',
            )}
          >
            {category.icon && <span className="mr-1">{category.icon}</span>}
            {category.name}
          </button>
        )
      })}
    </nav>
  )
}
