import { defineStore } from 'pinia'

interface UserProfile {
  id: number
  name: string
  email: string
}

interface AuthState {
  token: string | null
  user: UserProfile | null
  loading: boolean
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    token: localStorage.getItem('token'),
    user: null,
    loading: false,
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.token),
  },
  actions: {
    async login(email: string, password: string) {
      this.loading = true
      try {
        // fake login
        await new Promise((r) => setTimeout(r, 600))
        this.token = 'demo-token'
        localStorage.setItem('token', this.token)
        this.user = { id: 1, name: 'Demo User', email }
      } finally {
        this.loading = false
      }
    },
    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
    },
  },
})
