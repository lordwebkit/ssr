<script setup lang="ts">
/**
 * Кейс: Параллельная загрузка данных
 *
 * Демонстрация:
 * - Несколько независимых useFetch/useAsyncData
 * - Promise.all для связанных запросов
 * - Измерение времени загрузки
 */

useSeoMeta({
  title: 'Параллельная загрузка',
  description: 'Как загружать несколько источников данных параллельно в Nuxt',
})

interface User {
  id: number
  name: string
  email: string
  role: string
}

interface UsersResponse {
  users: User[]
  fetchedAt: string
  delay: number
}

// Время начала для измерения
const startTime = Date.now()
const loadTime = ref<number | null>(null)

// ============================================
// ВАРИАНТ 1: Несколько независимых useFetch
// ============================================
// Nuxt автоматически выполняет их параллельно!
const { data: users1, pending: pending1 } = await useFetch<UsersResponse>('/api/cases/users', {
  query: { limit: 2, delay: 500 },
})

const { data: users2, pending: pending2 } = await useFetch<UsersResponse>('/api/cases/users', {
  query: { limit: 2, delay: 700 },
})

const { data: users3, pending: pending3 } = await useFetch<UsersResponse>('/api/cases/users', {
  query: { limit: 2, delay: 600 },
})

// ============================================
// ВАРИАНТ 2: useAsyncData + Promise.all
// ============================================
const { data: combinedData, pending: combinedPending } = await useAsyncData(
  'combined-users',
  async () => {
    // Promise.all выполняет все запросы параллельно
    const [result1, result2] = await Promise.all([
      $fetch<UsersResponse>('/api/cases/users', { query: { limit: 3, delay: 400 } }),
      $fetch<{ user: User }>('/api/cases/user/1', { query: { delay: 300 } }),
    ])

    return {
      users: result1.users,
      featuredUser: result2.user,
      fetchedAt: new Date().toLocaleTimeString(),
    }
  },
)

// Измерение времени загрузки
onMounted(() => {
  loadTime.value = Date.now() - startTime
})

