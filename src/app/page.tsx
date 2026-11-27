import Link from 'next/link'
import { Suspense } from 'react'
import { ActiveFlashSales } from '@/features/promotions/ActiveFlashSales'
import { BestSellersSection } from '@/features/catalog/BestSellersSection'
import { CatalogueSection } from '@/features/catalog/CatalogueSection'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { CategoryChips } from '@/features/catalog/CategoryChips'
import { HeroSection } from '@/features/catalog/HeroSection'
import { SiteFooter } from '@/features/settings/SiteFooter'

const TRUST_STRIP = [
  {
    icon: '🚚',
    title: 'Livraison partout en Côte d’Ivoire',
    description: 'Paiement à la livraison, en toute confiance.',
  },
  {
    icon: '🏗️',
    title: 'Gros chantier ?',
    description: 'Devis gratuit pour vos quantités, contactez un conseiller.',
  },
  {
    icon: '💬',
    title: 'Commande simple',
    description: 'Choisissez vos produits, confirmez via WhatsApp.',
  },
]

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-6">
        <CategoryChips />

        <HeroSection />

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {TRUST_STRIP.map((item) => (
            <div key={item.title} className="flex items-start gap-3 rounded-2xl border border-border bg-background p-4">
              <span aria-hidden className="text-2xl">
                {item.icon}
              </span>
              <div>
                <p className="font-medium text-brand-900">{item.title}</p>
                <p className="text-sm text-brand-700">{item.description}</p>
              </div>
            </div>
          ))}
        </section>

        <ActiveFlashSales />

        <BestSellersSection />

        <Suspense fallback={null}>
          <CatalogueSection />
        </Suspense>

        <section className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-background p-6 text-center">
          <h2 className="text-lg font-semibold text-brand-900">
            Un gros chantier ? Un produit introuvable ?
          </h2>
          <Link
            href="/devis"
            className="inline-flex items-center justify-center rounded-xl bg-accent-500 px-5 py-2.5 font-medium text-white hover:bg-accent-600"
          >
            Demander un devis
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
