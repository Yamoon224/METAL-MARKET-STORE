'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ApiError } from '@/lib/apiClient'
import { formatFcfa } from '@/lib/currency'
import { WhatsappIcon } from '@/components/ui/WhatsappIcon'
import { useSiteSettings } from '@/features/settings/useSiteSettings'
import { useCreateOrder } from '@/features/orders/useCreateOrder'
import { useLastOrderStore } from '@/features/orders/useLastOrderStore'
import type { Order } from '@/features/orders/types'
import { subtotal, useCartStore } from './useCartStore'
import { useCartDrawerStore } from './useCartDrawerStore'

const COMMUNES = [
  'Abobo',
  'Adjamé',
  'Attécoubé',
  'Bingerville',
  'Cocody',
  'Koumassi',
  'Marcory',
  'Plateau',
  'Port-Bouët',
  'Songon',
  'Treichville',
  'Yopougon',
  'Autre ville',
]

const STEP_NAMES = ['Panier', 'Livraison', 'Envoi']
const PICKUP_ADDRESS = 'Retrait au dépôt'

type Mode = 'delivery' | 'pickup'

interface Info {
  mode: Mode
  name: string
  phone: string
  commune: string
  address: string
  note: string
}

const EMPTY_INFO: Info = { mode: 'delivery', name: '', phone: '', commune: '', address: '', note: '' }

const BUTTON = 'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold transition active:scale-[0.97]'
const FIELD =
  'mt-1 block w-full rounded-xl border-2 bg-surface px-3 py-2.5 font-normal text-brand-900 placeholder:text-brand-700/70 focus:border-accent-500 focus:outline-0'

function isPhoneValid(value: string): boolean {
  return value.replace(/\D/g, '').length >= 8
}

