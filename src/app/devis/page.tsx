import { Card } from '@/components/ui/Card'
import { QuoteForm } from '@/features/quotes/QuoteForm'

export default function QuotePage() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 px-4 py-6">
      <section className="rounded-2xl bg-gradient-to-br from-[#1b1230] to-[#4d2a8c] p-6 text-white sm:p-10">
        <span className="rounded-lg bg-yellow-400 px-3 py-1 text-sm font-bold text-black">Gros chantier</span>
        <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
          Un gros chantier ? Un produit introuvable ?
        </h1>
        <p className="mt-2 max-w-xl text-white/80">
          Décrivez votre projet, nos équipes vous recontactent avec un devis adapté à vos quantités.
        </p>
      </section>
      <Card className="mx-auto w-full max-w-xl">
        <QuoteForm />
      </Card>
    </main>
  )
}
