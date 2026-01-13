export default defineEventHandler(async (event) => {
  interface LoginBody {
    email?: string
  }

  const body = await readBody<LoginBody>(event)
  const email = body.email?.trim()

  if (!email || !email.includes('@')) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid email',
    })
  }

  setCookie(event, 'demo_session', email, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24,
  })

  return {
    ok: true,
    user: {
      email,
    },
  }
})
