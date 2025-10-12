// 🔐 Server Auth Helper
// Helpers para autenticação no servidor (SSR)

import { cookies } from 'next/headers'
import { supabase } from './supabase'

interface RefreshResult {
  success: boolean
  token?: string
}

/**
 * Tenta renovar o token usando o refresh_token do cookie
 * Retorna o novo access_token se bem-sucedido
 */
export async function tryRefreshToken(): Promise<RefreshResult> {
  try {
    const cookieStore = await cookies()
    const refresh_token = cookieStore.get('refresh_token')?.value

    if (!refresh_token) {
      return { success: false }
    }

    // Chama Supabase para renovar
    const { data, error } = await supabase.auth.refreshSession({
      refresh_token,
    })

    if (error || !data.session) {
      return { success: false }
    }

    return {
      success: true,
      token: data.session.access_token,
    }
  } catch (error) {
    return { success: false }
  }
}

/**
 * Pega o token do cookie, e se estiver expirado tenta refresh
 */
export async function getValidToken(): Promise<string | null> {
  const cookieStore = await cookies()
  let token = cookieStore.get('access_token')?.value

  if (!token) {
    const refreshResult = await tryRefreshToken()

    if (refreshResult.success && refreshResult.token) {
      return refreshResult.token
    }

    return null
  }

  // Verifica se o token é válido
  const { data, error } = await supabase.auth.getUser(token)

  if (error || !data.user) {
    const refreshResult = await tryRefreshToken()

    if (refreshResult.success && refreshResult.token) {
      return refreshResult.token
    }

    return null
  }

  return token
}
