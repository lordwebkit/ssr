<script setup lang="ts">
/**
 * Страница "О технологиях" - демонстрация SSG (Static Site Generation)
 *
 * Ключевые концепции:
 * 1. SSG - страница генерируется один раз при сборке
 * 2. prerender: true - статический HTML без сервера
 * 3. Идеально для контента, который редко меняется
 */

useSeoMeta({
  title: 'О технологиях',
  description: 'Технологии, используемые в SSR Demo: Nuxt 4, Vue 3, Pinia, Tailwind CSS и другие.',
  ogTitle: 'О технологиях | SSR Demo',
  ogDescription: 'Полный стек современных технологий для веб-разработки',
  ogImage: 'https://picsum.photos/seed/tech/1200/630',
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        'name': 'О технологиях SSR Demo',
        'description': 'Технологии, используемые в проекте',
      }),
    },
  ],
})

// Статические данные - идеально для SSG
interface Technology {
  name: string
  icon: string
  description: string
  version: string
  url: string
  category: 'core' | 'state' | 'styling' | 'tools'
}

const technologies: Technology[] = [
  {
    name: 'Nuxt 4',
    icon: '💚',
    description: 'Мета-фреймворк для Vue.js с SSR, SSG, автоимпортами и файловой маршрутизацией.',
    version: '4.x',
    url: 'https://nuxt.com',
    category: 'core',
  },
  {
    name: 'Vue 3',
    icon: '🖖',
    description: 'Прогрессивный JavaScript фреймворк для создания пользовательских интерфейсов.',
    version: '3.5+',
    url: 'https://vuejs.org',
    category: 'core',
  },
  {
    name: 'TypeScript',
    icon: '📘',
    description: 'Типизированный надмножество JavaScript для надёжного кода.',
    version: '5.x',
    url: 'https://www.typescriptlang.org',
    category: 'core',
  },
  {
    name: 'Pinia',
    icon: '🍍',
    description: 'Официальный менеджер состояния для Vue с поддержкой SSR и DevTools.',
    version: '2.x',
    url: 'https://pinia.vuejs.org',
    category: 'state',
  },
  {
    name: 'Tailwind CSS',
    icon: '🎨',
    description: 'Utility-first CSS фреймворк для быстрой стилизации.',
    version: '4.x',
    url: 'https://tailwindcss.com',
    category: 'styling',
  },
  {
    name: 'VueUse',
    icon: '🧰',
    description: 'Коллекция Vue Composition API утилит.',
    version: '11.x',
    url: 'https://vueuse.org',
    category: 'tools',
  },
  {
    name: 'Day.js',
    icon: '📅',
    description: 'Легковесная библиотека для работы с датами.',
    version: '1.x',
    url: 'https://day.js.org',
    category: 'tools',
  },
  {
    name: 'ESLint',
    icon: '🔍',
    description: 'Линтер для поддержания качества и консистентности кода.',
    version: '9.x',
    url: 'https://eslint.org',
    category: 'tools',
  },
]

const categories = {
  core: { label: 'Ядро', color: 'blue' },
  state: { label: 'Состояние', color: 'purple' },
  styling: { label: 'Стилизация', color: 'pink' },
  tools: { label: 'Инструменты', color: 'amber' },
}

// Группируем технологии по категориям
const groupedTechnologies = computed(() => {
  const groups: Record<string, Technology[]> = {}
  for (const tech of technologies) {
    if (!groups[tech.category]) {
      groups[tech.category] = []
    }
    groups[tech.category].push(tech)
  }
  return groups
})

// Время генерации страницы (будет зафиксировано при SSG)
const buildTime = new Date().toLocaleString('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
})
</script>

