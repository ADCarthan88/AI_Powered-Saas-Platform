import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: number
  email: string
  is_active: boolean
  created_at: string
}

interface AuthState {
  isAuthenticated: boolean
  token: string | null
  user: User | null
  login: (token: string, user?: User) => void
  logout: () => void
  setUser: (user: User) => void
}

export const useAuthStore = create<AuthState>()(persist(
  (set) => ({
    isAuthenticated: false,
    token: null,
    user: null,
    login: (token, user) => set({ 
      isAuthenticated: true, 
      token, 
      user: user || null 
    }),
    logout: () => set({ 
      isAuthenticated: false, 
      token: null, 
      user: null 
    }),
    setUser: (user) => set({ user }),
  }),
  {
    name: 'auth-storage',
    partialize: (state) => ({ 
      token: state.token, 
      isAuthenticated: state.isAuthenticated,
      user: state.user 
    }),
  }
))