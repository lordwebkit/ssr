<script setup lang="ts">
/**
 * Кейс: $fetch и централизованная API фабрика
 *
 * Почему мы используем ApiService вместо прямых вызовов $fetch?
 * - Типизация
 * - Переиспользование
 * - Единая конфигурация
 * - Тестируемость
 */

useSeoMeta({
  title: '$fetch и API фабрика',
  description: 'Паттерн централизованного API сервиса в Nuxt приложениях',
})

// ============================================
// Способ 1: Прямой вызов $fetch (НЕ рекомендуется)
// ============================================
// Проблемы:
// - Дублирование URL
// - Нет типизации
// - Сложно менять конфигурацию
// - Сложно тестировать

interface User {
  id: number
  name: string
  email: string
  role: string
}

interface UsersResponse {
  users: User[]
  total: number
  fetchedAt: string
  delay: number
}

// Прямой вызов (для демонстрации)
const directFetchResult = ref<UsersResponse | null>(null)
const directFetchLoading = ref(false)
const directFetchError = ref<string | null>(null)

const fetchDirect = async () => {
  directFetchLoading.value = true
  directFetchError.value = null
  try {
    // ❌ Проблемы: URL захардкожен, нет единой конфигурации
    directFetchResult.value = await $fetch<UsersResponse>('/api/cases/users', {
      query: { limit: 3 },
    })
  } catch (e: unknown) {
    directFetchError.value = (e as Error).message
  } finally {
    directFetchLoading.value = false
  }
}

// ============================================
// Способ 2: Через API фабрику (рекомендуется)
// ============================================
// Преимущества:
// - Типы в одном месте
// - Легко менять базовый URL
// - Интерсепторы для auth/errors
// - Моки для тестов

const {
  $api: { auth },
} = useNuxtApp()

const factoryResult = ref<{
  ok: boolean
  user: { email: string } | null
} | null>(null)
const factoryLoading = ref(false)

const fetchViaFactory = async () => {
  factoryLoading.value = true
  try {
    // ✅ Типизированный вызов через фабрику
    factoryResult.value = await auth.me()
  } catch {
    factoryResult.value = { ok: false, user: null }
  } finally {
    factoryLoading.value = false
  }
}
</script>

