<script setup lang="ts">
/**
 * Кейс: Pinia + SSR
 *
 * Демонстрация:
 * - Как состояние Pinia гидратируется при SSR
 * - Почему важно инициализировать store на сервере
 * - Паттерны работы с авторизацией
 */

useSeoMeta({
  title: 'Pinia + SSR',
  description: 'Как правильно использовать Pinia с Server-Side Rendering в Nuxt',
})

const signInStore = useSignInStore()

// Демо: состояние для интерактива
const counterStore = useCounterStore()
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
      🍍 Pinia + SSR
    </h1>
    <p class="text-gray-600 mb-6">
      Как состояние Pinia переносится с сервера на клиент.
    </p>

    <!-- Текущее состояние auth store -->
    <div class="mb-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
      <h3 class="font-bold text-purple-800 mb-3">
        👤 Состояние useSignInStore
      </h3>
      <div class="text-sm text-purple-700 space-y-1">
        <p>
          <strong>user:</strong>
          {{ signInStore.user ? `✅ ${signInStore.user.email}` : '❌ null' }}
        </p>
        <p>
          <strong>isAuthChecked:</strong>
          {{ signInStore.isAuthChecked ? '✅ true' : '⏳ false' }}
        </p>
        <p>
          <strong>isLoadingUser:</strong>
          {{ signInStore.isLoadingUser ? '⏳ true' : '✅ false' }}
        </p>
      </div>
      <p class="mt-2 text-xs text-purple-600">
        Это состояние было установлено в middleware на сервере и гидратировано на клиенте
      </p>
    </div>

    <!-- Интерактивный счётчик -->
    <div class="mb-8 p-5 bg-blue-50 rounded-xl border border-blue-200">
      <h3 class="font-bold text-blue-800 mb-3">
        🔢 Демо: Counter Store
      </h3>
      <div class="flex items-center gap-4">
        <button
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          @click="counterStore.decrement()"
        >
          −
        </button>
        <span class="text-2xl font-bold min-w-12 text-center">
          {{ counterStore.count }}
        </span>
        <button
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          @click="counterStore.increment()"
        >
          +
        </button>
        <button
          class="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
          @click="counterStore.reset()"
        >
          Reset
        </button>
      </div>
      <p class="mt-3 text-sm text-blue-700">
        <strong>Double:</strong> {{ counterStore.double }}
      </p>
      <p class="mt-2 text-xs text-blue-600">
        Изменения состояния происходят на клиенте. При перезагрузке страницы счётчик сбросится.
      </p>
    </div>

    <!-- Как это работает -->
    <div class="mb-8">
      <h2 class="text-xl font-bold mb-4">
        ⚙️ Как работает гидратация Pinia
      </h2>

      <div class="bg-gray-900 rounded-lg p-5 overflow-x-auto mb-4">
        <pre class="text-sm text-green-400"><code>// 1. На СЕРВЕРЕ: middleware устанавливает состояние
export default defineNuxtRouteMiddleware(async () => {
  const store = useSignInStore()

  if (import.meta.server) {
    const headers = useRequestHeaders(['cookie'])
    const email = parseCookie(headers.cookie, 'demo_session')

    if (email) {
      store.setUser({ email })  // ← Состояние на сервере
    }
  }
})

// 2. Nuxt АВТОМАТИЧЕСКИ:
//    - Сериализует состояние Pinia в JSON
//    - Вставляет в HTML: &lt;script&gt;window.__NUXT__ = {...}&lt;/script&gt;
//    - На клиенте Pinia читает это состояние

// 3. На КЛИЕНТЕ: состояние уже есть!
const store = useSignInStore()
console.log(store.user)  // { email: 'test@example.com' }
</code></pre>
      </div>

      <div class="grid md:grid-cols-3 gap-4 text-center">
        <div class="p-4 bg-green-50 rounded-lg border border-green-200">
          <div class="text-2xl mb-2">
            🖥️
          </div>
          <p class="text-sm font-medium text-green-800">
            1. Сервер
          </p>
          <p class="text-xs text-green-600 mt-1">
            Store создаётся и заполняется данными
          </p>
        </div>
        <div class="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div class="text-2xl mb-2">
            📦
          </div>
          <p class="text-sm font-medium text-blue-800">
            2. Сериализация
          </p>
          <p class="text-xs text-blue-600 mt-1">
            Состояние → JSON → HTML
          </p>
        </div>
        <div class="p-4 bg-purple-50 rounded-lg border border-purple-200">
          <div class="text-2xl mb-2">
            💧
          </div>
          <p class="text-sm font-medium text-purple-800">
            3. Гидратация
          </p>
          <p class="text-xs text-purple-600 mt-1">
            Клиент получает готовое состояние
          </p>
        </div>
      </div>
    </div>

    <!-- Пример store -->
    <div class="mb-8">
      <h2 class="text-xl font-bold mb-4">
        📝 Пример Store
      </h2>

      <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
        <div class="text-purple-400 text-xs mb-2">
          stores/counter.ts
        </div>
        <pre class="text-xs text-green-400"><code>import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  state: () => ({
    count: 0,
  }),

  getters: {
    double: (state) => state.count * 2,
  },

  actions: {
    increment() {
      this.count++
    },
    decrement() {
      this.count--
    },
    reset() {
      this.count = 0
    },
  },
})</code></pre>
      </div>
    </div>

    <!-- Советы -->
    <div class="grid md:grid-cols-2 gap-4">
      <div class="p-4 bg-green-50 rounded-lg border border-green-200">
        <h3 class="font-bold text-green-800 mb-2">
          ✅ Best Practices
        </h3>
        <ul class="text-sm text-green-700 space-y-1 list-disc list-inside">
          <li>Инициализируйте store на сервере (middleware)</li>
          <li>Используйте <code>isAuthChecked</code> флаг</li>
          <li>Не храните чувствительные данные</li>
          <li>Типизируйте state через интерфейсы</li>
        </ul>
      </div>
      <div class="p-4 bg-amber-50 rounded-lg border border-amber-200">
        <h3 class="font-bold text-amber-800 mb-2">
          ⚠️ Подводные камни
        </h3>
        <ul class="text-sm text-amber-700 space-y-1 list-disc list-inside">
          <li>Store создаётся заново для каждого запроса</li>
          <li>Не используйте singleton паттерн</li>
          <li>Избегайте side-effects в getters</li>
          <li>Помните о сериализации (только JSON)</li>
        </ul>
      </div>
    </div>
  </div>
</template>
