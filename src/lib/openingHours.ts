const DAYS = ['dim', 'lun', 'mar', 'mer', 'jeu', 'ven', 'sam']

/**
 * Parses hours like "Lun - Sam, 8h - 18h" and tells whether the shop is open
 * at `now`. Abidjan is on UTC all year, so UTC fields are used.
 * Returns null when the text cannot be understood.
 */
export function isOpenNow(openingHours: string | undefined, now: Date): boolean | null {
  if (!openingHours) return null

  const match = openingHours
    .toLowerCase()
    .match(/([a-zé]{3})[a-zé]*\s*-\s*([a-zé]{3})[a-zé]*\W+(\d{1,2})h(\d{2})?\s*-\s*(\d{1,2})h(\d{2})?/)

  if (!match) return null

  const first = DAYS.indexOf(match[1])
  const last = DAYS.indexOf(match[2])

  if (first === -1 || last === -1) return null

  const day = now.getUTCDay()
  const isOpenDay = first <= last ? day >= first && day <= last : day >= first || day <= last
  const minutes = now.getUTCHours() * 60 + now.getUTCMinutes()
  const opensAt = Number(match[3]) * 60 + Number(match[4] ?? 0)
  const closesAt = Number(match[5]) * 60 + Number(match[6] ?? 0)

  return isOpenDay && minutes >= opensAt && minutes < closesAt
}