export function CartDrawer() {
  const isOpen = useCartDrawerStore((state) => state.isOpen)
  const step = useCartDrawerStore((state) => state.step)
  const close = useCartDrawerStore((state) => state.close)
  const setStep = useCartDrawerStore((state) => state.setStep)

  const items = useCartStore((state) => state.items)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const clearCart = useCartStore((state) => state.clear)
  const setLastOrder = useLastOrderStore((state) => state.setLastOrder)

  const { data: settings } = useSiteSettings()
  const createOrder = useCreateOrder()

  const [info, setInfo] = useState<Info>(EMPTY_INFO)
  const [invalid, setInvalid] = useState<Set<keyof Info>>(new Set())
  const [formError, setFormError] = useState<string | null>(null)
  const [sentOrder, setSentOrder] = useState<{ order: Order; whatsappLink: string } | null>(null)

  const total = subtotal(items)
  const phoneHref = settings?.phone ? `tel:${settings.phone.replace(/\s/g, '')}` : undefined

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') close()
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, close])

  function update<K extends keyof Info>(key: K, value: Info[K]) {
    setInfo((current) => ({ ...current, [key]: value }))
    setInvalid((current) => {
      const next = new Set(current)
      next.delete(key)

      return next
    })
  }

  function validateInfo(): boolean {
    const required: (keyof Info)[] = info.mode === 'delivery' ? ['name', 'phone', 'commune', 'address'] : ['name', 'phone']
    const bad = required.filter((key) => !info[key].trim() || (key === 'phone' && !isPhoneValid(info.phone)))

    setInvalid(new Set(bad))

    return bad.length === 0
  }

  async function handleSendOrder() {
    setFormError(null)

    try {
      const response = await createOrder.mutateAsync({
        customer_name: info.name.trim(),
        customer_phone: info.phone.trim(),
        delivery_address: info.mode === 'delivery' ? info.address.trim() : PICKUP_ADDRESS,
        commune: info.mode === 'delivery' ? info.commune : undefined,
        notes: [info.mode === 'pickup' ? PICKUP_ADDRESS : '', info.note.trim()].filter(Boolean).join(' - ') || undefined,
        items: items.map((item) => ({ product_variant_id: item.productVariantId, quantity: item.quantity })),
      })

      setLastOrder(response.data, response.whatsapp_link)
      setSentOrder({ order: response.data, whatsappLink: response.whatsapp_link })
      clearCart()
      setStep(4)
      window.open(response.whatsapp_link, '_blank', 'noopener,noreferrer')
    } catch (error) {
      if (error instanceof ApiError) {
        const firstFieldError = error.body.errors ? Object.values(error.body.errors)[0]?.[0] : undefined
        setFormError(firstFieldError ?? error.body.message)
      } else {
        setFormError('Une erreur est survenue. Réessayez.')
      }
    }
  }

  function handleDone() {
    setSentOrder(null)
    setStep(1)
    close()
  }

  const title = step === 4 ? 'Commande envoyée' : STEP_NAMES[step - 1]

  return (
    <>
      <div
        aria-hidden
        onClick={close}
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Panier"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed inset-y-0 right-0 z-50 flex w-[min(440px,100%)] flex-col bg-background text-brand-900 shadow-2xl transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-[104%]'}`}
      >
        <div className="flex items-center justify-between px-5 pb-2 pt-4">
          <h2 className="font-display text-3xl font-bold">{title}</h2>
          <button
            type="button"
            onClick={close}
            aria-label="Fermer le panier"
            className="h-10 w-10 rounded-full bg-surface text-lg"
          >
            ✕
          </button>
        </div>

        <div className="flex gap-1.5 px-5 pb-3">
          {STEP_NAMES.map((name, index) => (
            <span
              key={name}
              className={`flex-1 border-t-4 pt-1 text-[13px] transition-colors ${
                index < step ? 'border-accent-500 font-semibold text-brand-900' : 'border-border text-brand-700'
              }`}
            >
              {name}
            </span>
          ))}
        </div>

        <div className="flex-1 overflow-auto px-5 pb-5">
          {step === 1 &&
            (items.length === 0 ? (
              <div className="py-12 text-center text-brand-700">
                <div className="text-6xl">🛒</div>
                <p className="mt-2">Votre panier est vide.</p>
                <p>Ajoutez des produits depuis le catalogue.</p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.productVariantId} className="flex items-center gap-3 border-b border-border py-3">
                  <div aria-hidden className="grid h-13 w-13 flex-none place-items-center rounded-xl bg-surface text-3xl">
                    🔩
                  </div>
                  <div className="min-w-0 flex-1">
                    <b className="block leading-tight">{item.productName}</b>
                    <small className="text-brand-700">
                      {item.variantLabel} · {formatFcfa(item.unitPrice)}
                    </small>
                  </div>
                  <div className="flex items-center rounded-xl bg-surface">
                    <button
                      type="button"
                      aria-label="Diminuer la quantité"
                      onClick={() => updateQuantity(item.productVariantId, item.quantity - 1)}
                      className="h-10 w-8 text-lg font-bold"
                    >
                      −
                    </button>
                    <b aria-label="Quantité" className="min-w-6 text-center">
                      {item.quantity}
                    </b>
                    <button
                      type="button"
                      aria-label="Augmenter la quantité"
                      onClick={() => updateQuantity(item.productVariantId, item.quantity + 1)}
                      className="h-10 w-8 text-lg font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))
            ))}

          {step === 2 && (
            <form
              noValidate
              id="delivery-form"
              onSubmit={(event) => {
                event.preventDefault()
                if (validateInfo()) setStep(3)
              }}
            >
              <div className="mb-4 grid grid-cols-2 gap-2">
                {(['delivery', 'pickup'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={info.mode === mode}
                    onClick={() => update('mode', mode)}
                    className={`rounded-xl border-2 bg-surface p-2.5 font-semibold ${info.mode === mode ? 'border-accent-500' : 'border-transparent'}`}
                  >
                    {mode === 'delivery' ? '🚚 Livraison' : '🏬 Retrait au dépôt'}
                  </button>
                ))}
              </div>

              <label className="mb-3.5 block text-sm font-semibold">
                Votre nom
                <input
                  value={info.name}
                  autoComplete="name"
                  placeholder="ex. Jean Kouassi"
                  onChange={(event) => update('name', event.target.value)}
                  className={`${FIELD} ${invalid.has('name') ? 'border-red-500' : 'border-transparent'}`}
                />
                {invalid.has('name') && <em className="font-normal not-italic text-red-500">Ce champ est obligatoire.</em>}
              </label>

              <label className="mb-3.5 block text-sm font-semibold">
                Téléphone / WhatsApp
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={info.phone}
                  placeholder="ex. 07 07 20 97 79"
                  onChange={(event) => update('phone', event.target.value)}
                  className={`${FIELD} ${invalid.has('phone') ? 'border-red-500' : 'border-transparent'}`}
                />
                {invalid.has('phone') && (
                  <em className="font-normal not-italic text-red-500">Entrez un numéro valide (8 chiffres minimum).</em>
                )}
              </label>

              {info.mode === 'delivery' && (
                <>
                  <label className="mb-3.5 block text-sm font-semibold">
                    Commune
                    <select
                      value={info.commune}
                      onChange={(event) => update('commune', event.target.value)}
                      className={`${FIELD} ${invalid.has('commune') ? 'border-red-500' : 'border-transparent'}`}
                    >
                      <option value="">Choisir…</option>
                      {COMMUNES.map((commune) => (
                        <option key={commune}>{commune}</option>
                      ))}
                    </select>
                    {invalid.has('commune') && (
                      <em className="font-normal not-italic text-red-500">Choisissez votre commune.</em>
                    )}
                  </label>

                  <label className="mb-3.5 block text-sm font-semibold">
                    Adresse ou repère du chantier
                    <input
                      value={info.address}
                      placeholder="ex. Riviera 2, rue des Jardins, près de la pharmacie"
                      onChange={(event) => update('address', event.target.value)}
                      className={`${FIELD} ${invalid.has('address') ? 'border-red-500' : 'border-transparent'}`}
                    />
                    {invalid.has('address') && (
                      <em className="font-normal not-italic text-red-500">Ce champ est obligatoire.</em>
                    )}
                  </label>
                </>
              )}

              <label className="mb-3.5 block text-sm font-semibold">
                Précision (facultatif)
                <textarea
                  rows={2}
                  value={info.note}
                  placeholder="Étage, horaires de livraison, remarques…"
                  onChange={(event) => update('note', event.target.value)}
                  className={`${FIELD} border-transparent`}
                />
              </label>

              <p className="text-sm text-brand-700">Frais de livraison et délai confirmés par notre équipe.</p>
            </form>
          )}

          {step === 3 && (
            <>
              <div className="mb-3 rounded-2xl bg-surface p-3.5 text-[15px]">
                {items.map((item) => (
                  <p key={item.productVariantId} className="my-0.5">
                    {item.quantity} × <b>{item.productName}</b> - {formatFcfa(item.unitPrice * item.quantity)}
                  </p>
                ))}
                <p className="mt-2">
                  <b>Total estimé : {formatFcfa(total)}</b>
                </p>
              </div>
              <div className="mb-3 rounded-2xl bg-surface p-3.5 text-[15px]">
                <p className="my-0.5">
                  <b>{info.mode === 'delivery' ? 'Livraison' : 'Retrait au dépôt'}</b>
                  {info.mode === 'delivery' && ` - ${info.commune}, ${info.address}`}
                </p>
                <p className="my-0.5">
                  {info.name} · {info.phone}
                </p>
              </div>
              {formError && (
                <p role="alert" className="mb-3 rounded-xl bg-red-500/10 px-3 py-2 text-sm text-red-500">
                  {formError}
                </p>
              )}
              <p className="text-sm text-brand-700">
                Un conseiller confirme stock, prix final et livraison, puis vous payez à la livraison.
              </p>
            </>
          )}

          {step === 4 && sentOrder && (
            <div className="py-8 text-center text-brand-700">
              <div className="text-6xl">✅</div>
              <h3 className="mt-2 font-display text-3xl font-bold text-brand-900">
                Merci {sentOrder.order.customer_name.split(' ')[0]} !
              </h3>
              <p className="mt-2">
                Commande <b className="text-brand-900">{sentOrder.order.reference}</b> enregistrée. Si WhatsApp ne s’est pas
                ouvert, envoyez le message pré-rempli : nous vous répondons pour confirmer.
              </p>
              <a
                href={sentOrder.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BUTTON} mt-4 bg-whatsapp text-white`}
              >
                <WhatsappIcon /> Ouvrir WhatsApp
              </a>
              <p className="mt-4">
                <Link
                  href={`/commande/suivi?reference=${encodeURIComponent(sentOrder.order.reference)}`}
                  onClick={handleDone}
                  className="text-accent-600 underline"
                >
                  Suivre ma commande
                </Link>
              </p>
            </div>
          )}
        </div>

        <div className="grid gap-2.5 border-t border-border px-5 py-3.5">
          {step === 1 &&
            (items.length > 0 ? (
              <>
                <div className="flex justify-between font-display text-2xl font-bold">
                  <span>Total estimé</span>
                  <span>{formatFcfa(total)}</span>
                </div>
                <button type="button" onClick={() => setStep(2)} className={`${BUTTON} bg-accent-500 text-white`}>
                  Continuer
                </button>
                <button type="button" onClick={clearCart} className={`${BUTTON} bg-surface`}>
                  Vider le panier
                </button>
              </>
            ) : (
              <button type="button" onClick={close} className={`${BUTTON} bg-accent-500 text-white`}>
                Voir le catalogue
              </button>
            ))}

          {step === 2 && (
            <>
              <button type="submit" form="delivery-form" className={`${BUTTON} bg-accent-500 text-white`}>
                Vérifier ma commande
              </button>
              <button type="button" onClick={() => setStep(1)} className={`${BUTTON} bg-surface`}>
                Retour au panier
              </button>
            </>
          )}

          {step === 3 && (
            <>
              <button
                type="button"
                disabled={createOrder.isPending}
                onClick={handleSendOrder}
                className={`${BUTTON} bg-whatsapp text-white disabled:opacity-60`}
              >
                <WhatsappIcon /> {createOrder.isPending ? 'Envoi…' : 'Commander sur WhatsApp'}
              </button>
              {phoneHref && (
                <a href={phoneHref} className={`${BUTTON} bg-header text-white`}>
                  📞 Appeler pour commander
                </a>
              )}
              <button type="button" onClick={() => setStep(2)} className={`${BUTTON} bg-surface`}>
                Modifier mes informations
              </button>
            </>
          )}

          {step === 4 && (
            <button type="button" onClick={handleDone} className={`${BUTTON} bg-accent-500 text-white`}>
              Retour au catalogue
            </button>
          )}
        </div>
      </aside>
    </>
  )
}
