import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState {
  token: string | null
  user: {
    id: string
    name: string
    email: string
  } | null
  isAuthenticated: boolean
  setAuth: (token: string, user: { id: string; name: string; email: string }) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      setAuth: (token, user) => {
        set({ token, user, isAuthenticated: true })
        if (typeof window !== 'undefined') {
          localStorage.setItem('auth_token', token)
        }
      },
      clearAuth: () => {
        set({ token: null, user: null, isAuthenticated: false })
        if (typeof window !== 'undefined') {
          localStorage.removeItem('auth_token')
        }
      },
    }),
    {
      name: 'auth-storage',
    }
  )
)

