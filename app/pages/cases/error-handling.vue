<script setup lang="ts">
/**
 * Кейс: Обработка ошибок
 *
 * Демонстрация различных способов обработки ошибок:
 * - error из useFetch/useAsyncData
 * - createError для серверных ошибок
 * - Fallback UI
 * - Retry механизм
 */

useSeoMeta({
  title: 'Обработка ошибок',
  description: 'Как обрабатывать ошибки при загрузке данных в Nuxt',
})

// Тип ошибки для демонстрации
const errorType = ref<string | null>(null)

// Тип ответа API
interface ErrorDemoResponse {
  success: boolean
  message: string
  timestamp: string
}

// Загрузка с возможной ошибкой
const { data, status, error, refresh } = await useFetch<ErrorDemoResponse>(
  '/api/cases/error-demo',
  {
    query: { error: errorType },
    watch: [errorType],
  },
)

// Счётчик попыток для retry
const retryCount = ref(0)
const maxRetries = 3

// Функция retry с экспоненциальной задержкой
const retryWithBackoff = async () => {
  if (retryCount.value >= maxRetries) {
    return
  }
  retryCount.value++
  const delay = Math.pow(2, retryCount.value) * 1000 // 2s, 4s, 8s
  await new Promise(resolve => setTimeout(resolve, delay))
  await refresh()
}

// Сброс состояния
const resetDemo = () => {
  errorType.value = null
  retryCount.value = 0
}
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
      🚨 Обработка ошибок
    </h1>
    <p class="text-gray-600 mb-6">
      Как правильно обрабатывать ошибки при загрузке данных.
    </p>

    <!-- Код примера -->
    <div class="mb-6 p-4 bg-gray-900 rounded-lg overflow-x-auto">
      <pre
        class="text-sm text-green-400"
      ><code>const { data, error, refresh } = await useFetch('/api/data')

