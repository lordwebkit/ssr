// Демо API для примеров с useFetch/useAsyncData
// Имитирует задержку сети для наглядности

export default defineEventHandler(async (event) => {
  // Имитация задержки сети (500-1500ms)
  const delay = Math.floor(Math.random() * 1000) + 500
  await new Promise(resolve => setTimeout(resolve, delay))

  const query = getQuery(event)
  const limit = Number(query.limit) || 5

  const users = [
    { id: 1, name: 'Алексей Петров', email: 'alex@example.com', role: 'admin' },
    { id: 2, name: 'Мария Иванова', email: 'maria@example.com', role: 'user' },
    { id: 3, name: 'Дмитрий Сидоров', email: 'dmitry@example.com', role: 'user' },
    { id: 4, name: 'Елена Козлова', email: 'elena@example.com', role: 'moderator' },
    { id: 5, name: 'Игорь Новиков', email: 'igor@example.com', role: 'user' },
    { id: 6, name: 'Анна Смирнова', email: 'anna@example.com', role: 'user' },
    { id: 7, name: 'Сергей Волков', email: 'sergey@example.com', role: 'admin' },
  ]

  return {
    users: users.slice(0, limit),
    total: users.length,
    fetchedAt: new Date().toISOString(),
    delay,
  }
})
