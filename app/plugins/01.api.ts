import { defineNuxtPlugin } from '#app'
import { ApiService } from '~/services/ApiService'

export default defineNuxtPlugin(() => ({
  provide: {
    api: ApiService.create($fetch),
  },
}))
