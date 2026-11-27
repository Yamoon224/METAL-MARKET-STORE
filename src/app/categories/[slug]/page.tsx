import { Suspense } from 'react'
import { CategoryPageContent } from '@/features/catalog/CategoryPageContent'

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
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
      <Suspense fallback={<p className="text-brand-700">Chargement…</p>}>
        <Content params={params} />
      </Suspense>
    </main>
  )
}
