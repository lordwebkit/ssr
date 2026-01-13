import type { User } from '~/stores/signIn'

type Fetcher = typeof $fetch

interface AuthResponse {
  ok: boolean
  user: User
}

export const authApi = (fetch: Fetcher) => ({
  login(email: string) {
    return fetch<AuthResponse>('/api/auth/login', {
      method: 'POST',
      credentials: 'include',
      body: { email },
    })
  },

  me() {
    return fetch<AuthResponse>('/api/auth/me', {
      credentials: 'include',
    })
  },

  logout() {
    return fetch<{ ok: boolean }>('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    })
  },
})
