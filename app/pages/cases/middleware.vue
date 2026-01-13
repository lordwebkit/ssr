<script setup lang="ts">
/**
 * Кейс: Middleware в Nuxt
 *
 * Демонстрация:
 * - Глобальный middleware (auth.global.ts)
 * - Inline middleware
 * - Named middleware
 * - Порядок выполнения
 */

useSeoMeta({
  title: 'Middleware',
  description: 'Как работает middleware для защиты маршрутов в Nuxt',
})

const signInStore = useSignInStore()
const route = useRoute()

// Время входа на страницу (для демонстрации)
const pageEnteredAt = new Date().toLocaleTimeString()
</script>

<template>
  <div class="p-6 max-w-4xl mx-auto">
    <!-- Навигация -->
    <NuxtLink
      to="/cases"
      class="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 mb-6"
    >
      ← Назад к кейсам
    </NuxtLink>

    <h1 class="text-3xl font-bold mb-2">
      🛡️ Middleware
    </h1>
    <p class="text-gray-600 mb-6">
      Функции, которые выполняются перед рендерингом страницы.
    </p>

    <!-- Текущее состояние -->
    <div class="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
      <h3 class="font-bold text-blue-800 mb-2">
        📊 Текущее состояние
      </h3>
      <ul class="text-sm text-blue-700 space-y-1">
        <li>
          <strong>Маршрут:</strong>
          <code class="bg-blue-100 px-1 rounded">{{ route.path }}</code>
        </li>
        <li>
          <strong>Авторизован:</strong>
          {{ signInStore.user ? `✅ ${signInStore.user.email}` : '❌ Нет' }}
        </li>
        <li>
          <strong>Страница загружена:</strong> {{ pageEnteredAt }}
        </li>
      </ul>
      <p class="mt-2 text-xs text-blue-600">
        Middleware auth.global.ts проверил авторизацию перед показом этой страницы
      </p>
    </div>

    <!-- Типы middleware -->
    <div class="mb-8">
      <h2 class="text-xl font-bold mb-4">
        📚 Типы Middleware
      </h2>

      <div class="grid md:grid-cols-3 gap-4">
        <!-- Global -->
        <div class="bg-purple-50 rounded-lg p-4 border border-purple-200">
          <div class="text-2xl mb-2">
            🌍
          </div>
          <h3 class="font-semibold text-purple-900">
            Global (.global.ts)
          </h3>
          <p class="text-sm text-purple-700 mt-1">
            Выполняется на КАЖДОМ переходе. Идеален для авторизации.
          </p>
          <code class="text-xs bg-purple-100 px-1 rounded mt-2 inline-block">
            middleware/auth.global.ts
          </code>
        </div>

        <!-- Named -->
        <div class="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <div class="text-2xl mb-2">
            🏷️
          </div>
          <h3 class="font-semibold text-blue-900">
            Named
          </h3>
          <p class="text-sm text-blue-700 mt-1">
            Подключается к конкретным страницам через definePageMeta.
          </p>
          <code class="text-xs bg-blue-100 px-1 rounded mt-2 inline-block">
            middleware/admin.ts
          </code>
        </div>

        <!-- Inline -->
        <div class="bg-green-50 rounded-lg p-4 border border-green-200">
          <div class="text-2xl mb-2">
            📝
          </div>
          <h3 class="font-semibold text-green-900">
            Inline
          </h3>
          <p class="text-sm text-green-700 mt-1">
            Определяется прямо в компоненте страницы.
          </p>
          <code class="text-xs bg-green-100 px-1 rounded mt-2 inline-block">
            definePageMeta({ middleware: ... })
          </code>
        </div>
      </div>
    </div>

    <!-- Код auth.global.ts -->
    <div class="mb-8 p-5 bg-gray-900 rounded-xl">
      <div class="text-gray-400 text-xs mb-2">
        app/middleware/auth.global.ts (упрощённо)
      </div>
      <pre class="text-sm text-green-400 overflow-x-auto"><code>export default defineNuxtRouteMiddleware(async (to) => {
  const signInStore = useSignInStore()

  // Публичные маршруты
  const publicRoutes = ['/', '/posts', '/cases', '/sign-in']

  const isPublicRoute = publicRoutes.some(route =>
    route === '/' ? to.path === '/' : to.path.startsWith(route)
  )

  // Проверяем авторизацию (на сервере читаем cookie)
  if (!signInStore.isAuthChecked) {
    if (import.meta.server) {
      const headers = useRequestHeaders(['cookie'])
      const email = parseCookie(headers.cookie, 'demo_session')
      if (email) signInStore.setUser({ email })
    }
    signInStore.isAuthChecked = true
  }

  const isAuthenticated = !!signInStore.user

  // Редиректы
  if (!isAuthenticated && !isPublicRoute) {
    return navigateTo('/sign-in')
  }
})</code></pre>
    </div>

    <!-- Примеры middleware -->
    <div class="mb-8">
      <h2 class="text-xl font-bold mb-4">
        💡 Примеры использования
      </h2>

      <div class="grid md:grid-cols-2 gap-4">
        <!-- Named middleware -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-blue-400 text-xs mb-2">
            Named middleware (admin.ts)
          </div>
          <pre class="text-xs text-green-400"><code>// middleware/admin.ts
