<script setup lang="ts">
/**
 * Главная страница - демонстрация SSR и SEO в Nuxt
 *
 * Ключевые концепции:
 * 1. useFetch - загрузка данных на сервере
 * 2. useSeoMeta - SEO мета-теги
 * 3. useHead - управление head
 */

// ============================================
// SEO: Мета-теги для страницы
// ============================================
// useSeoMeta - удобный способ задать SEO мета-теги
useSeoMeta({
  title: 'Главная',
  description: 'Демонстрация Server-Side Rendering в Nuxt. Изучайте SSR, SEO и современные подходы к веб-разработке.',
  ogTitle: 'SSR Demo - Главная страница',
  ogDescription: 'Учебный проект OTUS для изучения Nuxt SSR',
  ogImage: 'https://picsum.photos/seed/nuxt/1200/630',
})

// useHead - для дополнительных настроек head
useHead({
  // Структурированные данные для Google (Schema.org)
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        'name': 'SSR Demo App',
        'description': 'Учебный проект для демонстрации SSR в Nuxt',
      }),
    },
  ],
})

// ============================================
// SSR: Загрузка данных с сервера
// ============================================
// useFetch автоматически:
// - Выполняется на сервере при SSR
// - Передаёт данные клиенту (гидратация)
// - НЕ делает повторный запрос на клиенте
interface Post {
  id: number
  title: string
  excerpt: string
  author: string
  createdAt: string
}

const { data, status, error } = await useFetch<{ posts: Post[] }>('/api/posts')

// ============================================
// Демонстрация SSR vs Client
// ============================================
// Это значение устанавливается ТОЛЬКО на клиенте после гидратации
const hydrationTime = ref<string | null>(null)
const isHydrated = ref(false)

onMounted(() => {
  // onMounted выполняется ТОЛЬКО на клиенте после гидратации
  hydrationTime.value = new Date().toLocaleTimeString()
  isHydrated.value = true
})
</script>

<template>
  <div class="p-6 max-w-4xl mx-auto">
    <!-- Информация о рендеринге -->
    <div class="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
      <h2 class="font-bold text-blue-800 mb-2">
        🔍 Демонстрация SSR
      </h2>

      <div class="text-sm space-y-2">
        <!-- Статус гидратации -->
        <div class="flex items-center gap-2">
          <span
            class="w-3 h-3 rounded-full"
            :class="isHydrated ? 'bg-green-500' : 'bg-yellow-500 animate-pulse'"
          />
          <span
            v-if="isHydrated"
            class="text-green-700"
          >
            ✅ Гидратация завершена в {{ hydrationTime }}
          </span>
          <span
            v-else
            class="text-yellow-700"
          >
            ⏳ Ожидание гидратации... (JavaScript отключён?)
          </span>
        </div>

        <!-- Данные загружены на сервере -->
        <div class="flex items-center gap-2 text-blue-700">
          <span class="w-3 h-3 rounded-full bg-blue-500" />
          <span>📦 Загружено {{ data?.posts?.length ?? 0 }} статей через SSR</span>
        </div>

        <!-- Пояснение -->
        <div class="mt-3 p-3 bg-white rounded border border-blue-200">
          <p class="text-blue-800 font-medium mb-1">
            Как проверить SSR?
          </p>
          <ol class="text-blue-600 text-xs space-y-1 list-decimal list-inside">
            <li>
              Нажмите <kbd class="px-1 bg-blue-100 rounded">Ctrl+U</kbd> — в HTML уже есть данные статей
            </li>
            <li>Отключите JS в DevTools → страница всё равно отобразится</li>
            <li>Откройте Network → первый запрос возвращает готовый HTML</li>
          </ol>
        </div>
      </div>
    </div>

    <!-- Заголовок -->
    <h1 class="text-3xl font-bold mb-6">
      📚 Статьи о Nuxt SSR
    </h1>

    <!-- Состояние загрузки -->
    <div
      v-if="status === 'pending'"
      class="text-center py-8"
    >
      <div class="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto" />
      <p class="mt-2 text-gray-600">
        Загрузка...
      </p>
    </div>

    <!-- Ошибка -->
    <div
      v-else-if="error"
      class="p-4 bg-red-50 text-red-700 rounded-lg"
    >
      Ошибка загрузки: {{ error.message }}
    </div>

    <!-- Список постов -->
    <div
      v-else-if="data?.posts"
      class="space-y-4"
    >
      <article
        v-for="post in data.posts"
        :key="post.id"
        class="p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow border"
      >
        <NuxtLink
          :to="`/posts/${post.id}`"
          class="block"
        >
          <h2 class="text-xl font-semibold text-gray-900 hover:text-blue-600">
            {{ post.title }}
          </h2>
          <p class="mt-2 text-gray-600">
            {{ post.excerpt }}
          </p>
          <div class="mt-3 text-sm text-gray-500 flex gap-4">
            <span>👤 {{ post.author }}</span>
            <span>📅 {{ post.createdAt }}</span>
          </div>
        </NuxtLink>
      </article>
    </div>

    <!-- SSR Explainer -->
    <div class="mt-8 p-4 bg-green-50 rounded-lg border border-green-200">
      <h3 class="font-bold text-green-800 mb-2">
        🚀 Что происходит при SSR?
      </h3>
      <ol class="text-sm text-green-700 space-y-1 list-decimal list-inside">
        <li>Браузер запрашивает страницу</li>
        <li>Nuxt сервер выполняет <code class="bg-green-100 px-1 rounded">useFetch('/api/posts')</code></li>
        <li>API возвращает данные</li>
        <li>Vue рендерит компонент в HTML строку</li>
        <li>Готовый HTML отправляется в браузер</li>
        <li>Vue "гидратирует" страницу (добавляет интерактивность)</li>
      </ol>
    </div>
  </div>
</template>
