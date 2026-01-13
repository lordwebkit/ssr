<script setup lang="ts">
/**
 * Страница списка постов - демонстрация SSR
 */

useSeoMeta({
  title: 'Все статьи',
  description: 'Список статей о Nuxt SSR, SEO и современной веб-разработке',
  ogTitle: 'Статьи о Nuxt SSR',
  ogDescription: 'Изучайте Server-Side Rendering и SEO в Nuxt',
})

interface Post {
  id: number
  title: string
  excerpt: string
  author: string
  createdAt: string
}

const { data, status, error } = await useFetch<{ posts: Post[] }>('/api/posts')
</script>

<template>
  <div class="p-6 max-w-4xl mx-auto">
    <h1 class="text-3xl font-bold mb-6">
      📚 Все статьи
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
      class="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
    >
      <article
        v-for="post in data.posts"
        :key="post.id"
        class="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border overflow-hidden"
      >
        <img
          :src="`https://picsum.photos/seed/post${post.id}/400/200`"
          :alt="post.title"
          class="w-full h-40 object-cover"
        >
        <div class="p-4">
          <NuxtLink :to="`/posts/${post.id}`">
            <h2 class="text-lg font-semibold text-gray-900 hover:text-blue-600 line-clamp-2">
              {{ post.title }}
            </h2>
          </NuxtLink>
          <p class="mt-2 text-sm text-gray-600 line-clamp-2">
            {{ post.excerpt }}
          </p>
          <div class="mt-3 text-xs text-gray-500 flex justify-between">
            <span>👤 {{ post.author }}</span>
            <span>📅 {{ post.createdAt }}</span>
          </div>
        </div>
      </article>
    </div>

    <!-- Пустой список -->
    <div
      v-else
      class="text-center py-12 text-gray-500"
    >
      Статьи не найдены
    </div>
  </div>
</template>