<template>
  <div class="p-6 max-w-5xl mx-auto">
    <!-- Заголовок -->
    <div class="text-center mb-10">
      <h1 class="text-4xl font-bold text-gray-900 mb-4">
        🛠️ Технологии проекта
      </h1>
      <p class="text-xl text-gray-600 max-w-2xl mx-auto">
        Современный стек для создания быстрых, SEO-оптимизированных веб-приложений
      </p>
    </div>

    <!-- SSG информация -->
    <div class="mb-8 p-5 bg-green-50 rounded-xl border border-green-200">
      <div class="flex items-start gap-4">
        <span class="text-3xl">⚡</span>
        <div>
          <h2 class="font-bold text-green-800 text-lg">
            Эта страница использует SSG
          </h2>
          <p class="text-green-700 mt-1">
            <strong>Static Site Generation</strong> — страница была сгенерирована в статический HTML
            при сборке проекта и не требует сервера для отображения.
          </p>
          <div class="mt-3 flex flex-wrap gap-4 text-sm">
            <div class="flex items-center gap-2 text-green-600">
              <span class="w-2 h-2 bg-green-500 rounded-full" />
              <span>Максимальная скорость загрузки</span>
            </div>
            <div class="flex items-center gap-2 text-green-600">
              <span class="w-2 h-2 bg-green-500 rounded-full" />
              <span>Можно раздавать с CDN</span>
            </div>
            <div class="flex items-center gap-2 text-green-600">
              <span class="w-2 h-2 bg-green-500 rounded-full" />
              <span>Идеально для SEO</span>
            </div>
          </div>
          <p class="mt-3 text-xs text-green-600">
            📅 Страница сгенерирована: {{ buildTime }}
          </p>
        </div>
      </div>
    </div>

    <!-- Технологии по категориям -->
    <div class="space-y-8">
      <div
        v-for="(techs, category) in groupedTechnologies"
        :key="category"
        class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
      >
        <!-- Заголовок категории -->
        <div
          class="px-5 py-3 border-b"
          :class="{
            'bg-blue-50 border-blue-100': category === 'core',
            'bg-purple-50 border-purple-100': category === 'state',
            'bg-pink-50 border-pink-100': category === 'styling',
            'bg-amber-50 border-amber-100': category === 'tools',
          }"
        >
          <h2
            class="font-semibold"
            :class="{
              'text-blue-800': category === 'core',
              'text-purple-800': category === 'state',
              'text-pink-800': category === 'styling',
              'text-amber-800': category === 'tools',
            }"
          >
            {{ categories[category as keyof typeof categories].label }}
          </h2>
        </div>

        <!-- Список технологий -->
        <div class="divide-y divide-gray-100">
          <a
            v-for="tech in techs"
            :key="tech.name"
            :href="tech.url"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-start gap-4 p-5 hover:bg-gray-50 transition-colors group"
          >
            <span class="text-3xl">{{ tech.icon }}</span>
            <div class="flex-1">
              <div class="flex items-center gap-2">
                <h3 class="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {{ tech.name }}
                </h3>
                <span class="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-full">
                  v{{ tech.version }}
                </span>
              </div>
              <p class="text-gray-600 text-sm mt-1">
                {{ tech.description }}
              </p>
            </div>
            <span class="text-gray-400 group-hover:text-blue-500 transition-colors">
              ↗
            </span>
          </a>
        </div>
      </div>
    </div>

    <!-- Код настройки SSG -->
    <div class="mt-10 p-5 bg-gray-900 rounded-xl">
      <h3 class="text-white font-semibold mb-3">
        📝 Как настроить SSG в Nuxt
      </h3>
      <pre class="text-sm text-green-400 overflow-x-auto"><code>// nuxt.config.ts
export default defineNuxtConfig({
  routeRules: {
    // SSG: страница генерируется при сборке
    '/about': { prerender: true },

    // SSR: страница генерируется на каждый запрос
    '/profile': { ssr: true },

    // SPA: только клиентский рендеринг
    '/sign-in': { ssr: false },

    // ISR: SSG с периодической регенерацией
    '/posts/**': { isr: 3600 }, // каждый час
  },
})</code></pre>
    </div>

    <!-- Сравнение режимов -->
    <div class="mt-8 grid md:grid-cols-3 gap-4">
      <div class="p-4 bg-green-50 rounded-lg border border-green-200">
        <h4 class="font-bold text-green-800 mb-2">
          ⚡ SSG (prerender)
        </h4>
        <ul class="text-sm text-green-700 space-y-1">
          <li>✓ Максимальная скорость</li>
          <li>✓ CDN-friendly</li>
          <li>✓ Для статичного контента</li>
          <li>✗ Не для динамических данных</li>
        </ul>
      </div>
      <div class="p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h4 class="font-bold text-blue-800 mb-2">
          🔄 SSR
        </h4>
        <ul class="text-sm text-blue-700 space-y-1">
          <li>✓ Всегда актуальные данные</li>
          <li>✓ Персонализация</li>
          <li>✓ SEO для динамики</li>
          <li>✗ Нагрузка на сервер</li>
        </ul>
      </div>
      <div class="p-4 bg-amber-50 rounded-lg border border-amber-200">
        <h4 class="font-bold text-amber-800 mb-2">
          🔀 ISR (Hybrid)
        </h4>
        <ul class="text-sm text-amber-700 space-y-1">
          <li>✓ Быстрая загрузка</li>
          <li>✓ Периодическое обновление</li>
          <li>✓ Баланс скорости и свежести</li>
          <li>✗ Задержка обновления</li>
        </ul>
      </div>
    </div>

    <!-- Навигация -->
    <div class="mt-10 flex justify-between">
      <NuxtLink
        to="/"
        class="text-blue-600 hover:text-blue-800"
      >
        ← На главную
      </NuxtLink>
      <NuxtLink
        to="/cases"
        class="text-blue-600 hover:text-blue-800"
      >
        Учебные кейсы →
      </NuxtLink>
    </div>
  </div>
</template>
