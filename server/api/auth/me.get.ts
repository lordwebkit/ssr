export default defineEventHandler((event) => {
  const email = getCookie(event, 'demo_session')

  // Для SSR важно не выбрасывать ошибку, а возвращать структурированный ответ
  // Это позволяет middleware корректно обрабатывать неавторизованных пользователей
  if (!email) {
    return { ok: false, user: null }
  }

  return { ok: true, user: { email } }
})
