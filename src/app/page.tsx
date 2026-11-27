import Link from 'next/link'
import { Suspense } from 'react'
import { ActiveFlashSales } from '@/features/promotions/ActiveFlashSales'
import { BestSellersSection } from '@/features/catalog/BestSellersSection'
import { CatalogueSection } from '@/features/catalog/CatalogueSection'
import { CategoryChips } from '@/features/catalog/CategoryChips'
import { CategoryRails } from '@/features/catalog/CategoryRails'
import { HeroSection } from '@/features/catalog/HeroSection'

const STEPS = ['Choisissez vos produits', 'Envoyez sur WhatsApp ou appelez', 'Recevez, payez à la livraison']

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-6">
      <CategoryChips />

      <HeroSection />

      <section className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {STEPS.map((label, index) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 text-[15px] text-brand-900"
          >
            <b className="font-display text-3xl font-extrabold text-accent-500">{index + 1}</b>
            {label}
          </div>
        ))}
      </section>

      <ActiveFlashSales />

      <BestSellersSection />

      <CategoryRails />

      <Suspense fallback={null}>
        <CatalogueSection />
      </Suspense>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-background p-6">
        <div>
          <h2 className="font-display text-3xl font-bold text-brand-900">
            Un gros chantier ? Un produit introuvable ?
          </h2>
          <p className="text-sm text-brand-700">Donnez-nous vos quantités, nous préparons un devis.</p>
        </div>
        <Link
          href="/devis"
          className="inline-flex items-center justify-center rounded-xl bg-accent-500 px-5 py-3 font-semibold text-white hover:brightness-105"
        >
          Demander un devis
        </Link>
      </section>
    </main>
  )
}
