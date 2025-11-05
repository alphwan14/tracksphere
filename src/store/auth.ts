import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import axios from 'axios'

interface User {
  id: string
  email?: string
  phone?: string
  name: string
  avatarUrl?: string
}

interface AuthState {
  user: User | null
  accessToken: string | null
  isAuthenticated: boolean
  loading: boolean
  requestOtp: (identifier: { email?: string; phone?: string }) => Promise<{ channel: 'email' | 'phone' }>
  verifyOtp: (data: { email?: string; phone?: string; code: string }) => Promise<void>
  signInWithGoogle: () => Promise<void>
  signOut: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      loading: false,

      requestOtp: async (identifier) => {
        set({ loading: true })
        try {
          const res = await axios.post('/api/auth/send-otp', identifier)
          set({ loading: false })
          return res.data
        } catch (error: any) {
          set({ loading: false })
          throw new Error(error?.response?.data?.message || 'Failed to send OTP')
        }
      },

      verifyOtp: async (data) => {
        set({ loading: true })
        try {
          const res = await axios.post('/api/auth/verify-otp', data)
          set({
            user: res.data.user,
            accessToken: res.data.accessToken,
            isAuthenticated: true,
            loading: false,
          })
        } catch (error: any) {
          set({ loading: false })
          throw new Error(error?.response?.data?.message || 'Failed to verify OTP')
        }
      },

      signInWithGoogle: async () => {
        set({ loading: true })
        try {
          const res = await axios.post('/api/auth/google-mock')
          set({
            user: res.data.user,
            accessToken: res.data.accessToken,
            isAuthenticated: true,
            loading: false,
          })
        } catch (error: any) {
          set({ loading: false })
          throw new Error(error?.response?.data?.message || 'Failed to sign in with Google')
        }
      },

      signOut: () => {
        set({
          user: null,
          accessToken: null,
          isAuthenticated: false,
        })
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)

