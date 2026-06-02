import { create } from 'zustand'
import type { Product } from '../types'

interface WishlistState {
  items: Product[]
  toggleItem: (product: Product) => void
  isWishlisted: (productId: string) => boolean
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: [],
  toggleItem: (product) => {
    set((state) => {
      const exists = state.items.find((item) => item.id === product.id)
      if (exists) {
        return { items: state.items.filter((item) => item.id !== product.id) }
      }
      return { items: [...state.items, product] }
    })
  },
  isWishlisted: (productId) => {
    return get().items.some((item) => item.id === productId)
  },
}))
