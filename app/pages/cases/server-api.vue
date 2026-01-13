<script setup lang="ts">
/**
 * Кейс: Server API Routes
 *
 * Демонстрация:
 * - Создание API эндпоинтов в /server/api/
 * - Файловая маршрутизация API
 * - Обработка GET, POST, параметров
 * - Прямой вызов при SSR
 */

useSeoMeta({
  title: 'Server API Routes',
  description: 'Как создавать API эндпоинты в Nuxt',
})

// Демо: вызов API
const { data: postsData } = await useFetch('/api/posts')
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
      🔌 Server API Routes
    </h1>
    <p class="text-gray-600 mb-6">
      Создание бэкенд API прямо в Nuxt проекте.
    </p>

    <!-- Структура файлов -->
    <div class="mb-8 p-5 bg-blue-50 rounded-xl border border-blue-200">
      <h2 class="font-bold text-blue-900 mb-4">
        📁 Файловая маршрутизация API
      </h2>
      <div class="grid md:grid-cols-2 gap-4 text-sm">
        <div class="bg-white p-3 rounded-lg border">
          <code class="text-blue-600">server/api/posts.get.ts</code>
          <p class="text-gray-600 mt-1">
            → GET /api/posts
          </p>
        </div>
        <div class="bg-white p-3 rounded-lg border">
          <code class="text-blue-600">server/api/posts.post.ts</code>
          <p class="text-gray-600 mt-1">
            → POST /api/posts
          </p>
        </div>
        <div class="bg-white p-3 rounded-lg border">
          <code class="text-blue-600">server/api/posts/[id].get.ts</code>
          <p class="text-gray-600 mt-1">
            → GET /api/posts/:id
          </p>
        </div>
        <div class="bg-white p-3 rounded-lg border">
          <code class="text-blue-600">server/api/auth/login.post.ts</code>
          <p class="text-gray-600 mt-1">
            → POST /api/auth/login
          </p>
        </div>
      </div>
    </div>

    <!-- Демо: данные из API -->
    <div class="mb-6 p-4 bg-green-50 rounded-lg border border-green-200">
      <h3 class="font-bold text-green-800 mb-2">
        ✅ Данные из /api/posts (SSR)
      </h3>
      <div
        v-if="postsData?.posts"
        class="text-sm text-green-700"
      >
        Загружено {{ postsData.posts.length }} постов:
        <ul class="mt-1 list-disc list-inside">
          <li
            v-for="post in postsData.posts.slice(0, 3)"
            :key="post.id"
          >
            {{ post.title }}
          </li>
        </ul>
      </div>
    </div>

    <!-- Примеры кода -->
    <div class="mb-8">
      <h2 class="text-xl font-bold mb-4">
        💻 Примеры API Routes
      </h2>

      <div class="space-y-4">
        <!-- GET -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-green-400 text-xs mb-2">
            GET /api/posts — server/api/posts.get.ts
          </div>
          <pre class="text-xs text-green-400"><code>export default defineEventHandler(() => {
  // Возвращаем данные напрямую
  return {
    posts: [
      { id: 1, title: 'Первый пост' },
      { id: 2, title: 'Второй пост' },
    ]
  }
})</code></pre>
        </div>

        <!-- Динамический маршрут -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-blue-400 text-xs mb-2">
            GET /api/posts/:id — server/api/posts/[id].get.ts
          </div>
          <pre class="text-xs text-green-400"><code>export default defineEventHandler((event) => {
  // Получаем параметр из URL
  const id = event.context.params?.id

  const post = posts.find(p => p.id === Number(id))

  if (!post) {
    throw createError({
      statusCode: 404,
      message: 'Post not found'
    })
  }

  return { post }
})</code></pre>
        </div>

        <!-- POST с body -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-purple-400 text-xs mb-2">
            POST /api/auth/login — server/api/auth/login.post.ts
          </div>
          <pre class="text-xs text-green-400"><code>export default defineEventHandler(async (event) => {
  // Читаем тело запроса
  const body = await readBody(event)
  const { email, password } = body

  // Валидация
  if (!email || !email.includes('@')) {
    throw createError({
      statusCode: 400,
      message: 'Invalid email'
    })
  }

  // Устанавливаем cookie
  setCookie(event, 'session', token, {
    httpOnly: true,
    maxAge: 60 * 60 * 24,  // 1 день
  })

  return { ok: true, user: { email } }
})</code></pre>
        </div>

        <!-- Query параметры -->
        <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
          <div class="text-amber-400 text-xs mb-2">
            Query параметры: /api/users?limit=10&page=1
          </div>
          <pre class="text-xs text-green-400"><code>export default defineEventHandler((event) => {
  const query = getQuery(event)

  const limit = Number(query.limit) || 10
  const page = Number(query.page) || 1

  return {
    users: users.slice((page - 1) * limit, page * limit),
    total: users.length,
  }
})</code></pre>
        </div>
      </div>
    </div>

    <!-- Полезные функции -->
    <div class="mb-8">
      <h2 class="text-xl font-bold mb-4">
        🛠️ Полезные функции H3
      </h2>

      <div class="grid md:grid-cols-2 gap-4 text-sm">
        <div class="p-3 bg-gray-50 rounded-lg border">
          <code class="text-purple-600 font-mono">getQuery(event)</code>
          <p class="text-gray-600 mt-1">
            Query параметры (?key=value)
          </p>
        </div>
        <div class="p-3 bg-gray-50 rounded-lg border">
          <code class="text-purple-600 font-mono">readBody(event)</code>
          <p class="text-gray-600 mt-1">
            Тело запроса (POST, PUT)
          </p>
        </div>
        <div class="p-3 bg-gray-50 rounded-lg border">
          <code class="text-purple-600 font-mono">getHeader(event, 'name')</code>
          <p class="text-gray-600 mt-1">
            Получить заголовок
          </p>
        </div>
        <div class="p-3 bg-gray-50 rounded-lg border">
          <code class="text-purple-600 font-mono">getCookie(event, 'name')</code>
          <p class="text-gray-600 mt-1">
            Прочитать cookie
          </p>
        </div>
        <div class="p-3 bg-gray-50 rounded-lg border">
          <code class="text-purple-600 font-mono">setCookie(event, ...)</code>
          <p class="text-gray-600 mt-1">
            Установить cookie
          </p>
        </div>
        <div class="p-3 bg-gray-50 rounded-lg border">
          <code class="text-purple-600 font-mono">createError({ ... })</code>
          <p class="text-gray-600 mt-1">
            Выбросить HTTP ошибку
          </p>
        </div>
      </div>
    </div>

    <!-- SSR преимущество -->
    <div class="p-4 bg-amber-50 rounded-lg border border-amber-200">
      <h3 class="font-bold text-amber-800 mb-2">
        ⚡ SSR преимущество
      </h3>
      <p class="text-sm text-amber-700">
        При SSR вызов <code class="bg-amber-100 px-1 rounded">useFetch('/api/posts')</code>
        НЕ делает HTTP-запрос! Nuxt вызывает функцию напрямую на сервере.
        Это экономит время и ресурсы.
      </p>
    </div>
  </div>
</template>
