'use client'

import { useToastStore } from '@/features/toast/useToastStore'

export function Toaster() {
  const message = useToastStore((state) => state.message)

  return (
    <div
      role="status"
      className={`pointer-events-none fixed bottom-24 left-1/2 z-[60] max-w-[90%] -translate-x-1/2 rounded-xl bg-brand-900 px-4 py-3 text-sm text-background transition-all ${
        message ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      {message}
    </div>
  )
}
