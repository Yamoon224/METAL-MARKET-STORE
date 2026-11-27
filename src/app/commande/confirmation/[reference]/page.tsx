'use client'

import { use } from 'react'
import Link from 'next/link'
import { formatFcfa } from '@/lib/currency'
import { Button } from '@/components/ui/Button'
import { useLastOrderStore } from '@/features/orders/useLastOrderStore'

export default function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ reference: string }>
}) {
  const { reference } = use(params)
  const order = useLastOrderStore((state) => state.order)
  const whatsappLink = useLastOrderStore((state) => state.whatsappLink)

  if (!order || order.reference !== reference || !whatsappLink) {
    return (
      <main className="mx-auto flex w-full max-w-xl flex-col items-start gap-3 px-4 py-8">
        <h1 className="text-2xl font-semibold text-brand-900">Commande introuvable</h1>
        <p className="text-brand-700">
          Si vous venez de commander, vérifiez vos messages WhatsApp pour la confirmation.
        </p>
        <Link href="/" className="text-accent-600 underline">
          Retour à la boutique
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-8">
      <h1 className="text-2xl font-semibold text-brand-900">Merci pour votre commande !</h1>
      <p className="text-brand-700">
        Référence : <span className="font-medium">{order.reference}</span>
      </p>

      <div className="flex flex-col divide-y divide-border">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center justify-between py-2">
            <span>
              {item.quantity} × {item.product_name} ({item.variant_label})
            </span>
            <span className="font-medium">{formatFcfa(item.line_total)}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-border pt-2 text-lg font-semibold text-brand-900">
        <span>Total</span>
        <span>{formatFcfa(order.total)}</span>
      </div>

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
