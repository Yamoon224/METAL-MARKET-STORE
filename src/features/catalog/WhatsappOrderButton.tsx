'use client'

import { useSiteSettings } from '@/features/settings/useSiteSettings'
import { buildProductWhatsappMessage, buildWhatsappUrl, type WhatsappOrderLine } from './whatsapp'

export interface WhatsappOrderButtonProps {
  line: WhatsappOrderLine
  className?: string
}

export function WhatsappOrderButton({ line, className }: WhatsappOrderButtonProps) {
  const { data } = useSiteSettings()
  const url = buildWhatsappUrl(data?.whatsapp_number, buildProductWhatsappMessage(line))

  if (!url) {
    return null
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-3 py-2 text-sm font-semibold text-white hover:brightness-105 ${className ?? ''}`}
    >
      <span aria-hidden>💬</span>
      Commander sur WhatsApp
    </a>
  )
}
