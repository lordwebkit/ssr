export default defineEventHandler(async (event) => {
  try {
    setCookie(event, 'demo_session', '', {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
    })

    return {
      ok: true,
    }
  } catch (e) {
    console.error(e)
  }
})
