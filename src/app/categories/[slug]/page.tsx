import { Suspense } from 'react'
import Link from 'next/link'
import { CategoryPageContent } from '@/features/catalog/CategoryPageContent'
import { CartBadge } from '@/features/cart/CartBadge'
import { SiteFooter } from '@/features/settings/SiteFooter'

async function Content({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return <CategoryPageContent slug={slug} />
}

export default function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="flex items-center justify-between border-b border-border px-4 py-3">
        <Link href="/" className="text-lg font-bold text-brand-900">
          METAL<span className="text-accent-500"> MARKET</span>
        </Link>
        <CartBadge />
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
        <Suspense fallback={<p className="text-brand-700">Chargement…</p>}>
          <Content params={params} />
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  )
}