// Проверяем, все ли загружено
const allLoaded = computed(() =>
  !pending1.value && !pending2.value && !pending3.value && !combinedPending.value,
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
      ⚡ Параллельная загрузка
    </h1>
    <p class="text-gray-600 mb-6">
      Как загружать несколько источников данных одновременно.
    </p>

    <!-- Статус загрузки -->
    <div
      class="mb-6 p-4 rounded-lg border"
      :class="allLoaded ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'"
    >
      <div class="flex items-center gap-3">
        <div
          v-if="!allLoaded"
          class="animate-spin w-5 h-5 border-2 border-yellow-600 border-t-transparent rounded-full"
        />
        <span
          v-else
          class="text-xl"
        >✅</span>
        <div>
          <p
            class="font-medium"
            :class="allLoaded ? 'text-green-800' : 'text-yellow-800'"
          >
            {{ allLoaded ? 'Все данные загружены!' : 'Загрузка...' }}
          </p>
          <p
            v-if="loadTime"
            class="text-sm"
            :class="allLoaded ? 'text-green-600' : 'text-yellow-600'"
          >
            Время загрузки: {{ loadTime }}ms
          </p>
        </div>
      </div>
    </div>

    <!-- Объяснение -->
    <div class="mb-8 p-5 bg-blue-50 rounded-xl border border-blue-200">
      <h2 class="font-bold text-blue-900 mb-3">
        💡 Почему параллельная загрузка быстрее?
      </h2>
      <div class="grid md:grid-cols-2 gap-4 text-sm">
        <div class="p-3 bg-white rounded-lg border">
          <p class="font-medium text-red-700 mb-1">
            ❌ Последовательно (waterfall)
          </p>
          <code class="text-xs">500ms + 700ms + 600ms = 1800ms</code>
        </div>
        <div class="p-3 bg-white rounded-lg border">
          <p class="font-medium text-green-700 mb-1">
            ✅ Параллельно
          </p>
          <code class="text-xs">max(500, 700, 600) = 700ms</code>
        </div>
      </div>
    </div>

    <!-- Результаты загрузки -->
    <div class="grid md:grid-cols-2 gap-6 mb-8">
      <!-- Вариант 1: Независимые useFetch -->
      <div class="bg-purple-50 rounded-xl p-5 border border-purple-200">
        <h3 class="font-bold text-purple-900 mb-3">
          📡 Независимые useFetch
        </h3>

        <div class="space-y-3">
          <!-- Запрос 1 -->
          <div class="p-3 bg-white rounded-lg border">
            <div class="flex items-center gap-2 mb-1">
              <span :class="pending1 ? 'animate-pulse' : ''">{{ pending1 ? '⏳' : '✅' }}</span>
              <span class="text-sm font-medium">
                Запрос 1 (500ms)
              </span>
            </div>
            <p
              v-if="users1"
              class="text-xs text-gray-600"
            >
              {{ users1.users.length }} users, {{ users1.fetchedAt }}
            </p>
          </div>

          <!-- Запрос 2 -->
          <div class="p-3 bg-white rounded-lg border">
            <div class="flex items-center gap-2 mb-1">
              <span :class="pending2 ? 'animate-pulse' : ''">{{ pending2 ? '⏳' : '✅' }}</span>
              <span class="text-sm font-medium">
                Запрос 2 (700ms)
              </span>
            </div>
            <p
              v-if="users2"
              class="text-xs text-gray-600"
            >
              {{ users2.users.length }} users, {{ users2.fetchedAt }}
            </p>
          </div>

          <!-- Запрос 3 -->
          <div class="p-3 bg-white rounded-lg border">
            <div class="flex items-center gap-2 mb-1">
              <span :class="pending3 ? 'animate-pulse' : ''">{{ pending3 ? '⏳' : '✅' }}</span>
              <span class="text-sm font-medium">
                Запрос 3 (600ms)
              </span>
            </div>
            <p
              v-if="users3"
              class="text-xs text-gray-600"
            >
              {{ users3.users.length }} users, {{ users3.fetchedAt }}
            </p>
          </div>
        </div>
      </div>

      <!-- Вариант 2: Promise.all -->
      <div class="bg-green-50 rounded-xl p-5 border border-green-200">
        <h3 class="font-bold text-green-900 mb-3">
          🔗 useAsyncData + Promise.all
        </h3>

        <div class="p-3 bg-white rounded-lg border">
          <div class="flex items-center gap-2 mb-2">
            <span :class="combinedPending ? 'animate-pulse' : ''">
              {{ combinedPending ? '⏳' : '✅' }}
            </span>
            <span class="text-sm font-medium">
              Комбинированный запрос
            </span>
          </div>

          <div
            v-if="combinedData"
            class="text-xs text-gray-600 space-y-1"
          >
            <p>👥 {{ combinedData.users.length }} пользователей</p>
            <p>⭐ Featured: {{ combinedData.featuredUser.name }}</p>
            <p>🕐 {{ combinedData.fetchedAt }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Примеры кода -->
    <div class="mb-8">
      <h2 class="text-xl font-bold mb-4">
        💻 Примеры кода
      </h2>

      <div class="grid md:grid-cols-2 gap-4">
        <!-- Несколько useFetch -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-purple-400 text-xs mb-2">
            Вариант 1: Несколько useFetch
          </div>
          <pre class="text-xs text-green-400"><code>// Nuxt автоматически выполняет параллельно!
const { data: users } = await useFetch('/api/users')
const { data: posts } = await useFetch('/api/posts')
const { data: stats } = await useFetch('/api/stats')

// Все три запроса стартуют одновременно
// await ждёт завершения всех</code></pre>
        </div>

        <!-- Promise.all -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-green-400 text-xs mb-2">
            Вариант 2: Promise.all
          </div>
          <pre class="text-xs text-green-400"><code>const { data } = await useAsyncData('combined',
  async () => {
    const [users, posts] = await Promise.all([
      $fetch('/api/users'),
      $fetch('/api/posts'),
    ])

    return { users, posts }
  }
)</code></pre>
        </div>
      </div>
    </div>

    <!-- Когда что использовать -->
    <div class="grid md:grid-cols-2 gap-4">
      <div class="p-4 bg-purple-50 rounded-lg border border-purple-200">
        <h3 class="font-bold text-purple-800 mb-2">
          📡 Несколько useFetch
        </h3>
        <ul class="text-sm text-purple-700 space-y-1 list-disc list-inside">
          <li>Независимые данные</li>
          <li>Разное время обновления (refresh)</li>
          <li>Разная обработка ошибок</li>
          <li>Простота кода</li>
        </ul>
      </div>
      <div class="p-4 bg-green-50 rounded-lg border border-green-200">
        <h3 class="font-bold text-green-800 mb-2">
          🔗 Promise.all
        </h3>
        <ul class="text-sm text-green-700 space-y-1 list-disc list-inside">
          <li>Связанные данные (нужны вместе)</li>
          <li>Один ключ кеширования</li>
          <li>Трансформация в один объект</li>
          <li>Общий pending/error статус</li>
        </ul>
      </div>
    </div>
  </div>
</template>
