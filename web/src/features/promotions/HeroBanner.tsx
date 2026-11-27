import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import type { Banner } from './types'

export interface HeroBannerProps {
  banner: Banner
}

export function HeroBanner({ banner }: HeroBannerProps) {
  return (
    <Card className="flex flex-col gap-2 bg-brand-900 text-white">
      {banner.discount_label && <Badge tone="accent">{banner.discount_label}</Badge>}
      <h2 className="text-xl font-semibold">{banner.title}</h2>
      {banner.subtitle && <p className="text-sm text-white/80">{banner.subtitle}</p>}
      {banner.cta_link && banner.cta_label && (
        <Link
          href={banner.cta_link}
          className="mt-2 inline-flex w-fit items-center justify-center rounded-md bg-accent-500 px-4 py-2 text-sm font-medium text-white hover:bg-accent-600"
        >
          {banner.cta_label}
        </Link>
      )}
    </Card>
  )
}
