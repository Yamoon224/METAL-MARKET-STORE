'use client'

import { WhatsappIcon } from '@/components/ui/WhatsappIcon'
import { buildWhatsappUrl } from '@/features/catalog/whatsapp'
import { useCartStore } from '@/features/cart/useCartStore'
import { useSiteSettings } from '@/features/settings/useSiteSettings'

export function QuoteHelpSection() {
  const { data } = useSiteSettings()
  const items = useCartStore((state) => state.items)

  const lines = items.map((item) => `• ${item.quantity} × ${item.productName} (${item.variantLabel})`)
  const message = `Bonjour METAL MARKET, je souhaite un devis pour :${lines.length > 0 ? `\n${lines.join('\n')}` : ''}`
  const whatsappUrl = buildWhatsappUrl(data?.whatsapp_number, message)
  const phoneHref = data?.phone ? `tel:${data.phone.replace(/\s/g, '')}` : null

  return (
    <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-background p-6">
      <div>
        <h2 className="font-display text-3xl font-bold text-brand-900">Un gros chantier ? Un produit introuvable ?</h2>
        <p className="text-sm text-brand-700">Donnez-nous vos quantités, nous préparons un devis.</p>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-[18px] py-3 font-semibold text-white hover:brightness-105 active:scale-[0.97]"
          >
            <WhatsappIcon /> Demander un devis
          </a>
        )}
        {phoneHref && (
          <a
            href={phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-header px-[18px] py-3 font-semibold text-white hover:brightness-110 active:scale-[0.97]"
          >
            📞 Appeler
          </a>
        )}
      </div>
    </section>
  )
}
