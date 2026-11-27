import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import { CountdownTimer, getTimeRemaining } from './CountdownTimer'

describe('getTimeRemaining', () => {
  it('computes hours/minutes/seconds remaining', () => {
    const now = new Date('2026-01-01T00:00:00Z')
    const endsAt = new Date('2026-01-01T01:02:03Z').toISOString()

    expect(getTimeRemaining(endsAt, now)).toEqual({
      hours: 1,
      minutes: 2,
      seconds: 3,
      expired: false,
    })
  })

  it('returns expired with zeros once the end date has passed', () => {
    const now = new Date('2026-01-01T02:00:00Z')
    const endsAt = new Date('2026-01-01T01:00:00Z').toISOString()

    expect(getTimeRemaining(endsAt, now)).toEqual({
      hours: 0,
      minutes: 0,
      seconds: 0,
      expired: true,
    })
  })

  it('treats an exact match as expired, not negative', () => {
    const now = new Date('2026-01-01T01:00:00Z')

    expect(getTimeRemaining(now.toISOString(), now).expired).toBe(true)
  })
})

describe('CountdownTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders the remaining time and ticks down every second', () => {
    render(<CountdownTimer endsAt={new Date('2026-01-01T00:00:03Z').toISOString()} />)

    expect(screen.getByLabelText('Temps restant')).toHaveTextContent('00:00:03')

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(screen.getByLabelText('Temps restant')).toHaveTextContent('00:00:02')
  })

  it('shows 00:00:00 once expired', () => {
    render(<CountdownTimer endsAt={new Date('2026-01-01T00:00:01Z').toISOString()} />)

    act(() => {
      vi.advanceTimersByTime(5000)
    })

    expect(screen.getByLabelText('Temps restant')).toHaveTextContent('00:00:00')
  })
})
