// 🔐 Server Auth Helper
// Helpers para autenticação no servidor (SSR)

import { cookies } from 'next/headers'

/**
 * Pega o token do cookie
 */
export async function getTokenFromCookies(): Promise<string | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get('access_token')?.value

  return token || null
}
