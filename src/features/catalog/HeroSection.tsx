'use client'

import Link from 'next/link'
import { HeroCarousel } from '@/features/promotions/HeroCarousel'
import { useCategories } from './useCategories'

export function HeroSection() {
  const { data: categories } = useCategories()

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-[14rem_1fr_14rem]">
      <aside className="hidden rounded-2xl border border-border bg-background p-5 lg:block">
        <h2 className="font-display text-xl font-extrabold text-brand-900">Catégories</h2>
        <ul className="mt-4 flex flex-col gap-3">
          {(categories ?? []).map((category) => (
            <li key={category.id}>
              <Link
                href={`/categories/${category.slug}`}
                className="flex items-center gap-2 text-sm font-semibold text-brand-900 hover:text-accent-500"
              >
                {category.icon && <span aria-hidden>{category.icon}</span>}
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/#produits" className="mt-4 inline-block text-sm font-bold text-brand-900">
          Tout voir ›
        </Link>
      </aside>

      <HeroCarousel />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
        <Link
          href="#flash"
          className="flex flex-col justify-center gap-1 rounded-2xl bg-orange-500 p-5 text-white"
        >
          <span className="font-display text-2xl font-extrabold">⚡ Ventes flash</span>
          <span className="text-sm text-white/90">Prix réduits jusqu’à minuit</span>
        </Link>
        <Link
          href="#meilleures-ventes"
          className="flex flex-col justify-center gap-1 rounded-2xl bg-green-600 p-5 text-white"
        >
          <span className="font-display text-2xl font-extrabold">🔥 Meilleures ventes</span>
          <span className="text-sm text-white/90">Les plus commandés</span>
        </Link>
      </div>
    </section>
  )
}
