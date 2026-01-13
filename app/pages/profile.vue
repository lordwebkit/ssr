<script setup lang="ts">
/**
 * Страница профиля - демонстрация SSR с авторизацией
 *
 * Эта страница защищена middleware auth.global.ts
 * и использует данные пользователя из store
 */

const signInStore = useSignInStore()

// SEO для профиля (не индексируем личные страницы)
useSeoMeta({
  title: 'Мой профиль',
  robots: 'noindex, nofollow', // Не индексировать личные страницы
})

// Форматирование даты с помощью dayjs (подключен через модуль)
const { $dayjs } = useNuxtApp()
const currentDate = $dayjs().format('DD MMMM YYYY, HH:mm')
</script>

<template>
  <div class="p-6 max-w-2xl mx-auto">
    <h1 class="text-3xl font-bold mb-6">
      👤 Профиль пользователя
    </h1>

    <!-- Карточка профиля -->
    <div class="bg-white rounded-lg shadow-lg p-6">
      <div class="flex items-center gap-4 mb-6">
        <div class="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
          {{ signInStore.user?.email?.charAt(0).toUpperCase() }}
        </div>
        <div>
          <h2 class="text-xl font-semibold text-gray-900">
            {{ signInStore.user?.email }}
          </h2>
          <p class="text-gray-500 text-sm">
            Авторизован
          </p>
        </div>
      </div>

      <div class="border-t pt-4 space-y-3">
        <div class="flex justify-between">
          <span class="text-gray-600">Email:</span>
          <span class="font-medium">{{ signInStore.user?.email }}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-gray-600">Текущая дата:</span>
          <span class="font-medium">{{ currentDate }}</span>
        </div>
      </div>
    </div>

    <!-- SSR Info -->
    <div class="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
      <h3 class="font-bold text-amber-800 mb-2">
        ⚡ SSR + Авторизация
      </h3>
      <p class="text-sm text-amber-700">
        Эта страница рендерится на сервере. Middleware проверяет cookie
        <code class="bg-amber-100 px-1 rounded">demo_session</code>
        и перенаправляет неавторизованных на /sign-in.
      </p>
      <p class="text-sm text-amber-700 mt-2">
        В <code class="bg-amber-100 px-1 rounded">nuxt.config.ts</code> для этой страницы
        настроено <code class="bg-amber-100 px-1 rounded">swr: 3600</code> — кеширование на 1 час.
      </p>
    </div>

    <!-- Навигация -->
    <div class="mt-6">
      <NuxtLink
        to="/"
        class="text-blue-600 hover:text-blue-800"
      >
        ← На главную
      </NuxtLink>
    </div>
  </div>
</template>
