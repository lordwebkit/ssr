<script setup lang="ts">
definePageMeta({
  layout: 'auth',
})

useSeoMeta({
  title: 'Регистрация',
  description: 'Создайте аккаунт в SSR Demo',
})

const signInStore = useSignInStore()

const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const errorMessage = ref('')
const isLoading = ref(false)

const handleSignUp = async () => {
  errorMessage.value = ''

  if (!email.value) {
    errorMessage.value = 'Введите email'
    return
  }

  if (!password.value) {
    errorMessage.value = 'Введите пароль'
    return
  }

  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Пароли не совпадают'
    return
  }

  isLoading.value = true
  try {
    // Для демо используем login API
    const { user } = await signInStore.login({ email: email.value, password: password.value })
    signInStore.setUser(user)
    navigateTo('/')
  } catch (e) {
    errorMessage.value = 'Ошибка регистрации. Проверьте данные.'
    console.error(e)
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-50 to-purple-100 p-4">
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
          Создайте новый аккаунт
        </p>
      </div>

      <!-- Форма -->
      <div class="bg-white rounded-xl shadow-lg p-8">
        <form
          class="space-y-5"
          @submit.prevent="handleSignUp"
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
              placeholder="your@email.com"
              class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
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
              class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              :disabled="isLoading"
            >
          </div>

          <!-- Confirm Password -->
          <div>
            <label
              for="confirmPassword"
              class="block text-sm font-medium text-gray-700 mb-1"
            >
              Подтвердите пароль
            </label>
            <input
              id="confirmPassword"
              v-model="confirmPassword"
              type="password"
              placeholder="••••••••"
              class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              :disabled="isLoading"
            >
          </div>

          <!-- Error -->
          <div
            v-if="errorMessage"
            class="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm"
          >
            {{ errorMessage }}
          </div>

          <!-- Info -->
          <div class="p-3 bg-indigo-50 border border-indigo-200 rounded-lg text-indigo-700 text-sm">
            💡 Это демо-приложение. Регистрация создаёт сессию без сохранения данных.
          </div>

          <!-- Submit -->
          <button
            type="submit"
            class="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
            :disabled="isLoading"
          >
            <span
              v-if="isLoading"
              class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"
            />
            {{ isLoading ? 'Регистрация...' : 'Зарегистрироваться' }}
          </button>
        </form>

        <!-- Divider -->
        <div class="mt-6 pt-6 border-t border-gray-200 text-center">
          <p class="text-sm text-gray-600">
            Уже есть аккаунт?
            <NuxtLink
              to="/sign-in"
              class="text-indigo-600 hover:text-indigo-700 font-medium"
            >
              Войти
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
