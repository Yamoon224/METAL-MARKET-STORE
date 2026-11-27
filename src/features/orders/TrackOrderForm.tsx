'use client'

import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { ApiError } from '@/lib/apiClient'
import { lookupOrder } from './api'
import { OrderRecap } from './OrderRecap'
import type { LookupOrderResponse } from './types'

export interface TrackOrderFormProps {
  initialReference?: string
}

export function TrackOrderForm({ initialReference = '' }: TrackOrderFormProps) {
  const [reference, setReference] = useState(initialReference)
  const [phone, setPhone] = useState('')
  const [result, setResult] = useState<LookupOrderResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setFieldErrors({})
    setResult(null)
    setIsSubmitting(true)

    try {
      setResult(await lookupOrder(reference.trim(), phone.trim()))
    } catch (caught) {
      if (caught instanceof ApiError && caught.status === 404) {
        setError('Commande introuvable. Vérifiez la référence et le téléphone.')
      } else if (caught instanceof ApiError && caught.status === 422 && caught.body.errors) {
        setFieldErrors(caught.body.errors)
      } else {
        setError('Une erreur est survenue. Réessayez.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {error && (
          <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="flex flex-col gap-1">
          <label htmlFor="reference" className="text-sm font-medium">
            Référence de la commande
          </label>
          <input
            id="reference"
            placeholder="ex. MM-20261127-0001"
            value={reference}
            onChange={(event) => setReference(event.target.value)}
            required
            className="rounded-xl border border-border bg-background px-3 py-2"
          />
          {fieldErrors.reference?.map((message) => (
            <p key={message} className="text-sm text-red-700">
              {message}
            </p>
          ))}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="phone" className="text-sm font-medium">
            Téléphone utilisé pour la commande
          </label>
          <input
            id="phone"
            placeholder="Téléphone utilisé à la commande"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
            className="rounded-xl border border-border bg-background px-3 py-2"
          />
          {fieldErrors.phone?.map((message) => (
            <p key={message} className="text-sm text-red-700">
              {message}
            </p>
          ))}
        </div>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Recherche…' : 'Suivre ma commande'}
        </Button>
      </form>

      {result && (
        <section className="flex flex-col gap-4">
          <OrderRecap order={result.data} showStatus />
          <Button onClick={() => window.open(result.whatsapp_link, '_blank', 'noopener,noreferrer')}>
            Continuer sur WhatsApp
          </Button>
        </section>
      )}
    </div>
  )
}
