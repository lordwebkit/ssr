<script setup lang="ts">
/**
 * Корневой компонент приложения
 *
 * Здесь можно задать глобальные настройки SEO,
 * которые будут применяться ко всем страницам
 */

// Глобальные SEO настройки (дополнение к nuxt.config.ts)
useHead({
  // Можно добавить глобальные скрипты, стили и т.д.
  bodyAttrs: {
    class: 'bg-gray-100 min-h-screen',
  },
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