export default defineNuxtRouteMiddleware(() => {
  const user = useSignInStore().user

  if (user?.role !== 'admin') {
    return navigateTo('/403')
  }
})

// В странице:
definePageMeta({
  middleware: 'admin'
})</code></pre>
        </div>

        <!-- Inline middleware -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-green-400 text-xs mb-2">
            Inline middleware
          </div>
          <pre class="text-xs text-green-400"><code>// В компоненте страницы
definePageMeta({
  middleware: [
    function (to, from) {
      // Логика проверки
      if (!canAccess()) {
        return navigateTo('/denied')
      }
    }
  ]
})</code></pre>
        </div>

        <!-- Порядок выполнения -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-purple-400 text-xs mb-2">
            Порядок выполнения
          </div>
          <pre class="text-xs text-green-400"><code>// 1. Global middleware (по алфавиту)
//    01.auth.global.ts → 02.analytics.global.ts

// 2. Named/Inline middleware
definePageMeta({
  middleware: ['first', 'second', (to, from) => {}]
})</code></pre>
        </div>

        <!-- SSR особенности -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-amber-400 text-xs mb-2">
            SSR: Чтение cookie на сервере
          </div>
          <pre class="text-xs text-green-400"><code>if (import.meta.server) {
  // На сервере — читаем cookie из headers
  const headers = useRequestHeaders(['cookie'])
  const token = parseCookie(headers.cookie, 'token')
} else {
  // На клиенте — cookie доступны
  const token = useCookie('token')
}</code></pre>
        </div>
      </div>
    </div>

    <!-- Советы -->
    <div class="grid md:grid-cols-2 gap-4">
      <div class="p-4 bg-green-50 rounded-lg border border-green-200">
        <h3 class="font-bold text-green-800 mb-2">
          ✅ Когда использовать Global
        </h3>
        <ul class="text-sm text-green-700 space-y-1 list-disc list-inside">
          <li>Проверка авторизации</li>
          <li>Аналитика (pageview)</li>
          <li>Логирование навигации</li>
          <li>Редиректы по условию</li>
        </ul>
      </div>
      <div class="p-4 bg-amber-50 rounded-lg border border-amber-200">
        <h3 class="font-bold text-amber-800 mb-2">
          ⚠️ Важно помнить
        </h3>
        <ul class="text-sm text-amber-700 space-y-1 list-disc list-inside">
          <li>Middleware выполняется на сервере И клиенте</li>
          <li>Используйте import.meta.server для SSR-логики</li>
          <li>Не делайте тяжёлых операций</li>
          <li>return navigateTo() для редиректа</li>
        </ul>
      </div>
    </div>
  </div>
</template>
