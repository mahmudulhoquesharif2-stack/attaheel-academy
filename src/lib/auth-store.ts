'use client'

import { create } from 'zustand'

export interface User {
  id: string
  name: string
  email: string
  role: string
  phone: string | null
  whatsapp: string | null
  backgroundType: string | null
  currentLevel: string | null
  city: string | null
  country: string | null
  profilePhoto: string | null
  paymentStatus: string
  isActive: boolean
  createdAt: string
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (data: {
    name: string
    email: string
    password: string
    confirmPassword?: string
    phone?: string
    whatsapp?: string
    backgroundType?: string
    currentLevel?: string
    city?: string
    country?: string
  }) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  checkAuth: () => Promise<void>
  updateProfile: (data: Partial<User>) => Promise<{ success: boolean; error?: string }>
  setUser: (user: User) => void
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,

  login: async (email, password) => {
    try {
      const trimmedEmail = email.trim().toLowerCase()
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail, password }),
      })
      const data = await res.json()

      if (!res.ok) {
        return { success: false, error: data.error || 'Login failed' }
      }

      if (typeof window !== 'undefined') {
        localStorage.setItem('token', data.token)
      }

      set({
        user: data.user,
        token: data.token,
        isAuthenticated: true,
        isLoading: false,
      })

      return { success: true }
    } catch {
      return { success: false, error: 'Network error' }
    }
  },

  register: async (registerData) => {
    try {
      const trimmedData = {
        ...registerData,
        email: registerData.email.trim().toLowerCase(),
        name: registerData.name.trim(),
        phone: registerData.phone?.trim() || undefined,
        whatsapp: registerData.whatsapp?.trim() || undefined,
      }
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(trimmedData),
      })
      const data = await res.json()

      if (!res.ok) {
        return { success: false, error: data.error || 'Registration failed' }
      }

      if (typeof window !== 'undefined') {
        localStorage.setItem('token', data.token)
      }

      set({
        user: data.user,
        token: data.token,
        isAuthenticated: true,
        isLoading: false,
      })

      return { success: true }
    } catch {
      return { success: false, error: 'Network error' }
    }
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token')
    }
    set({
      user: null,
      token: null,
      isAuthenticated: false,
    })
  },

  checkAuth: async () => {
    if (typeof window === 'undefined') {
      set({ isLoading: false })
      return
    }

    const token = localStorage.getItem('token')
    if (!token) {
      set({ isLoading: false, isAuthenticated: false, user: null, token: null })
      return
    }

    try {
      const res = await fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!res.ok) {
        localStorage.removeItem('token')
        set({ isLoading: false, isAuthenticated: false, user: null, token: null })
        return
      }

      const data = await res.json()
      set({
        user: data.user,
        token,
        isAuthenticated: true,
        isLoading: false,
      })
    } catch {
      localStorage.removeItem('token')
      set({ isLoading: false, isAuthenticated: false, user: null, token: null })
    }
  },

  updateProfile: async (updateData) => {
    const { token, user } = get()
    if (!token || !user) return { success: false, error: 'Not authenticated' }

    try {
      const res = await fetch(`/api/users/${user.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updateData),
      })

      const data = await res.json()
      if (!res.ok) {
        return { success: false, error: data.error || 'Update failed' }
      }

      set({ user: data.user })
      return { success: true }
    } catch {
      return { success: false, error: 'Network error' }
    }
  },

  setUser: (user) => set({ user }),
}))
