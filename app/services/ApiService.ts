import { authApi } from '~/api/auth'

export const ApiService = {
  create(fetch: typeof $fetch) {
    return {
      auth: authApi(fetch),
    }
  },
}
