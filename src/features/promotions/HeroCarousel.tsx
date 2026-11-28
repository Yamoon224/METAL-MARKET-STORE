'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useBanners } from './useBanners'

const GRADIENTS = [
  'from-[#0f1b27] to-[#1c4a6b]',
  'from-[#3a1d08] to-[#c2540a]',
  'from-[#1b1230] to-[#4d2a8c]',
  'from-[#07391f] to-[#13924a]',
]

const ARROW =
  'absolute top-1/2 hidden h-10 w-10 sm:flex -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-lg text-header'

export function HeroCarousel() {
  const { data: banners } = useBanners()
  const [index, setIndex] = useState(0)
  const count = banners?.length ?? 0

  useEffect(() => {
    if (count < 2) return

    const timer = setInterval(() => setIndex((current) => (current + 1) % count), 6000)

    return () => clearInterval(timer)
  }, [count])

  if (!banners || count === 0) {
    return <div className="min-h-[24rem] rounded-2xl bg-header" />
  }

  const active = index % count
  const banner = banners[active]

  return (
    <section
      aria-roledescription="carrousel"
      className={`relative flex min-h-[18rem] overflow-hidden sm:min-h-[24rem] rounded-2xl bg-gradient-to-br ${GRADIENTS[active % GRADIENTS.length]} text-white`}
    >
      <div className="relative z-10 flex max-w-[75%] flex-col items-start justify-center gap-3 px-5 py-6 sm:max-w-[65%] sm:gap-4 sm:px-14 sm:py-8">
        {banner.discount_label && (
          <span className="rounded-md bg-yellow-400 px-3 py-1 text-sm font-bold text-black">
            {banner.discount_label}
          </span>
        )}
        <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-5xl">{banner.title}</h2>
        {banner.subtitle && <p className="text-white/80">{banner.subtitle}</p>}
        {banner.cta_link && banner.cta_label && (
          <Link
            href={banner.cta_link}
            className="rounded-xl bg-accent-500 px-5 py-3 text-sm font-semibold text-white hover:bg-accent-600"
          >
            {banner.cta_label}
          </Link>
        )}
      </div>

      {banner.image_path && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={banner.image_path} alt="" className="absolute bottom-0 right-0 h-3/5 object-contain sm:h-4/5" />
      )}

      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Bannière précédente"
            onClick={() => setIndex((active - 1 + count) % count)}
            className={`${ARROW} left-3`}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Bannière suivante"
            onClick={() => setIndex((active + 1) % count)}
            className={`${ARROW} right-3`}
          >
            ›
          </button>
          <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
            {banners.map((item, dotIndex) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Bannière ${dotIndex + 1}`}
                aria-current={dotIndex === active}
                onClick={() => setIndex(dotIndex)}
                className={`h-2 rounded-full transition-all ${dotIndex === active ? 'w-7 bg-white' : 'w-2 bg-white/50'}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
