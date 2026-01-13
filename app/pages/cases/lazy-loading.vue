<script setup lang="ts">
/**
 * Кейс: Ленивая загрузка (Lazy Loading)
 *
 * useLazyFetch и useLazyAsyncData НЕ блокируют рендеринг.
 * Страница отображается сразу, данные подгружаются потом.
 */

useSeoMeta({
  title: 'Ленивая загрузка (Lazy)',
  description: 'useLazyFetch и useLazyAsyncData — загрузка без блокировки рендеринга',
})

interface User {
  id: number
  name: string
  email: string
  role: string
}

interface UsersResponse {
  users: User[]
  total: number
  fetchedAt: string
  delay: number
}

// Время рендеринга страницы
const pageRenderedAt = new Date().toLocaleTimeString()

// ============================================
// useLazyFetch — НЕ блокирует рендеринг!
// ============================================
// Страница отобразится сразу, данные придут позже
const { data, status, refresh } = useLazyFetch<UsersResponse>('/api/cases/users', {
  query: { limit: 5 },
})

// Время загрузки данных
const dataLoadedAt = ref<string | null>(null)

watch(data, (newData) => {
  if (newData) {
    dataLoadedAt.value = new Date().toLocaleTimeString()
  }
})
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
      💤 Ленивая загрузка (Lazy)
    </h1>
    <p class="text-gray-600 mb-6">
      Страница рендерится мгновенно, данные подгружаются асинхронно.
    </p>

    <!-- Код примера -->
    <div class="mb-6 p-4 bg-gray-900 rounded-lg overflow-x-auto">
      <pre class="text-sm text-green-400"><code>// useLazyFetch — без await!
// Страница НЕ ждёт загрузки данных
const { data, status } = useLazyFetch('/api/cases/users')

// Эквивалентно:
const { data } = useFetch('/api/cases/users', { lazy: true })</code></pre>
    </div>

    <!-- Временные метки -->
    <div class="mb-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
      <h3 class="font-bold text-amber-800 mb-3">
        ⏱️ Временные метки
      </h3>
      <div class="grid md:grid-cols-2 gap-4 text-sm">
        <div class="p-3 bg-white rounded border">
          <div class="text-amber-600 font-medium">
            Страница отрендерена
          </div>
          <div class="text-xl font-mono">
            {{ pageRenderedAt }}
          </div>
        </div>
        <div class="p-3 bg-white rounded border">
          <div class="text-amber-600 font-medium">
            Данные загружены
          </div>
          <div class="text-xl font-mono">
            {{ dataLoadedAt ?? '⏳ Загрузка...' }}
          </div>
        </div>
      </div>
      <p class="mt-3 text-sm text-amber-700">
        💡 Обратите внимание: страница появилась ДО загрузки данных!
      </p>
    </div>

    <!-- Статус -->
    <div class="mb-6 flex items-center gap-4">
      <span class="font-medium">Статус:</span>
      <span
        class="px-3 py-1 rounded-full text-sm font-medium"
        :class="{
          'bg-yellow-100 text-yellow-800': status === 'pending',
          'bg-green-100 text-green-800': status === 'success',
          'bg-red-100 text-red-800': status === 'error',
        }"
      >
        {{ status }}
      </span>
      <button
        class="px-4 py-1 bg-amber-500 text-white rounded-lg hover:bg-amber-600 text-sm"
        :disabled="status === 'pending'"
        @click="refresh()"
      >
        🔄 Обновить
      </button>
    </div>

    <!-- Скелетон / Данные -->
    <div class="bg-white rounded-lg shadow border">
      <div class="px-4 py-3 border-b bg-gray-50">
        <h3 class="font-semibold">
          Пользователи
          <span
            v-if="data"
            class="text-gray-500 font-normal"
          >({{ data.users.length }})</span>
        </h3>
      </div>

      <!-- Скелетон при загрузке -->
      <div
        v-if="status === 'pending'"
        class="divide-y"
      >
        <div
          v-for="i in 5"
          :key="i"
          class="px-4 py-3 flex items-center gap-4 animate-pulse"
        >
          <div class="w-10 h-10 bg-gray-200 rounded-full" />
          <div class="flex-1 space-y-2">
            <div class="h-4 bg-gray-200 rounded w-1/3" />
            <div class="h-3 bg-gray-100 rounded w-1/2" />
          </div>
          <div class="h-6 w-16 bg-gray-200 rounded-full" />
        </div>
      </div>

      <!-- Данные -->
      <ul
        v-else-if="data?.users"
        class="divide-y"
      >
        <li
          v-for="user in data.users"
          :key="user.id"
          class="px-4 py-3 flex items-center gap-4"
        >
          <div class="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 font-bold">
            {{ user.name.charAt(0) }}
          </div>
          <div class="flex-1">
            <div class="font-medium">
              {{ user.name }}
            </div>
            <div class="text-sm text-gray-500">
              {{ user.email }}
            </div>
          </div>
          <span class="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
            {{ user.role }}
          </span>
        </li>
      </ul>
    </div>

    <!-- Когда использовать -->
    <div class="mt-8 p-4 bg-green-50 rounded-lg border border-green-200">
      <h3 class="font-bold text-green-800 mb-2">
        ✅ Когда использовать Lazy Loading?
      </h3>
      <ul class="text-sm text-green-700 space-y-1 list-disc list-inside">
        <li>Данные не критичны для первой отрисовки</li>
        <li>Важна скорость появления страницы</li>
        <li>Данные загружаются долго</li>
        <li>SEO не требует этих данных в HTML</li>
      </ul>
    </div>

    <!-- Предупреждение -->
    <div class="mt-4 p-4 bg-red-50 rounded-lg border border-red-200">
      <h3 class="font-bold text-red-800 mb-2">
        ⚠️ Осторожно!
      </h3>
      <p class="text-sm text-red-700">
        Lazy-загруженные данные <strong>не включаются в SSR HTML</strong>.
        Поисковые роботы их не увидят. Используйте обычный useFetch для SEO-критичного контента.
      </p>
    </div>
  </div>
</template>
