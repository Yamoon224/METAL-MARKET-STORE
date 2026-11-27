'use client'

import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { ApiError } from '@/lib/apiClient'
import { useCreateQuoteRequest } from './useCreateQuoteRequest'

export function QuoteForm() {
  const createQuoteRequest = useCreateQuoteRequest()

  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [projectDescription, setProjectDescription] = useState('')
  const [desiredItems, setDesiredItems] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [whatsappLink, setWhatsappLink] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFieldErrors({})
    setFormError(null)

    try {
      const response = await createQuoteRequest.mutateAsync({
        customer_name: customerName,
        customer_phone: customerPhone,
        project_description: projectDescription,
        desired_items: desiredItems || undefined,
      })

      setWhatsappLink(response.whatsapp_link)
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

  if (whatsappLink) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-brand-900">
          Votre demande de devis a bien été envoyée. Continuez la discussion sur WhatsApp pour
          finaliser les détails avec notre équipe.
        </p>
        <Button onClick={() => window.open(whatsappLink, '_blank', 'noopener,noreferrer')}>
          Continuer sur WhatsApp
        </Button>
      </div>
    )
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
          placeholder="ex. Jean Kouassi"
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
          placeholder="ex. 07 07 20 97 79"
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
        <label htmlFor="project_description" className="text-sm font-medium">
          Décrivez votre projet
        </label>
        <textarea
          id="project_description"
          placeholder="Décrivez votre projet : type de chantier, quantités, délai…"
          name="project_description"
          rows={4}
          required
          value={projectDescription}
          onChange={(event) => setProjectDescription(event.target.value)}
          className="rounded-md border border-border px-3 py-2"
        />
        {fieldErrors.project_description?.map((message) => (
          <p key={message} className="text-sm text-red-700">
            {message}
          </p>
        ))}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="desired_items" className="text-sm font-medium">
          Produits souhaités (optionnel)
        </label>
        <textarea
          id="desired_items"
          placeholder="ex. 200 barres de fer Ø12, 50 tôles bac alu"
          name="desired_items"
          rows={3}
          value={desiredItems}
          onChange={(event) => setDesiredItems(event.target.value)}
          className="rounded-md border border-border px-3 py-2"
        />
      </div>

      <Button type="submit" disabled={createQuoteRequest.isPending}>
        {createQuoteRequest.isPending ? 'Envoi…' : 'Demander un devis'}
      </Button>
    </form>
  )
}
