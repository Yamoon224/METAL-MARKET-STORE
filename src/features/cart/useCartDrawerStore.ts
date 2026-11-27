import { create } from 'zustand'

/** 1 = panier, 2 = livraison, 3 = vérification, 4 = commande envoyée. */
export type CartDrawerStep = 1 | 2 | 3 | 4

interface CartDrawerState {
  isOpen: boolean
  step: CartDrawerStep
  open: (step?: CartDrawerStep) => void
  close: () => void
  setStep: (step: CartDrawerStep) => void
}

export const useCartDrawerStore = create<CartDrawerState>()((set) => ({
  isOpen: false,
  step: 1,
  open: (step) => set((state) => ({ isOpen: true, step: step ?? state.step })),
  close: () => set({ isOpen: false }),
  setStep: (step) => set({ step }),
}))
