/**
 * Демо API для получения одного поста по ID
 * Используется для демонстрации динамического SEO
 */
export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))

  // Имитация задержки базы данных
  await new Promise(resolve => setTimeout(resolve, 50))

  const posts: Record<number, {
    id: number
    title: string
    content: string
    author: string
    createdAt: string
    image: string
  }> = {
    1: {
      id: 1,
      title: 'Что такое SSR в Nuxt?',
      content: `
        Server-Side Rendering (SSR) — это технология, при которой HTML-страница
        генерируется на сервере, а не в браузере пользователя.

        ## Как это работает в Nuxt?

        1. Пользователь запрашивает страницу
        2. Сервер выполняет Vue-компоненты
        3. Генерируется готовый HTML
        4. HTML отправляется клиенту
        5. Vue "гидратирует" страницу, делая её интерактивной

        ## Преимущества SSR

        - Быстрая первая отрисовка (FCP)
        - Лучшая индексация поисковиками
        - Работает без JavaScript на клиенте
      `,
      author: 'Иван Петров',
      createdAt: '2026-01-10',
      image: 'https://picsum.photos/seed/ssr/800/400',
    },
    2: {
      id: 2,
      title: 'Преимущества SSR для SEO',
      content: `
        Поисковые роботы исторически плохо обрабатывали JavaScript.
        SSR решает эту проблему, отдавая готовый HTML.

        ## Почему это важно?

        - Googlebot видит полный контент сразу
        - Мета-теги доступны без выполнения JS
        - Быстрее попадаете в индекс
        - Лучшие позиции в выдаче

        ## Nuxt автоматически оптимизирует SEO

        Используйте useHead() и useSeoMeta() для управления мета-тегами.
      `,
      author: 'Мария Сидорова',
      createdAt: '2026-01-09',
      image: 'https://picsum.photos/seed/seo/800/400',
    },
    3: {
      id: 3,
      title: 'useFetch vs useAsyncData',
      content: `
        Nuxt предоставляет два composable для загрузки данных: useFetch и useAsyncData.

        ## useFetch

        - Обёртка над useAsyncData + $fetch
        - Удобен для API-запросов
        - Автоматически дедуплицирует запросы

        ## useAsyncData

        - Более низкоуровневый
        - Для любых асинхронных операций
        - Полный контроль над процессом

        ## Что выбрать?

        Используйте useFetch для API, useAsyncData для сложных сценариев.
      `,
      author: 'Алексей Козлов',
      createdAt: '2026-01-08',
      image: 'https://picsum.photos/seed/fetch/800/400',
    },
  }

  const post = posts[id]

  if (!post) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Post not found',
    })
  }

  return { post }
})
