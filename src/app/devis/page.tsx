import { Card } from '@/components/ui/Card'
import { QuoteForm } from '@/features/quotes/QuoteForm'

export default function QuotePage() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-8">
      <h1 className="text-2xl font-semibold text-brand-900">Un gros chantier ? Un produit introuvable ?</h1>
      <p className="text-brand-700">
        Décrivez votre projet, nos équipes vous recontactent avec un devis adapté à vos quantités.
      </p>
      <Card>
        <QuoteForm />
      </Card>
    </main>
  )
}
