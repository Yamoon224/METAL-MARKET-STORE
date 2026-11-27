import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import type { Banner } from './types'

export interface HeroBannerProps {
  banner: Banner
  index?: number
}

const GRADIENTS = [
  'from-[#0f1b27] to-[#1c4a6b]',
  'from-[#3a1d08] to-[#c2540a]',
  'from-[#1b1230] to-[#4d2a8c]',
  'from-[#07391f] to-[#13924a]',
]

export function HeroBanner({ banner, index = 0 }: HeroBannerProps) {
  return (
    <Card className={`flex flex-col gap-2 border-0 bg-gradient-to-br ${GRADIENTS[index % GRADIENTS.length]} text-white`}>
      {banner.discount_label && <Badge tone="accent">{banner.discount_label}</Badge>}
      <h2 className="text-xl font-semibold">{banner.title}</h2>
      {banner.subtitle && <p className="text-sm text-white/80">{banner.subtitle}</p>}
      {banner.cta_link && banner.cta_label && (
        <Link
          href={banner.cta_link}
          className="mt-2 inline-flex w-fit items-center justify-center rounded-xl bg-accent-500 px-4 py-2 text-sm font-medium text-white hover:bg-accent-600"
        >
          {banner.cta_label}
        </Link>
      )}
    </Card>
  )
}
