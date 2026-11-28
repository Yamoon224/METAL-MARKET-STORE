'use client'

export interface QuantityStepperProps {
  value: number
  onChange: (value: number) => void
  max?: number
}

export function QuantityStepper({ value, onChange, max }: QuantityStepperProps) {
  const canIncrease = max === undefined || value < max

  return (
    <div className="flex flex-none items-center justify-between rounded-lg bg-surface">
      <button
        type="button"
        aria-label="Diminuer la quantité"
        disabled={value <= 1}
        onClick={() => onChange(Math.max(1, value - 1))}
        className="h-9 w-7 rounded-lg text-base font-bold disabled:opacity-40"
      >
        −
      </button>
      <span aria-live="polite" className="min-w-5 text-center text-sm font-semibold">
        {value}
      </span>
      <button
        type="button"
        aria-label="Augmenter la quantité"
        disabled={!canIncrease}
        onClick={() => onChange(value + 1)}
        className="h-9 w-7 rounded-lg text-base font-bold disabled:opacity-40"
      >
        +
      </button>
    </div>
  )
}
