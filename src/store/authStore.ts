import { create } from 'zustand'
import type { User } from '../types'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: async (email: string, _password: string) => {
    await new Promise((r) => setTimeout(r, 500))
    set({
      user: { id: '1', name: 'Amina Al-Fassi', email },
      isAuthenticated: true,
    })
    return true
  },
  register: async (name: string, email: string, _password: string) => {
    await new Promise((r) => setTimeout(r, 500))
    set({
      user: { id: '1', name, email },
      isAuthenticated: true,
    })
    return true
  },
  logout: () => set({ user: null, isAuthenticated: false }),
}))
