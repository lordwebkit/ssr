// API для демонстрации обработки ошибок

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const errorType = query.error as string | undefined

  // Имитация различных ошибок
  switch (errorType) {
    case '404':
      throw createError({
        statusCode: 404,
        statusMessage: 'Resource not found',
        message: 'Запрашиваемый ресурс не найден',
      })

    case '500':
      throw createError({
        statusCode: 500,
        statusMessage: 'Internal Server Error',
        message: 'Внутренняя ошибка сервера',
      })

    case '401':
      throw createError({
        statusCode: 401,
        statusMessage: 'Unauthorized',
        message: 'Требуется авторизация',
      })

    case 'timeout':
      // Имитация таймаута (10 секунд)
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({ message: 'Ответ после долгого ожидания' })
        }, 10000)
      })

    default:
      return {
        success: true,
        message: 'Данные успешно загружены',
        timestamp: new Date().toISOString(),
      }
  }
})
