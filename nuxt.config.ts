import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: [
    '@pinia/nuxt',
    '@nuxt/eslint',
    '@vueuse/nuxt',
    'dayjs-nuxt',
  ],

  // ============================================
  // SSR Configuration
  // ============================================
  // SSR включён по умолчанию в Nuxt. Явно указываем для наглядности.
  ssr: true,

  devtools: { enabled: true },

  // ============================================
  // SEO Configuration
  // ============================================
  app: {
    head: {
      // Базовые мета-теги для всего приложения
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      htmlAttrs: {
        lang: 'ru',
      },
      // Глобальный title (будет переопределяться на страницах)
      title: 'SSR Demo App',
      titleTemplate: '%s | OTUS Nuxt Course',
      meta: [
        { name: 'description', content: 'Учебный проект для демонстрации SSR в Nuxt' },
        { name: 'author', content: 'OTUS' },
        // Open Graph для социальных сетей
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'SSR Demo' },
        { property: 'og:locale', content: 'ru_RU' },
        // Twitter Cards
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },

  css: ['~/assets/css/main.css'],

  // Режим рендеринга для разных маршрутов
  routeRules: {
    // Главная страница - полный SSR (по умолчанию)
    '/': { ssr: true },

    // О технологиях - SSG (статическая генерация при сборке)
    '/about': { prerender: true },

    // Профиль - SSR (без кеширования, т.к. страница персональная)
    '/profile': { ssr: true },

    // Публичные страницы авторизации - можно рендерить на клиенте
    '/sign-in': { ssr: false },
    '/sign-up': { ssr: false },

    // Страницы постов - полный SSR (важно для SEO)
    '/posts/**': { ssr: true },

    // Страницы кейсов - полный SSR
    '/cases/**': { ssr: true },
  },
  compatibilityDate: '2025-07-15',

  vite: {
    plugins: [tailwindcss()],
  },

  eslint: {
    config: {
      stylistic: {
        braceStyle: '1tbs',
      },
    },
  },
})
