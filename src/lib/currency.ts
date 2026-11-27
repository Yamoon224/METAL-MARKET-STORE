const formatter = new Intl.NumberFormat('fr-FR', {
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
})

/** Formats an integer FCFA amount, e.g. 12500 -> "12 500 FCFA". */
export function formatFcfa(amount: number): string {
  return `${formatter.format(Math.round(amount))} FCFA`
}
