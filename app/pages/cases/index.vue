<script setup lang="ts">
/**
 * Страница со списком учебных кейсов
 * Демонстрирует различные паттерны загрузки данных в Nuxt
 */

useSeoMeta({
  title: 'Учебные кейсы',
  description: 'Практические примеры использования useFetch, useAsyncData и других composables в Nuxt',
})

interface Case {
  id: string
  title: string
  description: string
  icon: string
  tags: string[]
}

const cases: Case[] = [
  {
    id: 'use-fetch-basic',
    title: 'useFetch — базовый пример',
    description: 'Простейший способ загрузки данных. Автоматический SSR, кеширование и дедупликация запросов.',
    icon: '📡',
    tags: ['useFetch', 'SSR', 'базовый'],
  },
  {
    id: 'use-async-data',
    title: 'useAsyncData — продвинутый контроль',
    description: 'Больше контроля над ключами кеширования, трансформацией данных и условиями выполнения.',
    icon: '⚙️',
    tags: ['useAsyncData', 'SSR', 'кеширование'],
  },
  {
    id: 'comparison',
    title: 'useFetch vs useAsyncData',
    description: 'Сравнение двух подходов на одинаковых данных. Когда что использовать?',
    icon: '⚖️',
    tags: ['сравнение', 'best practices'],
  },
  {
    id: 'lazy-loading',
    title: 'Ленивая загрузка (Lazy)',
    description: 'useLazyFetch и useLazyAsyncData — загрузка после рендеринга страницы.',
    icon: '💤',
    tags: ['lazy', 'клиент', 'оптимизация'],
  },
  {
    id: 'refresh-data',
    title: 'Обновление данных (Refresh)',
    description: 'Как перезагружать данные по требованию и интервалу.',
    icon: '🔄',
    tags: ['refresh', 'polling', 'реактивность'],
  },
  {
    id: 'api-factory',
    title: '$fetch и API фабрика',
    description: 'Почему централизованный ApiService лучше прямых вызовов $fetch в компонентах.',
    icon: '🏭',
    tags: ['$fetch', 'архитектура', 'типизация'],
  },
  {
    id: 'error-handling',
    title: 'Обработка ошибок',
    description: 'Как обрабатывать ошибки загрузки: error state, retry, fallback UI.',
    icon: '🚨',
    tags: ['error', 'retry', 'UX'],
  },
  {
    id: 'seo-meta',
    title: 'SEO и мета-теги',
    description: 'useSeoMeta, useHead, Open Graph и Schema.org для лучшей индексации.',
    icon: '🔍',
    tags: ['SEO', 'useSeoMeta', 'useHead'],
  },
  {
    id: 'middleware',
    title: 'Middleware',
    description: 'Защита маршрутов, проверка авторизации и редиректы.',
    icon: '🛡️',
    tags: ['middleware', 'auth', 'routing'],
  },
  {
    id: 'server-api',
    title: 'Server API Routes',
    description: 'Создание бэкенд API прямо в Nuxt: GET, POST, параметры, cookies.',
    icon: '🔌',
    tags: ['server', 'API', 'backend'],
  },
  {
    id: 'pinia-ssr',
    title: 'Pinia + SSR',
    description: 'Как состояние Pinia гидратируется с сервера на клиент.',
    icon: '🍍',
    tags: ['Pinia', 'state', 'гидратация'],
  },
  {
    id: 'parallel-loading',
    title: 'Параллельная загрузка',
    description: 'Несколько useFetch одновременно и Promise.all для связанных данных.',
    icon: '⚡',
    tags: ['parallel', 'Promise.all', 'оптимизация'],
  },
]
</script>

<template>
  <div class="p-6 max-w-5xl mx-auto">
    <div class="mb-8">
      <h1 class="text-3xl font-bold mb-2">
        📚 Учебные кейсы
      </h1>
      <p class="text-gray-600">
        Практические примеры загрузки данных в Nuxt. Каждый кейс содержит рабочий код с пояснениями.
      </p>
    </div>

    <!-- Список кейсов -->
    <div class="grid gap-4 md:grid-cols-2">
      <NuxtLink
        v-for="caseItem in cases"
        :key="caseItem.id"
        :to="`/cases/${caseItem.id}`"
        class="block p-5 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-blue-300 transition-all group"
      >
        <div class="flex items-start gap-4">
          <span class="text-3xl">{{ caseItem.icon }}</span>
          <div class="flex-1">
            <h2 class="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
              {{ caseItem.title }}
            </h2>
            <p class="mt-1 text-sm text-gray-600">
              {{ caseItem.description }}
            </p>
            <div class="mt-3 flex flex-wrap gap-1">
              <span
                v-for="tag in caseItem.tags"
                :key="tag"
                class="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-full"
              >
                {{ tag }}
              </span>
            </div>
          </div>
          <span class="text-gray-400 group-hover:text-blue-500 transition-colors">
            →
          </span>
        </div>
      </NuxtLink>
    </div>

    <!-- Общая информация -->
    <div class="mt-10 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
      <h3 class="font-bold text-blue-900 mb-3">
        💡 Ключевые концепции
      </h3>
      <div class="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
        <div>
          <h4 class="font-semibold mb-1">
            SSR (Server-Side Rendering)
          </h4>
          <p class="text-blue-700">
            Данные загружаются на сервере и включаются в HTML. Улучшает SEO и время первой отрисовки.
          </p>
        </div>
        <div>
          <h4 class="font-semibold mb-1">
            Гидратация
          </h4>
          <p class="text-blue-700">
            Vue "оживляет" статический HTML, добавляя интерактивность без повторной загрузки данных.
          </p>
        </div>
        <div>
          <h4 class="font-semibold mb-1">
            Кеширование
          </h4>
          <p class="text-blue-700">
            Nuxt кеширует запросы по ключу. Повторные вызовы не делают лишних запросов.
          </p>
        </div>
        <div>
          <h4 class="font-semibold mb-1">
            Дедупликация
          </h4>
          <p class="text-blue-700">
            Одинаковые запросы объединяются в один, предотвращая дублирование.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
