import { Suspense } from 'react'
import { ProductDetail } from '@/features/catalog/ProductDetail'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/features/settings/SiteFooter'

async function Content({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return <ProductDetail slug={slug} />
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
        <Suspense fallback={<p className="text-brand-700">Chargement…</p>}>
          <Content params={params} />
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  )
}
