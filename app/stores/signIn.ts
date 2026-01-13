import { defineStore } from 'pinia'

export interface User {
  email: string
}

interface SignInState {
  user: User | null
  isLoadingUser: boolean
  isAuthChecked: boolean
}

export const useSignInStore = defineStore('signInStore', {
  state: (): SignInState => ({
    user: null,
    isLoadingUser: false,
    isAuthChecked: false,
  }),
  actions: {
    async login(params: { email: string, password: string }) {
      const {
        $api: { auth },
      } = useNuxtApp()
      this.isLoadingUser = true

      return auth
        .login(params.email)
        .finally(() => (this.isLoadingUser = false))
    },
    async logout() {
      const {
        $api: { auth },
      } = useNuxtApp()
      this.isLoadingUser = true
      try {
        await auth.logout()
      } finally {
        this.user = null
        this.isLoadingUser = false
        this.isAuthChecked = false
      }
    },
    setUser(user: User) {
      this.user = user
      this.isAuthChecked = true
    },
  },
})
