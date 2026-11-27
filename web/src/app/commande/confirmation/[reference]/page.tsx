'use client'

import { Suspense, use, useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { OrderRecap } from '@/features/orders/OrderRecap'
import { useLastOrderStore } from '@/features/orders/useLastOrderStore'

export default function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ reference: string }>
}) {
  return (
    <Suspense
      fallback={<main className="mx-auto w-full max-w-xl px-4 py-8 text-brand-700">Chargement…</main>}
    >
      <OrderConfirmation params={params} />
    </Suspense>
  )
}

function OrderConfirmation({ params }: { params: Promise<{ reference: string }> }) {
  const { reference } = use(params)
  const [hydrated, setHydrated] = useState(false)
  const order = useLastOrderStore((state) => state.order)
  const whatsappLink = useLastOrderStore((state) => state.whatsappLink)

  useEffect(() => {
    let cancelled = false

    Promise.resolve(useLastOrderStore.persist.rehydrate()).finally(() => {
      if (!cancelled) setHydrated(true)
    })

    return () => {
      cancelled = true
    }
  }, [])

  if (!hydrated) {
    return <main className="mx-auto w-full max-w-xl px-4 py-8 text-brand-700">Chargement…</main>
  }

  if (!order || order.reference !== reference || !whatsappLink) {
    return (
      <main className="mx-auto flex w-full max-w-xl flex-col items-start gap-3 px-4 py-8">
        <h1 className="text-2xl font-semibold text-brand-900">Commande introuvable</h1>
        <p className="text-brand-700">
          Si vous venez de commander, vérifiez vos messages WhatsApp pour la confirmation, ou
          retrouvez votre commande avec sa référence et votre téléphone.
        </p>
        <Link
          href={`/commande/suivi?reference=${encodeURIComponent(reference)}`}
          className="text-accent-600 underline"
        >
          Suivre ma commande
        </Link>
        <Link href="/" className="text-accent-600 underline">
          Retour à la boutique
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-8">
      <h1 className="text-2xl font-semibold text-brand-900">Merci pour votre commande !</h1>

      <OrderRecap order={order} />

      <p className="text-brand-700">
        Confirmez votre commande avec notre équipe sur WhatsApp pour organiser la livraison et le
        paiement à la réception.
      </p>

      <Button onClick={() => window.open(whatsappLink, '_blank', 'noopener,noreferrer')}>
        Continuer sur WhatsApp
      </Button>
    </main>
  )
}
