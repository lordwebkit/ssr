import { useSignInStore } from '~/stores/signIn'

// Функция для парсинга cookie из строки
function parseCookieString(cookieHeader: string | undefined, name: string): string | undefined {
  if (!cookieHeader) return undefined
  const regex = new RegExp(`(?:^|;\\s*)${name}=([^;]*)`)
  const match = cookieHeader.match(regex)
  return match?.[1] ? decodeURIComponent(match[1]) : undefined
}

export default defineNuxtRouteMiddleware(async (to) => {
  const signInStore = useSignInStore()

  // Публичные маршруты (доступны всем)
  const publicRoutes = ['/', '/posts', '/cases', '/about', '/sign-in', '/sign-up']

  // Страницы только для гостей (авторизованных редиректим)
  const guestOnlyRoutes = ['/sign-in', '/sign-up']

  const isPublicRoute = publicRoutes.some((route) => {
    // Для корня — точное совпадение
    if (route === '/') return to.path === '/'
    // Для остальных — startsWith
    return to.path.startsWith(route)
  })

  const isGuestOnlyRoute = guestOnlyRoutes.some(route => to.path.startsWith(route))

  // Проверяем авторизацию один раз за сессию
  if (!signInStore.isAuthChecked) {
    try {
      // При SSR читаем cookie из request headers
      if (import.meta.server) {
        const headers = useRequestHeaders(['cookie'])
        const email = parseCookieString(headers.cookie, 'demo_session')

        if (email) {
          signInStore.setUser({ email })
        } else {
          signInStore.user = null
        }
      } else {
        // На клиенте делаем запрос к API
        // Примечание: Здесь используем $fetch напрямую, а не через ApiService,
        // потому что middleware выполняется до инициализации плагинов.
        // Это корректный паттерн для middleware.
        const response = await $fetch<{ ok: boolean, user: { email: string } | null }>('/api/auth/me', {
          credentials: 'include',
        })

        if (response?.ok && response?.user) {
          signInStore.setUser(response.user)
        } else {
          signInStore.user = null
        }
      }
    } catch {
      // На случай ошибок
      signInStore.user = null
    }
    signInStore.isAuthChecked = true
  }

  const isAuthenticated = !!signInStore.user

  // Авторизованный пользователь на странице для гостей → профиль
  if (isAuthenticated && isGuestOnlyRoute) {
    return navigateTo('/profile')
  }

  // Авторизован → пропускаем
  if (isAuthenticated) {
    return
  }

  // Гость на публичной странице → пропускаем
  if (isPublicRoute) {
    return
  }

  // Гость на приватной странице → логин
  return navigateTo('/sign-in')
})
