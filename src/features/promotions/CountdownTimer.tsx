'use client'

import { useEffect, useState } from 'react'

export interface TimeRemaining {
  hours: number
  minutes: number
  seconds: number
  expired: boolean
}

export function getTimeRemaining(endsAt: string, now: Date): TimeRemaining {
  const diffMs = new Date(endsAt).getTime() - now.getTime()

  if (diffMs <= 0) {
    return { hours: 0, minutes: 0, seconds: 0, expired: true }
  }

  const totalSeconds = Math.floor(diffMs / 1000)

  return {
    hours: Math.floor(totalSeconds / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    expired: false,
  }
}

function pad(value: number): string {
  return value.toString().padStart(2, '0')
}

export interface CountdownTimerProps {
  endsAt: string
}

export function CountdownTimer({ endsAt }: CountdownTimerProps) {
  const [remaining, setRemaining] = useState(() => getTimeRemaining(endsAt, new Date()))

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining(getTimeRemaining(endsAt, new Date()))
    }, 1000)

    return () => clearInterval(interval)
  }, [endsAt])

  return (
    <span className="font-mono text-sm tabular-nums" aria-label="Temps restant">
      {pad(remaining.hours)}:{pad(remaining.minutes)}:{pad(remaining.seconds)}
    </span>
  )
}
