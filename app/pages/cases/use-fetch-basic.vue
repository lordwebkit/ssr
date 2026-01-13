<script setup lang="ts">
/**
 * Кейс: useFetch — базовый пример
 *
 * useFetch — самый простой способ загрузки данных в Nuxt.
 * Это обёртка над useAsyncData + $fetch.
 */

useSeoMeta({
  title: 'useFetch — базовый пример',
  description: 'Демонстрация useFetch для загрузки данных в Nuxt с SSR',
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
// useFetch — загрузка данных
// ============================================
// Этот запрос выполняется на СЕРВЕРЕ при SSR
// и передаётся клиенту через гидратацию
const { data, status, error, refresh } = await useFetch<UsersResponse>('/api/cases/users', {
  query: { limit: 5 },
})

// Информация о гидратации (обновляется только на клиенте)
const hydrationInfo = ref<string | null>(null)
const isHydrated = ref(false)

onMounted(() => {
  hydrationInfo.value = new Date().toLocaleTimeString()
  isHydrated.value = true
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
      📡 useFetch — базовый пример
    </h1>
    <p class="text-gray-600 mb-6">
      Простейший способ загрузки данных с полной поддержкой SSR.
    </p>

    <!-- Код примера -->
    <div class="mb-6 p-4 bg-gray-900 rounded-lg overflow-x-auto">
      <pre class="text-sm text-green-400"><code>// Загрузка данных — выполняется на сервере!
const { data, status, error, refresh } = await useFetch('/api/cases/users', {
  query: { limit: 5 },
})</code></pre>
    </div>

    <!-- Информация о рендеринге -->
    <div class="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
      <h3 class="font-bold text-blue-800 mb-2">
        🔍 Информация о запросе
      </h3>
      <ul class="text-sm text-blue-700 space-y-1">
        <li>
          <strong>Статус:</strong>
          <span
            class="ml-2 px-2 py-0.5 rounded text-xs font-medium"
            :class="{
              'bg-yellow-100 text-yellow-800': status === 'pending',
              'bg-green-100 text-green-800': status === 'success',
              'bg-red-100 text-red-800': status === 'error',
            }"
          >
            {{ status }}
          </span>
        </li>
        <li>
          <strong>SSR:</strong>
          <span class="ml-1">✅ HTML сгенерирован на сервере</span>
        </li>
        <li>
          <strong>Гидратация:</strong>
          <span
            class="ml-1"
            :class="isHydrated ? 'text-green-600' : 'text-yellow-600'"
          >
            {{ isHydrated ? `✅ Завершена в ${hydrationInfo}` : '⏳ Ожидание...' }}
          </span>
        </li>
        <li v-if="data?.fetchedAt">
          <strong>Данные получены:</strong> {{ data.fetchedAt }}
        </li>
        <li v-if="data?.delay">
          <strong>Задержка API:</strong> {{ data.delay }}ms
        </li>
      </ul>
    </div>

    <!-- Кнопка обновления -->
    <button
      class="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
      :disabled="status === 'pending'"
      @click="refresh()"
    >
      <span
        v-if="status === 'pending'"
        class="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"
      />
      🔄 Обновить данные
    </button>

    <!-- Ошибка -->
    <div
      v-if="error"
      class="mb-6 p-4 bg-red-50 text-red-700 rounded-lg"
    >
      Ошибка: {{ error.message }}
    </div>

    <!-- Данные -->
    <div
      v-if="data?.users"
      class="bg-white rounded-lg shadow border"
    >
      <div class="px-4 py-3 border-b bg-gray-50">
        <h3 class="font-semibold">
          Пользователи ({{ data.users.length }} из {{ data.total }})
        </h3>
      </div>
      <ul class="divide-y">
        <li
          v-for="user in data.users"
          :key="user.id"
          class="px-4 py-3 flex items-center gap-4"
        >
          <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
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
          <span
            class="px-2 py-1 text-xs rounded-full"
            :class="{
              'bg-purple-100 text-purple-700': user.role === 'admin',
              'bg-blue-100 text-blue-700': user.role === 'moderator',
              'bg-gray-100 text-gray-700': user.role === 'user',
            }"
          >
            {{ user.role }}
          </span>
        </li>
      </ul>
    </div>

    <!-- Пояснение -->
    <div class="mt-8 p-4 bg-green-50 rounded-lg border border-green-200">
      <h3 class="font-bold text-green-800 mb-2">
        ✅ Что происходит
      </h3>
      <ol class="text-sm text-green-700 space-y-1 list-decimal list-inside">
        <li>При первом запросе Nuxt выполняет <code class="bg-green-100 px-1 rounded">useFetch</code> на сервере</li>
        <li>Данные включаются в HTML (смотрите View Page Source)</li>
        <li>Клиент получает готовые данные — без повторного запроса!</li>
        <li>Кнопка "Обновить" вызывает <code class="bg-green-100 px-1 rounded">refresh()</code> — новый запрос на клиенте</li>
      </ol>
    </div>
  </div>
</template>
