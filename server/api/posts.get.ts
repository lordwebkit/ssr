/**
 * Демо API для получения списка постов
 * Используется для демонстрации SSR с useFetch
 */
export default defineEventHandler(async () => {
  // Имитация задержки базы данных
  await new Promise(resolve => setTimeout(resolve, 100))

  const posts = [
    {
      id: 1,
      title: 'Что такое SSR в Nuxt?',
      excerpt: 'Server-Side Rendering позволяет рендерить страницы на сервере...',
      author: 'Иван Петров',
      createdAt: '2026-01-10',
    },
    {
      id: 2,
      title: 'Преимущества SSR для SEO',
      excerpt: 'Поисковые роботы лучше индексируют контент, отрендеренный на сервере...',
      author: 'Мария Сидорова',
      createdAt: '2026-01-09',
    },
    {
      id: 3,
      title: 'useFetch vs useAsyncData',
      excerpt: 'Разбираемся в отличиях двух основных composables для загрузки данных...',
      author: 'Алексей Козлов',
      createdAt: '2026-01-08',
    },
  ]

  return { posts }
})
