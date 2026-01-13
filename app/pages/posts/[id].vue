<script setup lang="ts">
/**
 * Страница поста - демонстрация динамического SEO
 *
 * Ключевые концепции:
 * 1. useRoute - получение параметров маршрута
 * 2. useAsyncData - альтернатива useFetch
 * 3. Динамические мета-теги на основе данных
 */

const route = useRoute()
const postId = route.params.id

// ============================================
// SSR: useAsyncData - более гибкий подход
// ============================================
// useAsyncData позволяет использовать любую async функцию
// Полезно когда нужна дополнительная логика
interface Post {
  id: number
  title: string
  content: string
  author: string
  createdAt: string
  image: string
}

const { data, status, error } = await useAsyncData(
  `post-${postId}`, // уникальный ключ для кеширования
  () => $fetch<{ post: Post }>(`/api/posts/${postId}`),
  {
    // Опции useAsyncData
    // watch: [postId], // перезагружать при изменении ID
    // lazy: false, // ждать данные перед рендером (по умолчанию)
    // server: true, // выполнять на сервере (по умолчанию)
  },
)

// ============================================
// SEO: Динамические мета-теги
// ============================================
// Мета-теги зависят от данных поста
// Важно: они рендерятся на сервере!
useSeoMeta({
  title: () => data.value?.post.title ?? 'Загрузка...',
  description: () => data.value?.post.content.slice(0, 160) ?? '',
  ogTitle: () => data.value?.post.title ?? '',
  ogDescription: () => data.value?.post.content.slice(0, 160) ?? '',
  ogImage: () => data.value?.post.image ?? '',
  ogType: 'article',
  articleAuthor: () => data.value?.post.author ? [data.value.post.author] : undefined,
  articlePublishedTime: () => data.value?.post.createdAt ?? '',
})

// Структурированные данные для статьи
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: () => data.value?.post
        ? JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            'headline': data.value.post.title,
            'author': {
              '@type': 'Person',
              'name': data.value.post.author,
            },
            'datePublished': data.value.post.createdAt,
            'image': data.value.post.image,
          })
        : '',
    },
  ],
})
</script>

<template>
  <div class="p-6 max-w-3xl mx-auto">
    <!-- Навигация -->
    <NuxtLink
      to="/"
      class="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
    >
      ← Назад к списку
    </NuxtLink>

    <!-- Загрузка -->
    <div
      v-if="status === 'pending'"
      class="text-center py-12"
    >
      <div class="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto" />
    </div>

    <!-- Ошибка -->
    <div
      v-else-if="error"
      class="p-6 bg-red-50 text-red-700 rounded-lg"
    >
      <h2 class="text-xl font-bold mb-2">
        Ошибка
      </h2>
      <p>{{ error.message }}</p>
    </div>

    <!-- Контент поста -->
    <article
      v-else-if="data?.post"
      class="bg-white rounded-lg shadow-lg overflow-hidden"
    >
      <img
        :src="data.post.image"
        :alt="data.post.title"
        class="w-full h-64 object-cover"
      >

      <div class="p-6">
        <h1 class="text-3xl font-bold text-gray-900 mb-4">
          {{ data.post.title }}
        </h1>

        <div class="flex gap-4 text-sm text-gray-500 mb-6">
          <span>👤 {{ data.post.author }}</span>
          <span>📅 {{ data.post.createdAt }}</span>
        </div>

        <div class="prose max-w-none text-gray-700 whitespace-pre-line">
          {{ data.post.content }}
        </div>
      </div>
    </article>

    <!-- SEO Explainer -->
    <div class="mt-8 p-4 bg-purple-50 rounded-lg border border-purple-200">
      <h3 class="font-bold text-purple-800 mb-2">
        🔎 Динамический SEO
      </h3>
      <p class="text-sm text-purple-700 mb-2">
        Мета-теги этой страницы генерируются на сервере на основе данных поста:
      </p>
      <ul class="text-sm text-purple-600 space-y-1">
        <li>
          <code class="bg-purple-100 px-1 rounded">title</code>: {{ data?.post.title }}
        </li>
        <li>
          <code class="bg-purple-100 px-1 rounded">og:image</code>: {{ data?.post.image }}
        </li>
        <li>
          <code class="bg-purple-100 px-1 rounded">article:author</code>: {{ data?.post.author }}
        </li>
      </ul>
      <p class="mt-2 text-xs text-purple-600">
        💡 Используйте "View Page Source" чтобы увидеть мета-теги в HTML!
      </p>
    </div>
  </div>
</template>
