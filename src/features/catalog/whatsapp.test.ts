import { describe, expect, it } from 'vitest'
import { buildProductWhatsappMessage, buildWhatsappUrl, normalizeWhatsappNumber } from './whatsapp'

describe('whatsapp helpers', () => {
  it('keeps digits only in the number', () => {
    expect(normalizeWhatsappNumber('+225 07 07 20 97 79')).toBe('2250707209779')
  })

  it('returns null for a missing or empty number', () => {
    expect(normalizeWhatsappNumber(undefined)).toBeNull()
    expect(normalizeWhatsappNumber('  ')).toBeNull()
    expect(buildWhatsappUrl(undefined, 'x')).toBeNull()
  })

  it('builds a message with product, variant, quantity and total', () => {
    const message = buildProductWhatsappMessage({
      productName: 'Fer à béton',
      variantLabel: 'Ø12',
      quantity: 3,
      unitPrice: 5000,
    })

    expect(message).toContain('3 × Fer à béton (Ø12)')
    expect(message.replace(/\s/g, ' ')).toContain('Total : 15 000 FCFA')
  })

  it('builds an encoded wa.me url', () => {
    const url = buildWhatsappUrl('225 07', 'Bonjour & merci')

    expect(url).toBe(`https://wa.me/22507?text=${encodeURIComponent('Bonjour & merci')}`)
  })
})
