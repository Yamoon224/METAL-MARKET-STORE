'use client'

import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'

export function SearchForm() {
  const router = useRouter()
  const [query, setQuery] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmed = query.trim()

    router.push(trimmed ? `/?q=${encodeURIComponent(trimmed)}#produits` : '/#produits')
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="relative">
      <span aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/60">
        🔍
      </span>
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Fer, tôle, ciment, vis…"
        aria-label="Rechercher un produit"
        className="w-full rounded-xl bg-black/30 py-3 pl-11 pr-4 text-sm text-white placeholder:text-white/50 focus:outline-2 focus:outline-accent-500"
      />
    </form>
  )
}
