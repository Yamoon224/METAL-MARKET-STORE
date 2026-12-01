/** Full-page placeholder shown instead of the site while it is being built. */
export function UnderConstruction() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-header px-6 text-center text-white">
      <div className="grid h-24 w-24 place-items-center rounded-3xl bg-accent-500 font-display text-5xl font-extrabold">MM</div>
      <h1 className="font-display text-4xl font-extrabold uppercase tracking-wide sm:text-6xl">Page en construction</h1>
      <p className="max-w-md text-lg text-white/80">
        Metal Market prépare sa boutique en ligne de matériaux de construction. Revenez très bientôt !
      </p>
      <div aria-hidden className="h-1.5 w-40 overflow-hidden rounded-full bg-white/20">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-accent-500" />
      </div>
    </main>
  )
}