<template>
  <div class="p-6 max-w-5xl mx-auto">
    <!-- Навигация -->
    <NuxtLink
      to="/cases"
      class="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 mb-6"
    >
      ← Назад к кейсам
    </NuxtLink>

    <h1 class="text-3xl font-bold mb-2">
      🏭 $fetch и API фабрика
    </h1>
    <p class="text-gray-600 mb-6">
      Почему централизованный API сервис лучше прямых вызовов $fetch.
    </p>

    <!-- Архитектура -->
    <div
      class="mb-8 p-5 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-200"
    >
      <h2 class="font-bold text-indigo-900 mb-4">
        📐 Архитектура нашего проекта
      </h2>
      <div class="grid md:grid-cols-3 gap-4 text-sm">
        <div class="bg-white p-4 rounded-lg border shadow-sm">
          <div class="text-2xl mb-2">
            📦
          </div>
          <h3 class="font-semibold text-gray-900">
            app/api/*.ts
          </h3>
          <p class="text-gray-600 mt-1">
            Модули API (auth, users, posts). Типы и методы.
          </p>
        </div>
        <div class="bg-white p-4 rounded-lg border shadow-sm">
          <div class="text-2xl mb-2">
            🏭
          </div>
          <h3 class="font-semibold text-gray-900">
            services/ApiService.ts
          </h3>
          <p class="text-gray-600 mt-1">
            Фабрика, собирает все модули. Принимает $fetch.
          </p>
        </div>
        <div class="bg-white p-4 rounded-lg border shadow-sm">
          <div class="text-2xl mb-2">
            🔌
          </div>
          <h3 class="font-semibold text-gray-900">
            plugins/01.api.ts
          </h3>
          <p class="text-gray-600 mt-1">
            Плагин, создаёт и предоставляет $api.
          </p>
        </div>
      </div>
    </div>

    <!-- Сравнение двух подходов -->
    <div class="grid md:grid-cols-2 gap-6 mb-8">
      <!-- Прямой $fetch -->
      <div class="bg-red-50 rounded-xl p-5 border border-red-200">
        <div class="flex items-center gap-2 mb-4">
          <span class="text-2xl">❌</span>
          <h2 class="text-lg font-bold text-red-800">
            Прямой $fetch
          </h2>
        </div>

        <div class="mb-4 p-3 bg-gray-900 rounded-lg text-xs overflow-x-auto">
          <pre class="text-red-400"><code>// ❌ В каждом компоненте
const data = await $fetch('/api/cases/users', {
  query: { limit: 3 },
  // headers: { ... } — дублируется
  // credentials: 'include' — забыл!
})</code></pre>
        </div>

        <ul class="text-sm text-red-700 space-y-1 mb-4">
          <li>⚠️ URL захардкожен в компоненте</li>
          <li>⚠️ Нет типизации ответа</li>
          <li>⚠️ Дублирование конфигурации</li>
          <li>⚠️ Сложно менять базовый URL</li>
          <li>⚠️ Сложно тестировать</li>
        </ul>

        <button
          class="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center gap-2"
          :disabled="directFetchLoading"
          @click="fetchDirect()"
        >
          <span
            v-if="directFetchLoading"
            class="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"
          />
          Загрузить напрямую
        </button>

        <div
          v-if="directFetchResult"
          class="mt-3 p-2 bg-white rounded border text-xs"
        >
          Загружено: {{ directFetchResult.users.length }} пользователей
        </div>
        <div
          v-if="directFetchError"
          class="mt-3 p-2 bg-red-100 rounded text-xs text-red-700"
        >
          {{ directFetchError }}
        </div>
      </div>

      <!-- API фабрика -->
      <div class="bg-green-50 rounded-xl p-5 border border-green-200">
        <div class="flex items-center gap-2 mb-4">
          <span class="text-2xl">✅</span>
          <h2 class="text-lg font-bold text-green-800">
            API фабрика
          </h2>
        </div>

        <div class="mb-4 p-3 bg-gray-900 rounded-lg text-xs overflow-x-auto">
          <pre
            class="text-green-400"
          ><code>// ✅ В компоненте — чисто и типизировано
const { $api: { auth } } = useNuxtApp()

const user = await auth.me()
// ^ Типы, конфиг — всё централизовано!</code></pre>
        </div>

        <ul class="text-sm text-green-700 space-y-1 mb-4">
          <li>✅ Типизация из коробки</li>
          <li>✅ Единая конфигурация (headers, credentials)</li>
          <li>✅ Легко менять URL/добавить интерсепторы</li>
          <li>✅ Моки для тестов</li>
          <li>✅ Автокомплит в IDE</li>
        </ul>

        <button
          class="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
          :disabled="factoryLoading"
          @click="fetchViaFactory()"
        >
          <span
            v-if="factoryLoading"
            class="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"
          />
          Загрузить через $api
        </button>

        <div
          v-if="factoryResult"
          class="mt-3 p-2 bg-white rounded border text-xs"
        >
          {{
            factoryResult.ok
              ? `User: ${factoryResult.user?.email}`
              : 'Не авторизован'
          }}
        </div>
      </div>
    </div>

    <!-- Код структуры -->
    <div class="mb-8">
      <h2 class="text-xl font-bold mb-4">
        📁 Структура файлов
      </h2>

      <div class="grid md:grid-cols-3 gap-4">
        <!-- api/auth.ts -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-gray-400 text-xs mb-2">
            app/api/auth.ts
          </div>
          <pre class="text-xs text-green-400"><code>interface AuthResponse {
  ok: boolean
  user: User
}

export const authApi = (fetch) => ({
  login(email: string) {
    return fetch('/api/auth/login', {
      method: 'POST',
      body: { email },
    })
  },

  me() {
    return fetch('/api/auth/me')
  },

  logout() {
    return fetch('/api/auth/logout', {
      method: 'POST',
    })
  },
})</code></pre>
        </div>

        <!-- services/ApiService.ts -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-gray-400 text-xs mb-2">
            app/services/ApiService.ts
          </div>
          <pre
            class="text-xs text-blue-400"
          ><code>import { authApi } from '~/api/auth'
// import { usersApi } from '~/api/users'
// import { postsApi } from '~/api/posts'

export const ApiService = {
  create(fetch: typeof $fetch) {
    return {
      auth: authApi(fetch),
      // users: usersApi(fetch),
      // posts: postsApi(fetch),
    }
  },
}</code></pre>
        </div>

        <!-- plugins/01.api.ts -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-gray-400 text-xs mb-2">
            app/plugins/01.api.ts
          </div>
          <pre class="text-xs text-purple-400"><code>import { ApiService } from
  '~/services/ApiService'

export default defineNuxtPlugin(
  () => ({
    provide: {
      api: ApiService.create($fetch),
    },
  })
)</code></pre>
        </div>
      </div>
    </div>

    <!-- Использование -->
    <div class="mb-8 p-5 bg-blue-50 rounded-xl border border-blue-200">
      <h2 class="font-bold text-blue-900 mb-3">
        🎯 Использование в компонентах
      </h2>
      <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
        <pre
          class="text-sm text-green-400"
        ><code>// В любом компоненте или composable
const { $api } = useNuxtApp()

// Типизированные методы с автокомплитом
await $api.auth.login('user@example.com')
await $api.auth.me()
await $api.auth.logout()

// Легко расширять
// await $api.users.getById(1)
// await $api.posts.create({ title: '...' })</code></pre>
      </div>
    </div>

    <!-- useFetch vs $fetch -->
    <div
      class="mb-8 p-5 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl border border-orange-200"
    >
      <h2 class="font-bold text-orange-900 mb-4">
        🤔 Почему не useFetch повсюду?
      </h2>
      <p class="text-sm text-orange-800 mb-4">
        В Nuxt есть два основных способа загрузки данных:
        <code class="bg-orange-100 px-1 rounded">useFetch</code> /
        <code class="bg-orange-100 px-1 rounded">useAsyncData</code> и
        <code class="bg-orange-100 px-1 rounded">$fetch</code>. Они решают
        разные задачи!
      </p>

      <div class="grid md:grid-cols-2 gap-4 mb-4">
        <!-- useFetch -->
        <div class="bg-white p-4 rounded-lg border shadow-sm">
          <h3 class="font-semibold text-gray-900 mb-2 flex items-center gap-2">
            <span class="text-xl">📡</span> useFetch / useAsyncData
          </h3>
          <p class="text-xs text-gray-500 mb-2">
            Composables для загрузки данных
          </p>
          <ul class="text-sm text-gray-700 space-y-1">
            <li>✅ SSR — данные в HTML</li>
            <li>✅ Автоматическое кеширование</li>
            <li>✅ Дедупликация запросов</li>
            <li>✅ Реактивные состояния (pending, error)</li>
            <li>✅ Гидратация без повторного запроса</li>
          </ul>
          <div class="mt-3 p-2 bg-blue-50 rounded text-xs text-blue-700">
            <strong>Когда:</strong> Загрузка данных для отображения страницы
          </div>
        </div>

        <!-- $fetch -->
        <div class="bg-white p-4 rounded-lg border shadow-sm">
          <h3 class="font-semibold text-gray-900 mb-2 flex items-center gap-2">
            <span class="text-xl">🏭</span> $fetch (через фабрику)
          </h3>
          <p class="text-xs text-gray-500 mb-2">
            Прямые HTTP-запросы
          </p>
          <ul class="text-sm text-gray-700 space-y-1">
            <li>✅ Мутации (POST, PUT, DELETE)</li>
            <li>✅ Действия пользователя (клик)</li>
            <li>✅ Не нужен SSR</li>
            <li>✅ Полный контроль над запросом</li>
            <li>✅ Централизованная конфигурация</li>
          </ul>
          <div class="mt-3 p-2 bg-green-50 rounded text-xs text-green-700">
            <strong>Когда:</strong> Отправка форм, logout, действия
          </div>
        </div>
      </div>

      <!-- Примеры использования -->
      <div class="grid md:grid-cols-2 gap-4">
        <div class="bg-gray-900 rounded-lg p-3 overflow-x-auto">
          <div class="text-blue-400 text-xs mb-2">
            ✅ useFetch — загрузка данных для страницы
          </div>
          <pre
            class="text-xs text-green-400"
          ><code>// Загрузка списка постов (SSR)
const { data: posts } = await useFetch('/api/posts')

// Загрузка пользователя (SSR + кеш)
const { data: user } = await useAsyncData(
  'current-user',
  () => $api.auth.me()
)</code></pre>
        </div>

        <div class="bg-gray-900 rounded-lg p-3 overflow-x-auto">
          <div class="text-green-400 text-xs mb-2">
            ✅ $fetch фабрика — действия пользователя
          </div>
          <pre
            class="text-xs text-green-400"
          ><code>// Логин по клику (не нужен SSR)
const handleLogin = async () => {
  await $api.auth.login(email.value)
}

// Logout
const handleLogout = async () => {
  await $api.auth.logout()
}</code></pre>
        </div>
      </div>

      <!-- Важное правило -->
      <div class="mt-4 p-3 bg-amber-100 rounded-lg border border-amber-300">
        <h4 class="font-bold text-amber-800 text-sm mb-1">
          📌 Правило выбора
        </h4>
        <p class="text-sm text-amber-700">
          <strong>useFetch/useAsyncData</strong> — когда данные нужны для
          первого рендера страницы (SEO, SSR).<br>
          <strong>$fetch через фабрику</strong> — когда пользователь совершает
          действие (клик, отправка формы).
        </p>
      </div>
    </div>

    <!-- Комбинирование подходов -->
    <div class="mb-8 p-5 bg-violet-50 rounded-xl border border-violet-200">
      <h2 class="font-bold text-violet-900 mb-3">
        🔗 Комбинирование: useAsyncData + $api
      </h2>
      <p class="text-sm text-violet-700 mb-4">
        Лучший подход — использовать
        <code class="bg-violet-100 px-1 rounded">useAsyncData</code> с методами
        из фабрики. Получаем SSR + типизацию + централизованную конфигурацию!
      </p>
      <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
        <pre
          class="text-sm text-green-400"
        ><code>// Лучший подход: SSR + типизация через фабрику
const { $api } = useNuxtApp()

// Загрузка данных с SSR через типизированный метод
const { data: userData, refresh } = await useAsyncData(
  'user-profile',
  () => $api.auth.me()  // ← Типизированный метод из фабрики
)

// Действие пользователя (без SSR)
const handleLogout = async () => {
  await $api.auth.logout()  // ← Тоже через фабрику
  await refresh()           // ← Обновляем данные
}</code></pre>
      </div>
    </div>

    <!-- Преимущества -->
    <div class="grid md:grid-cols-2 gap-4">
      <div class="p-4 bg-amber-50 rounded-lg border border-amber-200">
        <h3 class="font-bold text-amber-800 mb-2">
          🔧 Легко менять конфигурацию
        </h3>
        <p class="text-sm text-amber-700">
          Нужно добавить заголовок авторизации? Изменить базовый URL? Достаточно
          изменить в одном месте — в ApiService или api модуле.
        </p>
      </div>
      <div class="p-4 bg-cyan-50 rounded-lg border border-cyan-200">
        <h3 class="font-bold text-cyan-800 mb-2">
          🧪 Тестируемость
        </h3>
        <p class="text-sm text-cyan-700">
          Для тестов можно передать мок-версию $fetch в ApiService.create().
          Компоненты не знают о реальном HTTP — легко изолировать.
        </p>
      </div>
      <div class="p-4 bg-rose-50 rounded-lg border border-rose-200">
        <h3 class="font-bold text-rose-800 mb-2">
          🛡️ Централизованная обработка ошибок
        </h3>
        <p class="text-sm text-rose-700">
          Можно добавить обёртку в ApiService для логирования, обработки
          401/403, показа уведомлений.
        </p>
      </div>
      <div class="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
        <h3 class="font-bold text-emerald-800 mb-2">
          📝 Типобезопасность
        </h3>
        <p class="text-sm text-emerald-700">
          Все типы определены в api модулях. IDE подсказывает параметры и
          возвращаемые типы. Меньше ошибок в рантайме.
        </p>
      </div>
    </div>
  </div>
</template>