// error — реактивная ссылка на ошибку
if (error.value) {
  console.log(error.value.statusCode)  // 404, 500, etc.
  console.log(error.value.message)     // Текст ошибки
}</code></pre>
    </div>

    <!-- Кнопки симуляции ошибок -->
    <div class="mb-6 p-4 bg-gray-50 rounded-lg border">
      <h3 class="font-bold text-gray-800 mb-3">
        🎮 Симуляция ошибок
      </h3>
      <div class="flex flex-wrap gap-2">
        <button
          class="px-4 py-2 rounded-lg font-medium transition-colors"
          :class="
            errorType === null
              ? 'bg-green-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          "
          @click="resetDemo()"
        >
          ✅ Успех
        </button>
        <button
          class="px-4 py-2 rounded-lg font-medium transition-colors"
          :class="
            errorType === '404'
              ? 'bg-yellow-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          "
          @click="errorType = '404'; retryCount = 0"
        >
          🔍 404 Not Found
        </button>
        <button
          class="px-4 py-2 rounded-lg font-medium transition-colors"
          :class="
            errorType === '401'
              ? 'bg-orange-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          "
          @click="errorType = '401'; retryCount = 0"
        >
          🔐 401 Unauthorized
        </button>
        <button
          class="px-4 py-2 rounded-lg font-medium transition-colors"
          :class="
            errorType === '500'
              ? 'bg-red-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          "
          @click="errorType = '500'; retryCount = 0"
        >
          💥 500 Server Error
        </button>
      </div>
    </div>

    <!-- Результат -->
    <div class="mb-6">
      <!-- Загрузка -->
      <div
        v-if="status === 'pending'"
        class="p-6 bg-blue-50 rounded-lg border border-blue-200 text-center"
      >
        <div
          class="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-2"
        />
        <p class="text-blue-700">
          Загрузка...
        </p>
      </div>

      <!-- Ошибка -->
      <div
        v-else-if="error"
        class="p-6 bg-red-50 rounded-lg border border-red-200"
      >
        <div class="flex items-start gap-4">
          <span class="text-4xl">😵</span>
          <div class="flex-1">
            <h3 class="font-bold text-red-800 text-lg">
              Ошибка {{ error.statusCode }}
            </h3>
            <p class="text-red-700 mt-1">
              {{ error.message || error.statusMessage }}
            </p>

            <!-- Retry -->
            <div class="mt-4 flex items-center gap-3">
              <button
                v-if="retryCount < maxRetries"
                class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                @click="retryWithBackoff()"
              >
                🔄 Повторить ({{ retryCount }}/{{ maxRetries }})
              </button>
              <span
                v-else
                class="text-red-600 text-sm"
              >
                Превышено число попыток
              </span>
              <button
                class="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                @click="resetDemo()"
              >
                Сбросить
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Успех -->
      <div
        v-else-if="data"
        class="p-6 bg-green-50 rounded-lg border border-green-200"
      >
        <div class="flex items-center gap-4">
          <span class="text-4xl">✅</span>
          <div>
            <h3 class="font-bold text-green-800">
              Успешно!
            </h3>
            <p class="text-green-700">
              {{ data.message }}
            </p>
            <p class="text-green-600 text-sm mt-1">
              {{ data.timestamp }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Паттерны обработки ошибок -->
    <div class="mb-8">
      <h2 class="text-xl font-bold mb-4">
        📚 Паттерны обработки ошибок
      </h2>

      <div class="grid md:grid-cols-2 gap-4">
        <!-- Проверка error -->
        <div class="bg-gray-900 rounded-lg p-4">
          <div class="text-blue-400 text-xs mb-2">
            1. Проверка error в шаблоне
          </div>
          <pre class="text-xs text-green-400"><code>&lt;template&gt;
  &lt;div v-if="error"&gt;
    Ошибка: &#123;&#123; error.message &#125;&#125;
  &lt;/div&gt;
  &lt;div v-else-if="data"&gt;
    &#123;&#123; data &#125;&#125;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
        </div>

        <!-- onResponseError -->
        <div class="bg-gray-900 rounded-lg p-4">
          <div class="text-purple-400 text-xs mb-2">
            2. Interceptor onResponseError
          </div>
          <pre class="text-xs text-green-400"><code>useFetch('/api/data', {
  onResponseError({ response }) {
    if (response.status === 401) {
      navigateTo('/login')
    }
  }
})</code></pre>
        </div>

        <!-- createError на сервере -->
        <div class="bg-gray-900 rounded-lg p-4">
          <div class="text-red-400 text-xs mb-2">
            3. createError на сервере
          </div>
          <pre class="text-xs text-green-400"><code>// server/api/data.get.ts
export default defineEventHandler(() => {
  if (!authorized) {
    throw createError({
      statusCode: 401,
      message: 'Unauthorized'
    })
  }
})</code></pre>
        </div>

        <!-- Retry с backoff -->
        <div class="bg-gray-900 rounded-lg p-4">
          <div class="text-amber-400 text-xs mb-2">
            4. Retry с экспоненциальной задержкой
          </div>
          <pre
            class="text-xs text-green-400"
          ><code>const retry = async (attempt = 1) => {
  const delay = Math.pow(2, attempt) * 1000
  await new Promise(r => setTimeout(r, delay))
  await refresh()
}</code></pre>
        </div>
      </div>
    </div>

    <!-- Советы -->
    <div class="grid md:grid-cols-2 gap-4">
      <div class="p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 class="font-bold text-blue-800 mb-2">
          💡 Fallback UI
        </h3>
        <p class="text-sm text-blue-700">
          Всегда показывайте понятное сообщение об ошибке. Предложите действие:
          повторить, вернуться назад, связаться с поддержкой.
        </p>
      </div>
      <div class="p-4 bg-amber-50 rounded-lg border border-amber-200">
        <h3 class="font-bold text-amber-800 mb-2">
          ⚡ Не retry бесконечно
        </h3>
        <p class="text-sm text-amber-700">
          Ограничивайте число попыток (3-5). Используйте экспоненциальную
          задержку: 1s, 2s, 4s — чтобы не перегружать сервер.
        </p>
      </div>
    </div>
  </div>
</template>
