<script setup lang="ts">
/**
 * Кейс: Обновление данных (Refresh)
 *
 * Демонстрация различных способов обновления данных:
 * - refresh() — перезагрузка
 * - Polling (периодическое обновление)
 * - Ручной вызов
 */

useSeoMeta({
  title: 'Обновление данных (Refresh)',
  description: 'Способы обновления данных: refresh, polling, ручной вызов',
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
// Основной запрос
// ============================================
const { data, status, refresh } = await useFetch<UsersResponse>('/api/cases/users', {
  query: { limit: 3 },
  immediate: true, // Выполнить сразу (по умолчанию)
})

// Счётчик обновлений
const refreshCount = ref(0)

// Обёртка для refresh с подсчётом
const handleRefresh = async () => {
  await refresh()
  refreshCount.value++
}

// ============================================
// Polling (периодическое обновление)
// ============================================
const pollingInterval = ref<ReturnType<typeof setInterval> | null>(null)
const isPolling = ref(false)
const pollingCount = ref(0)

const startPolling = () => {
  if (pollingInterval.value) return

  isPolling.value = true
  pollingInterval.value = setInterval(async () => {
    await refresh()
    pollingCount.value++
  }, 3000) // Каждые 3 секунды
}

const stopPolling = () => {
  if (pollingInterval.value) {
    clearInterval(pollingInterval.value)
    pollingInterval.value = null
  }
  isPolling.value = false
}

// Остановить polling при уходе со страницы
onUnmounted(() => {
  stopPolling()
})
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
      🔄 Обновление данных
    </h1>
    <p class="text-gray-600 mb-6">
      Различные способы перезагрузки данных в Nuxt.
    </p>

    <!-- Код примера -->
    <div class="mb-6 p-4 bg-gray-900 rounded-lg overflow-x-auto">
      <pre class="text-sm text-green-400"><code>const { data, refresh, execute } = await useFetch('/api/users')

// Перезагрузить данные
await refresh()

// Polling (периодическое обновление)
setInterval(() => refresh(), 5000)</code></pre>
    </div>

    <!-- Статистика -->
    <div class="mb-6 grid grid-cols-3 gap-4">
      <div class="p-4 bg-blue-50 rounded-lg text-center">
        <div class="text-3xl font-bold text-blue-600">
          {{ refreshCount }}
        </div>
        <div class="text-sm text-blue-700">
          Ручных обновлений
        </div>
      </div>
      <div class="p-4 bg-purple-50 rounded-lg text-center">
        <div class="text-3xl font-bold text-purple-600">
          {{ pollingCount }}
        </div>
        <div class="text-sm text-purple-700">
          Авто-обновлений
        </div>
      </div>
      <div class="p-4 bg-green-50 rounded-lg text-center">
        <div class="text-3xl font-bold text-green-600">
          {{ data?.delay ?? 0 }}ms
        </div>
        <div class="text-sm text-green-700">
          Последняя задержка
        </div>
      </div>
    </div>

    <!-- Кнопки управления -->
    <div class="mb-6 flex flex-wrap gap-3">
      <!-- Ручное обновление -->
      <button
        class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        :disabled="status === 'pending'"
        @click="handleRefresh()"
      >
        <span
          v-if="status === 'pending'"
          class="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"
        />
        🔄 refresh()
      </button>

      <!-- Polling -->
      <button
        v-if="!isPolling"
        class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        @click="startPolling()"
      >
        ▶️ Старт Polling (3сек)
      </button>
      <button
        v-else
        class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
        @click="stopPolling()"
      >
        <span class="w-2 h-2 bg-white rounded-full animate-pulse" />
        ⏹️ Стоп Polling
      </button>
    </div>

    <!-- Информация о последнем запросе -->
    <div class="mb-6 p-4 bg-gray-50 rounded-lg border">
      <div class="flex items-center justify-between">
        <span class="font-medium">Последнее обновление:</span>
        <span class="font-mono text-sm">
          {{ data?.fetchedAt ?? 'N/A' }}
        </span>
      </div>
      <div class="flex items-center justify-between mt-2">
        <span class="font-medium">Статус:</span>
        <span
          class="px-2 py-1 text-xs rounded-full"
          :class="{
            'bg-yellow-100 text-yellow-800': status === 'pending',
            'bg-green-100 text-green-800': status === 'success',
          }"
        >
          {{ status }}
        </span>
      </div>
    </div>

    <!-- Данные -->
    <div
      v-if="data?.users"
      class="bg-white rounded-lg shadow border"
    >
      <div class="px-4 py-3 border-b bg-gray-50">
        <h3 class="font-semibold">
          Пользователи ({{ data.users.length }})
        </h3>
      </div>
      <ul class="divide-y">
        <li
          v-for="user in data.users"
          :key="user.id"
          class="px-4 py-3 flex items-center gap-4"
        >
          <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">
            {{ user.name.charAt(0) }}
          </div>
          <div class="flex-1">
            <div class="font-medium">
              {{ user.name }}
            </div>
            <div class="text-sm text-gray-500">
              {{ user.email }}
            </div>
          </div>
        </li>
      </ul>
    </div>

    <!-- Методы refresh -->
    <div class="mt-8 grid md:grid-cols-2 gap-4">
      <div class="p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 class="font-bold text-blue-800 mb-2">
          🔄 refresh()
        </h3>
        <p class="text-sm text-blue-700 mb-2">
          Перезагружает данные, используя текущие параметры. Если запрос в процессе — дождётся его.
        </p>
        <code class="text-xs bg-blue-100 px-2 py-1 rounded">await refresh()</code>
      </div>
      <div class="p-4 bg-purple-50 rounded-lg border border-purple-200">
        <h3 class="font-bold text-purple-800 mb-2">
          ▶️ execute()
        </h3>
        <p class="text-sm text-purple-700 mb-2">
          Принудительно выполняет запрос. Полезно с <code>immediate: false</code>.
        </p>
        <code class="text-xs bg-purple-100 px-2 py-1 rounded">await execute()</code>
      </div>
    </div>
  </div>
</template>
