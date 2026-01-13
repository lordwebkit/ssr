<script setup lang="ts">
/**
 * Кейс: Сравнение useFetch vs useAsyncData
 *
 * Одинаковые данные, разные подходы.
 * Демонстрирует разницу в использовании.
 */

useSeoMeta({
  title: 'useFetch vs useAsyncData',
  description: 'Сравнение двух основных способов загрузки данных в Nuxt',
})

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

// ============================================
// Способ 1: useFetch (простой)
// ============================================
const {
  data: fetchData,
  status: fetchStatus,
  refresh: fetchRefresh,
} = await useFetch<UsersResponse>('/api/cases/users', {
  query: { limit: 3 },
})

// ============================================
// Способ 2: useAsyncData (продвинутый)
// ============================================
const {
  data: asyncData,
  status: asyncStatus,
  refresh: asyncRefresh,
} = await useAsyncData(
  'comparison-users',
  () => $fetch<UsersResponse>('/api/cases/users', { query: { limit: 3 } }),
  {
    transform: res => ({
      ...res,
      users: res.users.map(u => ({ ...u, name: u.name.toUpperCase() })),
    }),
  },
)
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
      ⚖️ useFetch vs useAsyncData
    </h1>
    <p class="text-gray-600 mb-6">
      Сравнение на одинаковых данных. Оба запроса выполняются параллельно.
    </p>

    <!-- Сравнительная таблица -->
    <div class="mb-8 overflow-x-auto">
      <table class="w-full text-sm border-collapse">
        <thead>
          <tr class="bg-gray-100">
            <th class="p-3 text-left border">
              Критерий
            </th>
            <th class="p-3 text-left border bg-blue-50">
              useFetch
            </th>
            <th class="p-3 text-left border bg-purple-50">
              useAsyncData
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="p-3 border font-medium">
              Синтаксис
            </td>
            <td class="p-3 border bg-blue-50">
              <code class="text-xs">useFetch(url, options)</code>
            </td>
            <td class="p-3 border bg-purple-50">
              <code class="text-xs">useAsyncData(key, () => fetch())</code>
            </td>
          </tr>
          <tr>
            <td class="p-3 border font-medium">
              Ключ кеша
            </td>
            <td class="p-3 border bg-blue-50">
              Автоматический (по URL)
            </td>
            <td class="p-3 border bg-purple-50">
              Явный (первый аргумент)
            </td>
          </tr>
          <tr>
            <td class="p-3 border font-medium">
              Трансформация
            </td>
            <td class="p-3 border bg-blue-50">
              ✅ Поддерживается
            </td>
            <td class="p-3 border bg-purple-50">
              ✅ Поддерживается
            </td>
          </tr>
          <tr>
            <td class="p-3 border font-medium">
              Источник данных
            </td>
            <td class="p-3 border bg-blue-50">
              Только HTTP ($fetch)
            </td>
            <td class="p-3 border bg-purple-50">
              Любой (Promise)
            </td>
          </tr>
          <tr>
            <td class="p-3 border font-medium">
              Сложность
            </td>
            <td class="p-3 border bg-blue-50">
              🟢 Простой
            </td>
            <td class="p-3 border bg-purple-50">
              🟡 Средний
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Два блока сравнения -->
    <div class="grid md:grid-cols-2 gap-6">
      <!-- useFetch -->
      <div class="bg-blue-50 rounded-xl p-5 border border-blue-200">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-bold text-blue-800">
            📡 useFetch
          </h2>
          <span
            class="px-2 py-1 text-xs rounded-full"
            :class="{
              'bg-yellow-100 text-yellow-800': fetchStatus === 'pending',
              'bg-green-100 text-green-800': fetchStatus === 'success',
            }"
          >
            {{ fetchStatus }}
          </span>
        </div>

        <!-- Код -->
        <div class="mb-4 p-3 bg-gray-900 rounded-lg text-xs">
          <pre class="text-green-400"><code>const { data } = await useFetch(
  '/api/cases/users',
  { query: { limit: 3 } }
)</code></pre>
        </div>

        <!-- Данные -->
        <div class="space-y-2">
          <div
            v-for="user in fetchData?.users"
            :key="user.id"
            class="p-2 bg-white rounded border text-sm"
          >
            {{ user.name }} — {{ user.role }}
          </div>
        </div>

        <button
          class="mt-4 w-full px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
          @click="fetchRefresh()"
        >
          🔄 Refresh
        </button>
      </div>

      <!-- useAsyncData -->
      <div class="bg-purple-50 rounded-xl p-5 border border-purple-200">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-bold text-purple-800">
            ⚙️ useAsyncData
          </h2>
          <span
            class="px-2 py-1 text-xs rounded-full"
            :class="{
              'bg-yellow-100 text-yellow-800': asyncStatus === 'pending',
              'bg-green-100 text-green-800': asyncStatus === 'success',
            }"
          >
            {{ asyncStatus }}
          </span>
        </div>

        <!-- Код -->
        <div class="mb-4 p-3 bg-gray-900 rounded-lg text-xs">
          <pre class="text-green-400"><code>const { data } = await useAsyncData(
  'comparison-users',
  () => $fetch('/api/cases/users'),
  { transform: (r) => ... }
)</code></pre>
        </div>

        <!-- Данные (с трансформацией — имена в UPPERCASE) -->
        <div class="space-y-2">
          <div
            v-for="user in asyncData?.users"
            :key="user.id"
            class="p-2 bg-white rounded border text-sm"
          >
            {{ user.name }} — {{ user.role }}
          </div>
        </div>

        <button
          class="mt-4 w-full px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm"
          @click="asyncRefresh()"
        >
          🔄 Refresh
        </button>
      </div>
    </div>

    <!-- Рекомендации -->
    <div class="mt-8 grid md:grid-cols-2 gap-4">
      <div class="p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 class="font-bold text-blue-800 mb-2">
          📡 Используйте useFetch когда:
        </h3>
        <ul class="text-sm text-blue-700 space-y-1 list-disc list-inside">
          <li>Простой GET-запрос к API</li>
          <li>Не нужен кастомный ключ кеша</li>
          <li>Хотите минимум кода</li>
        </ul>
      </div>
      <div class="p-4 bg-purple-50 rounded-lg border border-purple-200">
        <h3 class="font-bold text-purple-800 mb-2">
          ⚙️ Используйте useAsyncData когда:
        </h3>
        <ul class="text-sm text-purple-700 space-y-1 list-disc list-inside">
          <li>Нужен контроль над ключом кеша</li>
          <li>Источник данных не HTTP</li>
          <li>Сложная логика/трансформация</li>
        </ul>
      </div>
    </div>
  </div>
</template>
