'use client'

import { useBanners } from './useBanners'
import { HeroBanner } from './HeroBanner'

export function BannersSection() {
  const { data } = useBanners()

  if (!data || data.length === 0) {
    return null
  }

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {data.map((banner, index) => (
        <HeroBanner key={banner.id} banner={banner} index={index} />
      ))}
    </section>
  )
}
