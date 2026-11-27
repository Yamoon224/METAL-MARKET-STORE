'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { ApiError } from '@/lib/apiClient'
import { useCartStore } from '@/features/cart/useCartStore'
import { useCreateOrder } from './useCreateOrder'
import { useLastOrderStore } from './useLastOrderStore'

export function CheckoutForm() {
  const router = useRouter()
  const items = useCartStore((state) => state.items)
  const clearCart = useCartStore((state) => state.clear)
  const setLastOrder = useLastOrderStore((state) => state.setLastOrder)
  const createOrder = useCreateOrder()

  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [deliveryAddress, setDeliveryAddress] = useState('')
  const [commune, setCommune] = useState('')
  const [notes, setNotes] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [formError, setFormError] = useState<string | null>(null)

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-brand-700">Votre panier est vide.</p>
        <Link href="/" className="text-accent-600 underline">
          Retour à la boutique
        </Link>
      </div>
    )
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFieldErrors({})
    setFormError(null)

    try {
      const response = await createOrder.mutateAsync({
        customer_name: customerName,
        customer_phone: customerPhone,
        delivery_address: deliveryAddress,
        commune: commune || undefined,
        notes: notes || undefined,
        items: items.map((item) => ({
          product_variant_id: item.productVariantId,
          quantity: item.quantity,
        })),
      })

      setLastOrder(response.data, response.whatsapp_link)
      clearCart()
      router.push(`/commande/confirmation/${response.data.reference}`)
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.status === 422 && error.body.errors) {
          setFieldErrors(error.body.errors)
        } else {
          setFormError(error.body.message)
        }
      } else {
        setFormError('Une erreur est survenue. Réessayez.')
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {formError && (
        <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {formError}
        </p>
      )}

      <div className="flex flex-col gap-1">
        <label htmlFor="customer_name" className="text-sm font-medium">
          Nom complet
        </label>
        <input
          id="customer_name"
          name="customer_name"
          type="text"
          required
          value={customerName}
          onChange={(event) => setCustomerName(event.target.value)}
          className="rounded-md border border-border px-3 py-2"
        />
        {fieldErrors.customer_name?.map((message) => (
          <p key={message} className="text-sm text-red-700">
            {message}
          </p>
        ))}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="customer_phone" className="text-sm font-medium">
          Téléphone
        </label>
        <input
          id="customer_phone"
          name="customer_phone"
          type="tel"
          required
          value={customerPhone}
          onChange={(event) => setCustomerPhone(event.target.value)}
          className="rounded-md border border-border px-3 py-2"
        />
        {fieldErrors.customer_phone?.map((message) => (
          <p key={message} className="text-sm text-red-700">
            {message}
          </p>
        ))}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="delivery_address" className="text-sm font-medium">
          Adresse de livraison
        </label>
        <input
          id="delivery_address"
          name="delivery_address"
          type="text"
          required
          value={deliveryAddress}
          onChange={(event) => setDeliveryAddress(event.target.value)}
          className="rounded-md border border-border px-3 py-2"
        />
        {fieldErrors.delivery_address?.map((message) => (
          <p key={message} className="text-sm text-red-700">
            {message}
          </p>
        ))}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="commune" className="text-sm font-medium">
          Commune (optionnel)
        </label>
        <input
          id="commune"
          name="commune"
          type="text"
          value={commune}
          onChange={(event) => setCommune(event.target.value)}
          className="rounded-md border border-border px-3 py-2"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="notes" className="text-sm font-medium">
          Notes (optionnel)
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          className="rounded-md border border-border px-3 py-2"
        />
      </div>

      <Button type="submit" disabled={createOrder.isPending}>
        {createOrder.isPending ? 'Envoi…' : 'Confirmer la commande'}
      </Button>
    </form>
  )
}
