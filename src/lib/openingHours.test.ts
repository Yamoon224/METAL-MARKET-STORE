import { describe, expect, it } from 'vitest'
import { isOpenNow } from './openingHours'

describe('isOpenNow', () => {
  const hours = 'Lun - Sam, 8h - 18h'

  it('is open during opening hours on a working day', () => {
    expect(isOpenNow(hours, new Date('2026-11-25T10:00:00Z'))).toBe(true)
  })

  it('is closed after closing time', () => {
    expect(isOpenNow(hours, new Date('2026-11-25T19:00:00Z'))).toBe(false)
  })

  it('is closed on Sunday', () => {
    expect(isOpenNow(hours, new Date('2026-11-29T10:00:00Z'))).toBe(false)
  })

  it('returns null when the text is not understood', () => {
    expect(isOpenNow('Sur rendez-vous', new Date())).toBeNull()
    expect(isOpenNow(undefined, new Date())).toBeNull()
  })
})
