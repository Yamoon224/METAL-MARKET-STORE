'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useSiteSettings } from '@/features/settings/useSiteSettings'
import { CartBadge } from '@/features/cart/CartBadge'
import { isOpenNow } from '@/lib/openingHours'
import { SearchForm } from './SearchForm'

function StatusMessage({ openingHours }: { openingHours?: string }) {
  const [open, setOpen] = useState<boolean | null>(null)

  useEffect(() => {
    const update = () => setOpen(isOpenNow(openingHours, new Date()))

    update()
    const timer = setInterval(update, 60_000)

    return () => clearInterval(timer)
  }, [openingHours])

  if (open === null) {
    return <span>Une question ? Écrivez-nous sur WhatsApp</span>
  }

  return (
    <span className="flex items-center gap-2">
      <span aria-hidden className={`h-2 w-2 rounded-full ${open ? 'bg-whatsapp' : 'bg-red-500'}`} />
      {open ? 'Ouvert — réponse rapide' : 'Fermé — votre message sera traité à l’ouverture'}
    </span>
  )
}

export function SiteHeader() {
  const { data } = useSiteSettings()
  const phoneHref = data?.phone ? `tel:${data.phone.replace(/\s/g, '')}` : undefined

  return (
    <header className="sticky top-0 z-30 bg-header text-white">
      <div className="border-b border-white/10 text-xs text-white/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2">
          <StatusMessage openingHours={data?.opening_hours} />
          <span className="hidden sm:inline">Livraison partout en Côte d’Ivoire</span>
          <span className="hidden md:inline">Paiement à la livraison</span>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:flex-nowrap sm:gap-5">
        <Link href="/" className="font-display text-3xl font-extrabold leading-[0.9] tracking-tight">
          <span className="block">METAL</span>
          <span className="block text-accent-500">MARKET</span>
        </Link>

        <div className="order-last w-full sm:order-none sm:flex-1">
          <SearchForm />
        </div>

        <div className="ml-auto flex items-center gap-2">
          {phoneHref && (
            <a
              href={phoneHref}
              className="hidden items-center gap-2 rounded-xl bg-white/5 px-4 py-2.5 text-sm font-semibold hover:bg-white/10 sm:flex"
            >
              <span aria-hidden>📞</span>
              Appeler
            </a>
          )}
          <CartBadge />
        </div>
      </div>
    </header>
  )
}
