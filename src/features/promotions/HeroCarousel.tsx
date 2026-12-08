'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { WhatsappIcon } from '@/components/ui/WhatsappIcon'
import { useCategories } from '@/features/catalog/useCategories'
import { buildWhatsappUrl } from '@/features/catalog/whatsapp'
import { useSiteSettings } from '@/features/settings/useSiteSettings'

const SLIDE_COUNT = 4
const WHATSAPP_MESSAGE = 'Bonjour METAL MARKET, j’ai une question sur vos produits.'

const ARROW =
  'absolute top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-lg text-header sm:flex'
const BTN = 'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold'
const BTN_ORANGE = `${BTN} bg-accent-500 text-white hover:bg-accent-600`

export function HeroCarousel() {
  const { data: categories } = useCategories()
  const { data: settings } = useSiteSettings()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIndex((current) => (current + 1) % SLIDE_COUNT), 6000)

    return () => clearInterval(timer)
  }, [index])

  const categoryHref = (position: number) =>
    categories?.[position] ? `/categories/${categories[position].slug}` : '/#produits'
  const whatsappUrl = buildWhatsappUrl(settings?.whatsapp_number, WHATSAPP_MESSAGE)
  const phoneHref = settings?.phone ? `tel:${settings.phone.replace(/\s/g, '')}` : '#contact'

  const slides = [
    {
      gradient: 'from-[#0f1b27] to-[#1c4a6b]',
      tag: 'Jusqu’à -15%',
      title: 'Fer à béton du Ø 8 au Ø 16',
      text: 'Barres de 12 m livrées sur votre chantier.',
      emoji: '🏗️',
      action: (
        <Link href={categoryHref(0)} className={BTN_ORANGE}>
          Voir le fer à béton
        </Link>
      ),
    },
    {
      gradient: 'from-[#3a1d08] to-[#c2540a]',
      tag: 'Jusqu’à -18%',
      title: 'Tôles et bac acier pour une toiture solide',
      text: 'Couleurs et longueurs au choix.',
      emoji: '🏠',
      action: (
        <Link href={categoryHref(1)} className={BTN_ORANGE}>
          Voir les toitures
        </Link>
      ),
    },
    {
      gradient: 'from-[#07391f] to-[#13924a]',
      tag: 'Partout en Côte d’Ivoire',
      title: 'Commandez sur WhatsApp, payez à la livraison',
      text: 'Réponse rapide d’un conseiller.',
      emoji: '🚚',
      action: (
        <a
          href={whatsappUrl ?? '#contact'}
          target="_blank"
          rel="noopener noreferrer"
          className={`${BTN} bg-white text-[#111]`}
        >
          <WhatsappIcon /> Écrire sur WhatsApp
        </a>
      ),
    },
    {
      gradient: 'from-[#1b1230] to-[#4d2a8c]',
      tag: 'Gros chantier',
      title: 'Un devis gratuit pour vos quantités',
      text: 'Parlez-nous de votre projet.',
      emoji: '👷',
      action: (
        <a href={phoneHref} className={BTN_ORANGE}>
          📞 Appeler un conseiller
        </a>
      ),
    },
  ]

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="Offres du moment"
      className="relative overflow-hidden rounded-2xl"
    >
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide, slideIndex) => {
          const Heading = slideIndex === 0 ? 'h1' : 'h2'

          return (
            <div
              key={slide.title}
              aria-hidden={slideIndex !== index}
              className={`relative flex min-h-[18rem] w-full flex-none overflow-hidden bg-gradient-to-br ${slide.gradient} text-white sm:min-h-[24rem]`}
            >
              <div className="relative z-10 flex max-w-[75%] flex-col items-start justify-center gap-3 px-5 py-6 sm:max-w-[65%] sm:gap-4 sm:px-14 sm:py-8">
                <span className="rounded-md bg-yellow-400 px-3 py-1 text-sm font-bold text-black">{slide.tag}</span>
                <Heading className="font-display text-3xl font-extrabold leading-tight sm:text-5xl">
                  {slide.title}
                </Heading>
                <p className="text-white/80">{slide.text}</p>
                {slide.action}
              </div>
              <span
                aria-hidden
                className="absolute bottom-4 right-4 text-[7rem] leading-none opacity-90 sm:right-14 sm:text-[11rem]"
              >
                {slide.emoji}
              </span>
            </div>
          )
        })}
      </div>

      <button
        type="button"
        aria-label="Précédent"
        onClick={() => setIndex((index - 1 + SLIDE_COUNT) % SLIDE_COUNT)}
        className={`${ARROW} left-3`}
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Suivant"
        onClick={() => setIndex((index + 1) % SLIDE_COUNT)}
        className={`${ARROW} right-3`}
      >
        ›
      </button>
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((slide, dotIndex) => (
          <button
            key={slide.title}
            type="button"
            aria-label={`Diapositive ${dotIndex + 1}`}
            aria-current={dotIndex === index}
            onClick={() => setIndex(dotIndex)}
            className={`h-2 rounded-full transition-all ${dotIndex === index ? 'w-7 bg-white' : 'w-2 bg-white/50'}`}
          />
        ))}
      </div>
    </section>
  )
}
