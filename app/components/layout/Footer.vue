<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="bg-gray-800 text-gray-300 mt-auto">
    <div class="max-w-6xl mx-auto px-4 py-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- О проекте -->
        <div>
          <h3 class="text-white font-semibold mb-3 flex items-center gap-2">
            <span class="text-xl">⚡</span> SSR Demo
          </h3>
          <p class="text-sm text-gray-400">
            Учебный проект для курса OTUS.
            Демонстрация Server-Side Rendering и SEO в Nuxt.
          </p>
        </div>

        <!-- Ссылки -->
        <div>
          <h4 class="text-white font-semibold mb-3">
            Навигация
          </h4>
          <ul class="space-y-2 text-sm">
            <li>
              <NuxtLink
                to="/"
                class="hover:text-white transition-colors"
              >
                🏠 Главная
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/posts/1"
                class="hover:text-white transition-colors"
              >
                📄 Что такое SSR?
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/posts/2"
                class="hover:text-white transition-colors"
              >
                🔍 SSR и SEO
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/posts/3"
                class="hover:text-white transition-colors"
              >
                📡 useFetch vs useAsyncData
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Технологии -->
        <div>
          <h4 class="text-white font-semibold mb-3">
            Технологии
          </h4>
          <div class="flex flex-wrap gap-2 mb-3">
            <span class="px-2 py-1 bg-gray-700 rounded text-xs">Nuxt 4</span>
            <span class="px-2 py-1 bg-gray-700 rounded text-xs">Vue 3</span>
            <span class="px-2 py-1 bg-gray-700 rounded text-xs">Pinia</span>
            <span class="px-2 py-1 bg-gray-700 rounded text-xs">Tailwind CSS</span>
            <span class="px-2 py-1 bg-gray-700 rounded text-xs">TypeScript</span>
          </div>
          <NuxtLink
            to="/about"
            class="text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            Подробнее о технологиях →
          </NuxtLink>
        </div>
      </div>

      <!-- Копирайт -->
      <div class="mt-8 pt-6 border-t border-gray-700 text-center text-sm text-gray-500">
        <p>© {{ currentYear }} OTUS. Учебный проект.</p>
        <p class="mt-1 text-xs">
          Создано для демонстрации SSR в Nuxt
        </p>
      </div>
    </div>
  </footer>
</template>
