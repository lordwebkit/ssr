<script setup lang="ts">
/**
 * Кейс: SEO и мета-теги
 *
 * Демонстрация:
 * - useSeoMeta — удобный способ задать SEO теги
 * - useHead — полный контроль над <head>
 * - Динамические мета-теги на основе данных
 * - Open Graph и Twitter Cards
 */

// Демо-данные для динамических мета-тегов
const pageTitle = ref('SEO и мета-теги')
const pageDescription = ref('Как настроить SEO в Nuxt с помощью useSeoMeta и useHead')

// ============================================
// useSeoMeta — простой способ задать SEO
// ============================================
// Автоматически обновляется при изменении реактивных данных
useSeoMeta({
  title: () => pageTitle.value,
  description: () => pageDescription.value,
  ogTitle: () => pageTitle.value,
  ogDescription: () => pageDescription.value,
  ogImage: 'https://picsum.photos/seed/seo/1200/630',
  ogType: 'article',
  twitterCard: 'summary_large_image',
})

// ============================================
// useHead — полный контроль над <head>
// ============================================
useHead({
  // Структурированные данные Schema.org
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        'headline': pageTitle.value,
        'description': pageDescription.value,
        'author': {
          '@type': 'Person',
          'name': 'OTUS',
        },
      }),
    },
  ],
  // Дополнительные мета-теги
  meta: [
    { name: 'author', content: 'OTUS' },
  ],
})

// Пресеты для демонстрации
const presets = [
  {
    title: 'Главная страница',
    description: 'Добро пожаловать на наш сайт! Лучший контент для вас.',
  },
  {
    title: 'Статья о Vue.js',
    description: 'Полное руководство по Vue.js 3 с примерами кода и best practices.',
  },
  {
    title: 'Контакты',
    description: 'Свяжитесь с нами: email, телефон, адрес офиса.',
  },
]

const applyPreset = (preset: typeof presets[0]) => {
  pageTitle.value = preset.title
  pageDescription.value = preset.description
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
      🔍 SEO и мета-теги
    </h1>
    <p class="text-gray-600 mb-6">
      Как настроить SEO для лучшей индексации поисковиками.
    </p>

    <!-- Текущие мета-теги -->
    <div class="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
      <h3 class="font-bold text-green-800 mb-2">
        📋 Текущие мета-теги этой страницы
      </h3>
      <div class="text-sm text-green-700 space-y-1">
        <p><strong>title:</strong> {{ pageTitle }}</p>
        <p><strong>description:</strong> {{ pageDescription }}</p>
        <p><strong>og:image:</strong> https://picsum.photos/seed/seo/1200/630</p>
      </div>
      <p class="mt-2 text-xs text-green-600">
        💡 Откройте View Page Source (Ctrl+U) чтобы увидеть теги в HTML!
      </p>
    </div>

    <!-- Интерактивный редактор -->
    <div class="mb-8 p-5 bg-blue-50 rounded-xl border border-blue-200">
      <h2 class="font-bold text-blue-900 mb-4">
        ✏️ Попробуйте изменить мета-теги
      </h2>

      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-blue-800 mb-1">Title</label>
          <input
            v-model="pageTitle"
            type="text"
            class="w-full px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
        </div>
        <div>
          <label class="block text-sm font-medium text-blue-800 mb-1">Description</label>
          <textarea
            v-model="pageDescription"
            rows="2"
            class="w-full px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div class="mt-4 flex flex-wrap gap-2">
        <span class="text-sm text-blue-700">Пресеты:</span>
        <button
          v-for="preset in presets"
          :key="preset.title"
          class="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          @click="applyPreset(preset)"
        >
          {{ preset.title }}
        </button>
      </div>
    </div>

    <!-- Код примеров -->
    <div class="mb-8">
      <h2 class="text-xl font-bold mb-4">
        📝 Примеры кода
      </h2>

      <div class="grid md:grid-cols-2 gap-4">
        <!-- useSeoMeta -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-green-400 text-xs mb-2">
            useSeoMeta — простой способ
          </div>
          <pre class="text-xs text-green-400"><code>useSeoMeta({
  title: 'Моя страница',
  description: 'Описание страницы',
  ogTitle: 'Заголовок для соцсетей',
  ogDescription: 'Описание для соцсетей',
  ogImage: '/og-image.jpg',
  twitterCard: 'summary_large_image',
})</code></pre>
        </div>

        <!-- Динамические теги -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-purple-400 text-xs mb-2">
            Динамические теги (геттеры)
          </div>
          <pre class="text-xs text-green-400"><code>const title = ref('Загрузка...')

useSeoMeta({
  // Геттер — обновляется реактивно!
  title: () => title.value,
  description: () => `Статья: ${title.value}`,
})</code></pre>
        </div>

        <!-- useHead -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-blue-400 text-xs mb-2">
            useHead — полный контроль
          </div>
          <pre class="text-xs text-green-400"><code>useHead({
  title: 'Моя страница',
  meta: [
    { name: 'robots', content: 'noindex' },
    { property: 'og:locale', content: 'ru_RU' },
  ],
  link: [
    { rel: 'canonical', href: 'https://...' },
  ],
})</code></pre>
        </div>

        <!-- Schema.org -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-amber-400 text-xs mb-2">
            Schema.org структурированные данные
          </div>
          <pre class="text-xs text-green-400"><code>useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      'headline': 'Заголовок',
    }),
  }],
})</code></pre>
        </div>
      </div>
    </div>

    <!-- nuxt.config.ts -->
    <div class="mb-8 p-5 bg-amber-50 rounded-xl border border-amber-200">
      <h2 class="font-bold text-amber-900 mb-3">
        ⚙️ Глобальные SEO настройки (nuxt.config.ts)
      </h2>
      <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
        <pre class="text-xs text-green-400"><code>// nuxt.config.ts
export default defineNuxtConfig({
  app: {
    head: {
      title: 'Default Title',
      titleTemplate: '%s | My Site',  // "Page | My Site"
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Default description' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico' },
      ],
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
          <li>Title: 50-60 символов</li>
          <li>Description: 150-160 символов</li>
          <li>Уникальные теги для каждой страницы</li>
          <li>OG Image: 1200x630 пикселей</li>
        </ul>
      </div>
      <div class="p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 class="font-bold text-blue-800 mb-2">
          🔗 Open Graph теги
        </h3>
        <ul class="text-sm text-blue-700 space-y-1 list-disc list-inside">
          <li>og:title — заголовок в соцсетях</li>
          <li>og:description — описание</li>
          <li>og:image — картинка превью</li>
          <li>og:url — канонический URL</li>
        </ul>
      </div>
    </div>
  </div>
</template>
