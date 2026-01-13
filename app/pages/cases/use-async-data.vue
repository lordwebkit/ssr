<script setup lang="ts">
/**
 * Кейс: useAsyncData — продвинутый контроль
 *
 * useAsyncData даёт больше контроля:
 * - Уникальный ключ кеширования
 * - Трансформация данных
 * - Условное выполнение
 * - Работа с любым источником данных (не только HTTP)
 */

useSeoMeta({
  title: 'useAsyncData — продвинутый контроль',
  description: 'Демонстрация useAsyncData с трансформацией данных и контролем кеша',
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

// Параметр для демонстрации watch
const selectedRole = ref<string | null>(null)

// ============================================
// useAsyncData — с ключом и трансформацией
// ============================================
const { data, status, error, refresh } = await useAsyncData(
  // Уникальный ключ для кеширования
  // Меняется при изменении selectedRole
  `users-by-role-${selectedRole.value}`,

  // Функция получения данных
  async () => {
    const response = await $fetch<UsersResponse>('/api/cases/users', {
      query: { limit: 7 },
    })
    return response
  },

  // Опции
  {
    // Трансформация данных перед сохранением
    transform: (response) => {
      let users = response.users

      // Фильтрация по роли (если выбрана)
      if (selectedRole.value) {
        users = users.filter(u => u.role === selectedRole.value)
      }

      return {
        users,
        total: response.total,
        filtered: users.length,
        fetchedAt: response.fetchedAt,
        delay: response.delay,
      }
    },

    // Следить за изменениями и перезагружать
    watch: [selectedRole],
  },
)

// Доступные роли для фильтра
const roles = [
  { value: null, label: 'Все' },
  { value: 'admin', label: 'Админы' },
  { value: 'moderator', label: 'Модераторы' },
  { value: 'user', label: 'Пользователи' },
]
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
      ⚙️ useAsyncData — продвинутый контроль
    </h1>
    <p class="text-gray-600 mb-6">
      Полный контроль над ключами, трансформацией и условиями выполнения.
    </p>

    <!-- Код примера -->
    <div class="mb-6 p-4 bg-gray-900 rounded-lg overflow-x-auto">
      <pre class="text-sm text-green-400"><code>const { data, status, refresh } = await useAsyncData(
  `users-by-role-${selectedRole.value}`,  // Уникальный ключ
  () => $fetch('/api/cases/users'),        // Функция загрузки
  {
    transform: (res) => ({                 // Трансформация
      users: res.users.filter(...),
    }),
    watch: [selectedRole],                 // Реактивность
  }
)</code></pre>
    </div>

    <!-- Фильтр по роли -->
    <div class="mb-6 p-4 bg-purple-50 rounded-lg border border-purple-200">
      <h3 class="font-bold text-purple-800 mb-3">
        🎯 Фильтр (watch + transform)
      </h3>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="role in roles"
          :key="role.value ?? 'all'"
          class="px-4 py-2 rounded-lg font-medium transition-colors"
          :class="selectedRole === role.value
            ? 'bg-purple-600 text-white'
            : 'bg-white text-purple-700 border border-purple-300 hover:bg-purple-50'"
          @click="selectedRole = role.value"
        >
          {{ role.label }}
        </button>
      </div>
      <p class="mt-3 text-sm text-purple-700">
        При смене фильтра: <code class="bg-purple-100 px-1 rounded">watch</code> триггерит перезагрузку,
        <code class="bg-purple-100 px-1 rounded">transform</code> фильтрует данные.
      </p>
    </div>

    <!-- Информация -->
    <div class="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
      <h3 class="font-bold text-blue-800 mb-2">
        🔍 Информация о запросе
      </h3>
      <ul class="text-sm text-blue-700 space-y-1">
        <li>
          <strong>Ключ кеша:</strong>
          <code class="ml-2 bg-blue-100 px-2 py-0.5 rounded text-xs">
            users-by-role-{{ selectedRole ?? 'null' }}
          </code>
        </li>
        <li>
          <strong>Статус:</strong>
          <span
            class="ml-2 px-2 py-0.5 rounded text-xs font-medium"
            :class="{
              'bg-yellow-100 text-yellow-800': status === 'pending',
              'bg-green-100 text-green-800': status === 'success',
              'bg-red-100 text-red-800': status === 'error',
            }"
          >
            {{ status }}
          </span>
        </li>
        <li v-if="data">
          <strong>Отфильтровано:</strong> {{ data.filtered }} из {{ data.total }}
        </li>
        <li v-if="data?.delay">
          <strong>Задержка API:</strong> {{ data.delay }}ms
        </li>
      </ul>
    </div>

    <!-- Кнопка обновления -->
    <button
      class="mb-6 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
      :disabled="status === 'pending'"
      @click="refresh()"
    >
      <span
        v-if="status === 'pending'"
        class="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"
      />
      🔄 Принудительно обновить
    </button>

    <!-- Ошибка -->
    <div
      v-if="error"
      class="mb-6 p-4 bg-red-50 text-red-700 rounded-lg"
    >
      Ошибка: {{ error.message }}
    </div>

    <!-- Данные -->
    <div
      v-if="data?.users"
      class="bg-white rounded-lg shadow border"
    >
      <div class="px-4 py-3 border-b bg-gray-50">
        <h3 class="font-semibold">
          Пользователи ({{ data.filtered }})
        </h3>
      </div>
      <ul
        v-if="data.users.length"
        class="divide-y"
      >
        <li
          v-for="user in data.users"
          :key="user.id"
          class="px-4 py-3 flex items-center gap-4"
        >
          <div class="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold">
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
          <span
            class="px-2 py-1 text-xs rounded-full"
            :class="{
              'bg-purple-100 text-purple-700': user.role === 'admin',
              'bg-blue-100 text-blue-700': user.role === 'moderator',
              'bg-gray-100 text-gray-700': user.role === 'user',
            }"
          >
            {{ user.role }}
          </span>
        </li>
      </ul>
      <div
        v-else
        class="p-8 text-center text-gray-500"
      >
        Нет пользователей с выбранной ролью
      </div>
    </div>

    <!-- Пояснение -->
    <div class="mt-8 p-4 bg-amber-50 rounded-lg border border-amber-200">
      <h3 class="font-bold text-amber-800 mb-2">
        💡 Когда использовать useAsyncData?
      </h3>
      <ul class="text-sm text-amber-700 space-y-1 list-disc list-inside">
        <li>Нужен уникальный ключ кеширования (например, с параметрами)</li>
        <li>Требуется трансформация данных перед использованием</li>
        <li>Загрузка не из HTTP (localStorage, IndexedDB, SDK)</li>
        <li>Сложная логика с несколькими источниками</li>
      </ul>
    </div>
  </div>
</template>
