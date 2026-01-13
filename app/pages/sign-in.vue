<script setup lang="ts">
definePageMeta({
  layout: 'auth',
})

useSeoMeta({
  title: 'Вход',
  description: 'Войдите в свой аккаунт SSR Demo',
})

const signInStore = useSignInStore()

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const isLoading = ref(false)

const handleLogin = async () => {
  errorMessage.value = ''

  if (!email.value) {
    errorMessage.value = 'Введите email'
    return
  }

  isLoading.value = true
  try {
    const { user } = await signInStore.login({ email: email.value, password: password.value })
    signInStore.setUser(user)
    navigateTo('/')
  } catch (e) {
    errorMessage.value = 'Ошибка авторизации. Проверьте email.'
    console.error(e)
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100 p-4">
    <div class="w-full max-w-md">
      <!-- Логотип -->
      <div class="text-center mb-8">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2 text-2xl font-bold text-gray-900"
        >
          <span class="text-3xl">⚡</span>
          <span>SSR Demo</span>
        </NuxtLink>
        <p class="mt-2 text-gray-600">
          Войдите в свой аккаунт
        </p>
      </div>

      <!-- Форма -->
      <div class="bg-white rounded-xl shadow-lg p-8">
        <form
          class="space-y-5"
          @submit.prevent="handleLogin"
        >
          <!-- Email -->
          <div>
            <label
              for="email"
              class="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="demo@example.com"
              class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              :disabled="isLoading"
            >
          </div>

          <!-- Password -->
          <div>
            <label
              for="password"
              class="block text-sm font-medium text-gray-700 mb-1"
            >
              Пароль
            </label>
            <input
              id="password"
              v-model="password"
              type="password"
              placeholder="••••••••"
              class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              :disabled="isLoading"
            >
            <p class="mt-1 text-xs text-gray-500">
              Для демо: любой пароль подойдёт
            </p>
          </div>

          <!-- Error -->
          <div
            v-if="errorMessage"
            class="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm"
          >
            {{ errorMessage }}
          </div>

          <!-- Submit -->
          <button
            type="submit"
            class="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
            :disabled="isLoading"
          >
            <span
              v-if="isLoading"
              class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"
            />
            {{ isLoading ? 'Вход...' : 'Войти' }}
          </button>
        </form>

        <!-- Divider -->
        <div class="mt-6 pt-6 border-t border-gray-200 text-center">
          <p class="text-sm text-gray-600">
            Нет аккаунта?
            <NuxtLink
              to="/sign-up"
              class="text-blue-600 hover:text-blue-700 font-medium"
            >
              Зарегистрироваться
            </NuxtLink>
          </p>
        </div>
      </div>

      <!-- Back link -->
      <div class="mt-6 text-center">
        <NuxtLink
          to="/"
          class="text-sm text-gray-600 hover:text-gray-900"
        >
          ← Вернуться на главную
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
