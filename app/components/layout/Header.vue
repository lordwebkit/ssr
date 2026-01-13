<script setup lang="ts">
const signInStore = useSignInStore()
const route = useRoute()

const handleLogout = async () => {
  await signInStore.logout()
  navigateTo('/')
}

// Навигация
const navLinks = [
  { path: '/', label: 'Главная', icon: '🏠' },
  { path: '/posts', label: 'Статьи', icon: '📚' },
  { path: '/cases', label: 'Кейсы', icon: '🧪' },
  { path: '/about', label: 'Технологии', icon: '🛠️' },
]
</script>

<template>
  <header class="bg-white shadow-sm border-b border-gray-200">
    <div class="max-w-6xl mx-auto px-4">
      <div class="flex items-center justify-between h-14">
        <!-- Логотип -->
        <NuxtLink
          to="/"
          class="flex items-center gap-2 font-bold text-lg text-gray-900 hover:text-blue-600"
        >
          <span class="text-2xl">⚡</span>
          <span>SSR Demo</span>
        </NuxtLink>

        <!-- Навигация -->
        <nav class="flex items-center gap-1">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="route.path === link.path || (link.path !== '/' && route.path.startsWith(link.path))
              ? 'bg-blue-100 text-blue-700'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'"
          >
            {{ link.icon }} {{ link.label }}
          </NuxtLink>
        </nav>

        <!-- Пользователь -->
        <div class="flex items-center gap-3">
          <template v-if="signInStore.user">
            <NuxtLink
              to="/profile"
              class="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm hover:bg-gray-100 transition-colors"
              :class="route.path === '/profile' ? 'bg-blue-100 text-blue-700' : 'text-gray-600'"
            >
              <span class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {{ signInStore.user.email?.charAt(0).toUpperCase() }}
              </span>
              <span class="hidden sm:inline">{{ signInStore.user.email }}</span>
            </NuxtLink>
            <button
              class="px-3 py-1.5 text-sm text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
              @click="handleLogout"
            >
              Выйти
            </button>
          </template>
          <template v-else>
            <NuxtLink
              to="/sign-in"
              class="px-4 py-1.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
            >
              Войти
            </NuxtLink>
          </template>
        </div>
      </div>
    </div>
  </header>
</template>
