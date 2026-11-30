'use client'

import { useState } from 'react'
import Link from 'next/link'
import { formatFcfa } from '@/lib/currency'
import { WhatsappIcon } from '@/components/ui/WhatsappIcon'
import { useSiteSettings } from '@/features/settings/useSiteSettings'
import { QuantityStepper } from './QuantityStepper'
import { buildProductWhatsappMessage, buildWhatsappUrl, type WhatsappOrderLine } from './whatsapp'

const HUES = [28, 205, 170, 12, 265, 350]

/** Stable small integer derived from an id (UUIDs are not numeric). */
function seedFrom(value: string | number): number {
  if (typeof value === 'number') {
    return Math.abs(value)
  }

  return Array.from(value).reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) % 100_003, 7)
}

export function categoryHue(categoryId: string | null | undefined): number {
  return HUES[seedFrom(categoryId ?? '') % HUES.length]
}

/** Placeholder review count derived from the product id until real reviews exist. */
export function placeholderReviewCount(seed: string | number): number {
  return ((seedFrom(seed) * 37) % 170) + 12
}

export interface ProductTileProps {
  href: string
  name: string
  unitLabel?: string | null
  imageUrl?: string | null
  icon?: string | null
  hue?: number
  discountPercent?: number | null
  /** `null` means "sur devis". */
  price: number | null
  compareAtPrice?: number | null
  ratingSeed: string | number
  /** Present when the product can be added to the cart straight from the card. */
  onAdd?: (quantity: number) => void
  maxQuantity?: number
  whatsappLine?: WhatsappOrderLine
  /** Shown instead of the add-to-cart row (multi-variant or on-quote products). */
  fallbackCta?: { href: string; label: string }
}

export function ProductTile({
  href,
  name,
  unitLabel,
  imageUrl,
  icon,
  hue = 28,
  discountPercent,
  price,
  compareAtPrice,
  ratingSeed,
  onAdd,
  maxQuantity,
  whatsappLine,
  fallbackCta,
}: ProductTileProps) {
  const { data: settings } = useSiteSettings()
  const [quantity, setQuantity] = useState(1)
  const whatsappUrl = whatsappLine
    ? buildWhatsappUrl(settings?.whatsapp_number, buildProductWhatsappMessage({ ...whatsappLine, quantity }))
    : null

  return (
    <article className="flex flex-col rounded-2xl border border-border bg-background p-2.5 transition-transform hover:-translate-y-1 hover:shadow-xl">
      <Link
        href={href}
        className="relative grid h-28 place-items-center overflow-hidden rounded-xl text-5xl"
        style={{ background: `color-mix(in srgb, hsl(${hue} 85% 55%) 17%, var(--background))` }}
      >
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageUrl} alt={name} className="h-full w-full object-cover" />
        ) : (
          <span aria-hidden>{icon ?? '🔩'}</span>
        )}
        {discountPercent ? (
          <span className="absolute left-2 top-2 rounded-lg bg-accent-500 px-2 py-0.5 font-display text-sm font-bold text-white">
            {`-${discountPercent}%`}
          </span>
        ) : null}
      </Link>

      <h3 className="mt-2.5 font-display text-lg font-semibold leading-tight text-brand-900">
        <Link href={href} className="hover:text-price">
          {name}
        </Link>
      </h3>
      {unitLabel && <p className="text-xs text-brand-700">{unitLabel}</p>}

      <p className="mt-1.5 text-xs text-[#f5a000]" aria-label="Note : 5 sur 5">
        ★★★★★<span className="ml-1 text-brand-700">({placeholderReviewCount(ratingSeed)})</span>
      </p>

      <p className="my-1.5 font-display text-xl font-bold text-price">
        {price ? (
          <>
            {formatFcfa(price)}
            {compareAtPrice && compareAtPrice > price ? (
              <s className="ml-1.5 font-sans text-sm font-normal text-brand-700">
                {compareAtPrice.toLocaleString('fr-FR')}
              </s>
            ) : null}
          </>
        ) : (
          'Sur devis'
        )}
      </p>

      {onAdd && price ? (
        <div className="mt-auto flex flex-wrap items-center gap-1.5 sm:flex-nowrap">
          <div className="flex basis-full sm:basis-auto [&>div]:w-full sm:[&>div]:w-auto">
            <QuantityStepper value={quantity} onChange={setQuantity} max={maxQuantity} />
          </div>
          <button
            type="button"
            onClick={() => onAdd(quantity)}
            className="h-9 min-w-0 flex-1 rounded-lg bg-accent-500 px-2 text-sm font-semibold text-white hover:brightness-105 active:scale-[0.97]"
          >
            Ajouter
          </button>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Commander ce produit sur WhatsApp"
              aria-label="Commander sur WhatsApp"
              className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-whatsapp text-white hover:brightness-105"
            >
              <WhatsappIcon className="h-[18px] w-[18px]" />
            </a>
          )}
        </div>
      ) : (
        fallbackCta && (
          <Link
            href={fallbackCta.href}
            className="mt-auto inline-flex h-9 items-center justify-center rounded-lg bg-accent-500 px-3 text-sm font-semibold text-white hover:brightness-105"
          >
            {fallbackCta.label}
          </Link>
        )
      )}
    </article>
  )
}
