import { formatFcfa } from '@/lib/currency'

export interface WhatsappOrderLine {
  productName: string
  variantLabel: string
  quantity: number
  unitPrice: number
}

export function normalizeWhatsappNumber(raw: string | null | undefined): string | null {
  const digits = (raw ?? '').replace(/\D/g, '')

  return digits.length > 0 ? digits : null
}

export function buildProductWhatsappMessage(line: WhatsappOrderLine): string {
  const total = line.unitPrice * line.quantity

  return [
    'Bonjour METAL MARKET, je souhaite commander :',
    `• ${line.quantity} × ${line.productName} (${line.variantLabel})`,
    `Total : ${formatFcfa(total)}`,
  ].join('\n')
}

export function buildWhatsappUrl(number: string | null | undefined, message: string): string | null {
  const digits = normalizeWhatsappNumber(number)

  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : null
}
