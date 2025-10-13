// 🔐 API Auth Helper
// Helper para validar autenticação nas API routes

import { cookies } from 'next/headers'
import { createAuthenticatedClient } from './supabase-auth'
import type { SupabaseClient } from '@supabase/supabase-js'
import { supabase } from './supabase'
import type { NextResponse } from 'next/server'

interface RefreshedSession {
  access_token: string
  refresh_token: string
  expires_at: number | null | undefined
}

interface AuthResult {
  success: true
  user: {
    id: string
    email: string
  }
  supabase: SupabaseClient
  refreshedSession?: RefreshedSession
}

interface AuthError {
  success: false
  error: string
  status: 401
}

export function attachAuthCookies<T extends NextResponse>(
  response: T,
  session?: RefreshedSession
): T {
  if (!session) {
    return response
  }

  response.cookies.set('access_token', session.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  })

  response.cookies.set('refresh_token', session.refresh_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30,
    path: '/',
  })

  return response
}

/**
 * Valida autenticação nas API routes
 * Retorna o usuário autenticado e o cliente Supabase configurado
 */
export async function validateAuth(): Promise<AuthResult | AuthError> {
  try {
    // 1. Pega token do cookie
    const cookieStore = await cookies()
    const accessToken = cookieStore.get('access_token')?.value
    const refreshToken = cookieStore.get('refresh_token')?.value

    if (!accessToken) {
      return {
        success: false,
        error: 'Token não fornecido',
        status: 401,
      }
    }

    // 2. Cria cliente autenticado
    let authClient = createAuthenticatedClient(accessToken)
    let { data: userData, error: userError } = await authClient.auth.getUser()

    let refreshedSession: RefreshedSession | undefined

    if (userError || !userData.user) {
      if (!refreshToken) {
        return {
          success: false,
          error: 'Token inválido ou expirado',
          status: 401,
        }
      }

      const { data, error } = await supabase.auth.refreshSession({
        refresh_token: refreshToken,
      })

      if (error || !data.session) {
        return {
          success: false,
          error: 'Token inválido ou expirado',
          status: 401,
        }
      }

      refreshedSession = {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        expires_at: data.session.expires_at,
      }

      authClient = createAuthenticatedClient(data.session.access_token)
      const refreshedUser = await authClient.auth.getUser()

      if (refreshedUser.error || !refreshedUser.data.user) {
        return {
          success: false,
          error: 'Token inválido ou expirado',
          status: 401,
        }
      }

      userData = refreshedUser.data
    }

    // 4. Retorna usuário autenticado e cliente configurado
    return {
      success: true,
      user: {
        id: userData.user.id,
        email: userData.user.email || '',
      },
      supabase: authClient,
      refreshedSession,
    }
  } catch (error) {
    console.error('Erro ao validar autenticação:', error)
    return {
      success: false,
      error: 'Erro interno do servidor',
      status: 401,
    }
  }
}
