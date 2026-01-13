// API для получения одного пользователя по ID

export default defineEventHandler(async (event) => {
  const id = Number(event.context.params?.id)

  // Имитация задержки
  await new Promise(resolve => setTimeout(resolve, 300))

  const users = [
    { id: 1, name: 'Алексей Петров', email: 'alex@example.com', role: 'admin', bio: 'Опытный разработчик с 10+ лет опыта' },
    { id: 2, name: 'Мария Иванова', email: 'maria@example.com', role: 'user', bio: 'Frontend-разработчик, Vue.js энтузиаст' },
    { id: 3, name: 'Дмитрий Сидоров', email: 'dmitry@example.com', role: 'user', bio: 'Fullstack developer, любит TypeScript' },
    { id: 4, name: 'Елена Козлова', email: 'elena@example.com', role: 'moderator', bio: 'DevOps инженер и модератор сообщества' },
    { id: 5, name: 'Игорь Новиков', email: 'igor@example.com', role: 'user', bio: 'Junior developer, изучает Nuxt' },
  ]

  const user = users.find(u => u.id === id)

  if (!user) {
    throw createError({
      statusCode: 404,
      statusMessage: 'User not found',
    })
  }

  return { user, fetchedAt: new Date().toISOString() }
})
