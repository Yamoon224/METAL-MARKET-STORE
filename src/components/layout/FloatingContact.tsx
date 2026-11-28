'use client'

import { WhatsappIcon } from '@/components/ui/WhatsappIcon'
import { buildWhatsappUrl } from '@/features/catalog/whatsapp'
import { useCartStore } from '@/features/cart/useCartStore'
import { useSiteSettings } from '@/features/settings/useSiteSettings'

const GREETING = 'Bonjour METAL MARKET, j’ai une question sur vos produits.'

export function FloatingContact() {
  const { data } = useSiteSettings()
  const items = useCartStore((state) => state.items)

  const lines = items.map((item) => `• ${item.quantity} × ${item.productName} (${item.variantLabel})`)
  const message = lines.length > 0 ? `Bonjour METAL MARKET, je souhaite commander :\n${lines.join('\n')}` : GREETING
  const whatsappUrl = buildWhatsappUrl(data?.whatsapp_number, message)
  const phoneHref = data?.phone ? `tel:${data.phone.replace(/\s/g, '')}` : null

  if (!whatsappUrl && !phoneHref) {
    return null
  }

  return (
    <>
      <div className="fixed bottom-[18px] right-[18px] z-[15] hidden flex-col gap-2.5 md:flex">
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_8px_20px_rgba(0,0,0,0.27)] transition-transform hover:scale-110"
          >
            <WhatsappIcon className="h-[30px] w-[30px]" />
          </a>
        )}
        {phoneHref && (
          <a
            href={phoneHref}
            aria-label="Appeler"
            className="grid h-14 w-14 place-items-center rounded-full bg-accent-500 text-[26px] shadow-[0_8px_20px_rgba(0,0,0,0.27)] transition-transform hover:scale-110"
          >
            📞
          </a>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-[15] grid grid-cols-2 gap-2 border-t border-border bg-background px-3 py-2.5 md:hidden">
        {phoneHref && (
          <a
            href={phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-500 px-4 py-3 font-semibold text-white"
          >
            📞 Appeler
          </a>
        )}
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 py-3 font-semibold text-white"
          >
            <WhatsappIcon /> WhatsApp
          </a>
        )}
      </div>
    </>
  )
}
