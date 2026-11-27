'use client'

import Link from 'next/link'
import { useSiteSettings } from './useSiteSettings'

export function SiteFooter() {
  const { data } = useSiteSettings()

  return (
    <footer className="mt-auto border-t border-border bg-header px-4 py-8 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 text-sm">
        <p className="text-lg font-semibold">METAL MARKET</p>
        <p className="text-white/80">Construire aujourd&apos;hui, bâtir demain</p>
        {data?.address && <p>{data.address}</p>}
        {data?.phone && <p>Tél : {data.phone}</p>}
        {data?.opening_hours && <p>{data.opening_hours}</p>}
        <Link href="/commande/suivi" className="w-fit underline underline-offset-2">
          Suivre ma commande
        </Link>
        <p className="mt-4 text-xs text-white/60">
          Prix indicatifs, à valider avant publication.
        </p>
      </div>
    </footer>
  )
}
