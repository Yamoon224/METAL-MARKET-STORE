import { Suspense } from 'react'
import { TrackOrderForm } from '@/features/orders/TrackOrderForm'

async function TrackForm({
  searchParams,
}: {
  searchParams: Promise<{ reference?: string }>
}) {
  const { reference } = await searchParams

  return <TrackOrderForm initialReference={reference ?? ''} />
}

export default function TrackOrderPage({
  searchParams,
}: {
  searchParams: Promise<{ reference?: string }>
}) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-8">
      <h1 className="text-2xl font-semibold text-brand-900">Suivre ma commande</h1>
      <p className="text-brand-700">
        Saisissez la référence reçue à la commande et le téléphone utilisé pour la retrouver.
      </p>
      <Suspense fallback={<p className="text-brand-700">Chargement…</p>}>
        <TrackForm searchParams={searchParams} />
      </Suspense>
    </main>
  )
}
