import { create } from 'zustand'

interface ToastState {
  message: string | null
  show: (message: string) => void
  hide: () => void
}

let hideTimer: ReturnType<typeof setTimeout> | undefined

export const useToastStore = create<ToastState>()((set) => ({
  message: null,
  show: (message) => {
    clearTimeout(hideTimer)
    set({ message })
    hideTimer = setTimeout(() => set({ message: null }), 2400)
  },
  hide: () => set({ message: null }),
}))
