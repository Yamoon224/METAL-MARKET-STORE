'use client'

import { useSiteSettings } from '@/features/settings/useSiteSettings'

export function FloatingContact() {
  const { data } = useSiteSettings()

  if (!data?.whatsapp_number && !data?.phone) {
    return null
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3">
      {data.whatsapp_number && (
        <a
          href={`https://wa.me/${data.whatsapp_number}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Nous écrire sur WhatsApp"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-2xl text-white shadow-lg"
        >
          💬
        </a>
      )}
      {data.phone && (
        <a
          href={`tel:${data.phone.replace(/\s/g, '')}`}
          aria-label="Appeler"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-500 text-2xl text-white shadow-lg"
        >
          📞
        </a>
      )}
    </div>
  )
}
