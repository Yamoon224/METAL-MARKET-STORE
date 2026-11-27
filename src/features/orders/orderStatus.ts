const LABELS: Record<string, string> = {
  pending: 'En attente',
  confirmed: 'Confirmée',
  delivered: 'Livrée',
  cancelled: 'Annulée',
}

export function orderStatusLabel(status: string): string {
  return LABELS[status] ?? status
}
